const { getDbState, memoryStore } = require('../config/database');
const CareerRoadmap = require('../models/CareerRoadmap');
const Profile = require('../models/Profile');
const seedData = require('../seeds/seedData');
const { BRANCHES, BRANCH_LABELS, CATEGORIES, BRANCH_SYNONYMS } = require('../seeds/constants');
const { upsertRoadmapsMongo, ensureMemoryRoadmaps } = require('../services/roadmapSeeder');

function computeStats(roadmap) {
  const levels = roadmap.levels || [];
  let topicCount = 0;
  let totalHours = 0;
  for (const lvl of levels) {
    const topics = lvl.topics || [];
    topicCount += topics.length;
    for (const t of topics) {
      totalHours += Number(t.estimatedHours) || 0;
    }
  }
  return {
    levelCount: levels.length,
    topicCount,
    totalHours
  };
}

function toSummary(roadmap) {
  const { levelCount, topicCount, totalHours } = computeStats(roadmap);
  return {
    slug: roadmap.slug,
    title: roadmap.title,
    category: roadmap.category,
    branches: roadmap.branches || [],
    description: roadmap.description,
    requiredSkills: (roadmap.requiredSkills || []).slice(0, 6),
    tags: roadmap.tags || [],
    levelCount,
    topicCount,
    totalHours,
    jobRoles: (roadmap.careerInfo?.jobRoles || []).slice(0, 3)
  };
}

function normalizeBranchName(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const cleaned = raw.trim();
  if (BRANCHES.includes(cleaned)) return cleaned;
  const lower = cleaned.toLowerCase();
  if (BRANCH_SYNONYMS[lower]) return BRANCH_SYNONYMS[lower];
  for (const [key, val] of Object.entries(BRANCH_SYNONYMS)) {
    if (lower.includes(key)) return val;
  }
  return null;
}

/**
 * Pure ranking function for personalized roadmap recommendations.
 */
function rankRecommendedRoadmaps(roadmaps, profile) {
  const userBranches = new Set();
  if (profile && Array.isArray(profile.education)) {
    for (const edu of profile.education) {
      const mapped = normalizeBranchName(edu?.branch);
      if (mapped) userBranches.add(mapped);
    }
  }

  const userSkills = (profile?.skills || []).map(s => s.trim().toLowerCase()).filter(Boolean);
  const interestedRoles = (profile?.careerPreferences?.interestedRoles || []).map(s => s.trim().toLowerCase()).filter(Boolean);
  const preferredTech = (profile?.careerPreferences?.preferredTechnologies || []).map(s => s.trim().toLowerCase()).filter(Boolean);
  const userTokens = Array.from(new Set([...userSkills, ...preferredTech]));

  const scored = roadmaps.map(r => {
    let score = 0;
    const reasons = [];

    // 1. Branch match
    const roadmapBranches = r.branches || [];
    const matchedBranches = roadmapBranches.filter(b => userBranches.has(b));
    if (matchedBranches.length > 0) {
      score += 30;
      reasons.push(`Matches your ${matchedBranches.join('/')} branch`);
    }

    // 2. Skill overlap
    const reqSkills = (r.requiredSkills || []).map(s => s.toLowerCase());
    const tags = (r.tags || []).map(t => t.toLowerCase());
    const matchedSkills = [];
    for (const rawSkill of userTokens) {
      const hit = reqSkills.some(rs => rs.includes(rawSkill) || rawSkill.includes(rs)) ||
                  tags.some(tg => tg === rawSkill);
      if (hit) matchedSkills.push(rawSkill);
    }
    if (matchedSkills.length > 0) {
      score += Math.min(40, matchedSkills.length * 10);
      reasons.push(`Matches your skills: ${matchedSkills.slice(0, 3).join(', ')}`);
    }

    // 3. Interested role overlap
    const jobRoles = (r.careerInfo?.jobRoles || []).map(j => j.toLowerCase());
    const titleLower = (r.title || '').toLowerCase();
    const matchedRole = interestedRoles.find(role =>
      titleLower.includes(role) || jobRoles.some(jr => jr.includes(role) || role.includes(jr))
    );
    if (matchedRole) {
      score += 25;
      reasons.push(`Aligns with your interest in ${matchedRole}`);
    }

    // Slight boost for domain-specific tracks over generic prep when profile has strong branch/skill match
    if (reasons.length === 0) {
      reasons.push(`Popular track in ${r.category}`);
    }

    return {
      ...toSummary(r),
      score,
      reasons
    };
  });

  scored.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  return scored.slice(0, 5);
}

async function loadAllRoadmaps() {
  const { useMemoryStore } = getDbState();
  if (useMemoryStore) {
    return [...ensureMemoryRoadmaps(memoryStore, seedData.roadmaps)];
  }
  await upsertRoadmapsMongo(seedData.roadmaps);
  return CareerRoadmap.find().lean();
}

const getRoadmapMeta = (req, res) => {
  res.json({
    branches: BRANCHES,
    branchLabels: BRANCH_LABELS,
    categories: CATEGORIES
  });
};

const getAllRoadmaps = async (req, res, next) => {
  try {
    const { branch, category, knownSkills, q, view, sort } = req.query;
    const list = await loadAllRoadmaps();

    // Parse multi-value branch (?branch=CSE,IT or ?branch=CSE&branch=IT)
    let branchFilters = [];
    if (branch) {
      const rawArr = Array.isArray(branch) ? branch : String(branch).split(',');
      branchFilters = rawArr
        .map(b => b.trim())
        .filter(b => b && b !== 'Any' && b !== 'All');
    }

    const cleanCategory = category && category !== 'All' ? String(category).trim().toLowerCase() : null;
    const cleanSkill = knownSkills ? String(knownSkills).trim().toLowerCase() : null;
    const cleanQ = q ? String(q).trim().toLowerCase() : null;

    let filteredList = list.filter(r => {
      const matchesBranch = !branchFilters.length || (r.branches && branchFilters.some(b => r.branches.includes(b)));
      const matchesCategory = !cleanCategory || (r.category && r.category.toLowerCase() === cleanCategory);
      const matchesSkill = !cleanSkill || (
        (r.requiredSkills && r.requiredSkills.some(sk => sk.toLowerCase().includes(cleanSkill))) ||
        (r.title && r.title.toLowerCase().includes(cleanSkill))
      );
      const matchesQ = !cleanQ || (
        (r.title && r.title.toLowerCase().includes(cleanQ)) ||
        (r.description && r.description.toLowerCase().includes(cleanQ)) ||
        (r.requiredSkills && r.requiredSkills.some(sk => sk.toLowerCase().includes(cleanQ))) ||
        (r.tags && r.tags.some(tg => tg.toLowerCase().includes(cleanQ))) ||
        (r.category && r.category.toLowerCase().includes(cleanQ))
      );

      return matchesBranch && matchesCategory && matchesSkill && matchesQ;
    });

    if (sort === 'title') {
      filteredList.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === 'hours') {
      filteredList.sort((a, b) => computeStats(b).totalHours - computeStats(a).totalHours);
    } else if (sort === 'topics') {
      filteredList.sort((a, b) => computeStats(b).topicCount - computeStats(a).topicCount);
    }

    if (view === 'summary') {
      return res.json(filteredList.map(toSummary));
    }

    res.json(filteredList);
  } catch (error) {
    next(error);
  }
};

const getRoadmapBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const { useMemoryStore } = getDbState();

    let roadmap;
    if (useMemoryStore) {
      const memList = ensureMemoryRoadmaps(memoryStore, seedData.roadmaps);
      roadmap = memList.find(r => r.slug === slug);
    } else {
      roadmap = await CareerRoadmap.findOne({ slug }).lean();
      if (!roadmap) {
        await upsertRoadmapsMongo(seedData.roadmaps);
        roadmap = await CareerRoadmap.findOne({ slug }).lean();
      }
    }

    if (!roadmap) {
      return res.status(404).json({ error: 'Career roadmap not found.' });
    }

    res.json(roadmap);
  } catch (error) {
    next(error);
  }
};

const getRecommendedRoadmaps = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { useMemoryStore } = getDbState();

    let profile = null;
    if (useMemoryStore) {
      profile = (memoryStore.profiles || []).find(p => p.userId === userId) || null;
    } else {
      profile = await Profile.findOne({ userId }).lean();
    }

    const roadmaps = await loadAllRoadmaps();
    const recommendations = rankRecommendedRoadmaps(roadmaps, profile);
    res.json({
      recommendations,
      profileBranch: normalizeBranchName(profile?.education?.[0]?.branch) || null
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRoadmapMeta,
  getAllRoadmaps,
  getRoadmapBySlug,
  getRecommendedRoadmaps,
  rankRecommendedRoadmaps,
  normalizeBranchName,
  toSummary
};
