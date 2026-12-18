/**
 * Pure, unit-testable Project Recommendation Engine.
 * Scores projects on Fit (0-40), Readiness (0-40), and Progression (0-20).
 */

const SKILL_ALIASES = {
  js: 'javascript',
  ts: 'typescript',
  py: 'python',
  node: 'node.js',
  nodejs: 'node.js',
  reactjs: 'react',
  'react.js': 'react',
  nextjs: 'next.js',
  postgres: 'postgresql',
  mongo: 'mongodb',
  k8s: 'kubernetes',
  cpp: 'c++',
  csharp: 'c#',
  tailwind: 'tailwindcss',
  'tailwind css': 'tailwindcss',
  html: 'html5',
  css: 'css3'
};

function normalizeSkill(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (!s) return '';
  return SKILL_ALIASES[s] || s;
}

function buildCompletedTopicSet(learningPath) {
  const set = new Set();
  if (!learningPath || !Array.isArray(learningPath.weeks)) return set;
  for (const w of learningPath.weeks) {
    for (const t of w.topics || []) {
      if (t && t.topicId && t.completed) {
        set.add(t.topicId);
      }
    }
  }
  return set;
}

function recommend({ roadmap = null, projects = [], profile = null, learningPath = null, progress = [], limit = null } = {}) {
  if (!Array.isArray(projects) || projects.length === 0) return [];

  const profileSkillsRaw = Array.isArray(profile?.skills) ? profile.skills : [];
  const profileSkillMap = new Map();
  for (const sk of profileSkillsRaw) {
    const norm = normalizeSkill(sk);
    if (norm && !profileSkillMap.has(norm)) {
      profileSkillMap.set(norm, String(sk).trim());
    }
  }

  const progressBySlug = new Map();
  for (const pr of progress || []) {
    if (pr && pr.projectSlug) {
      progressBySlug.set(pr.projectSlug, pr);
    }
  }

  const completedTopicSet = buildCompletedTopicSet(learningPath);
  const hasLearningPath = Boolean(learningPath && Array.isArray(learningPath.weeks) && learningPath.weeks.length > 0);

  const completedMediumCount = projects.filter(p => {
    const pr = progressBySlug.get(p.slug);
    return p.difficulty === 'medium' && pr && pr.status === 'completed';
  }).length;

  const completedEasyOrMedOrders = projects
    .filter(p => {
      const pr = progressBySlug.get(p.slug);
      return pr && pr.status === 'completed';
    })
    .map(p => p.recommendedOrder || 1);

  const highestCompletedOrder = completedEasyOrMedOrders.length ? Math.max(...completedEasyOrMedOrders) : 0;

  const notCompletedOrders = projects
    .filter(p => {
      const pr = progressBySlug.get(p.slug);
      return !pr || pr.status !== 'completed';
    })
    .map(p => p.recommendedOrder || 99);
  const lowestIncompleteOrder = notCompletedOrders.length ? Math.min(...notCompletedOrders) : 99;

  const scored = projects.map((proj) => {
    const pr = progressBySlug.get(proj.slug) || null;
    const status = pr?.status || 'not_started';
    const isCompleted = status === 'completed';

    // 1. Fit (0-40)
    const projSkillTokens = [
      ...(proj.technologies || []),
      ...(proj.skillsLearned || []),
      ...(proj.tools || [])
    ];
    const matchedDisplay = [];
    const seenMatchedNorm = new Set();
    const uniqueProjNorm = new Set();

    for (const token of projSkillTokens) {
      const norm = normalizeSkill(token);
      if (!norm) continue;
      uniqueProjNorm.add(norm);
      if (profileSkillMap.has(norm) && !seenMatchedNorm.has(norm)) {
        seenMatchedNorm.add(norm);
        matchedDisplay.push(String(token).trim());
      }
    }

    const fitScore = uniqueProjNorm.size > 0
      ? Math.round((seenMatchedNorm.size / Math.min(uniqueProjNorm.size, 4)) * 40)
      : 0;
    const clampedFit = Math.min(40, fitScore);

    // 2. Readiness (0-40)
    const prereqTopics = Array.isArray(proj.unlocksAfterTopicIds) ? proj.unlocksAfterTopicIds : [];
    let readinessScore = 20; // neutral if no learning path or no prereq topics
    let completedPrereqCount = 0;

    if (hasLearningPath && prereqTopics.length > 0) {
      completedPrereqCount = prereqTopics.filter(tid => completedTopicSet.has(tid)).length;
      readinessScore = Math.round((completedPrereqCount / prereqTopics.length) * 40);
    }

    // 3. Progression (0-20) & soft lock
    const isHard = proj.difficulty === 'hard';
    const locked = isHard && completedMediumCount < 1 && !isCompleted;
    const lockHint = locked ? 'Recommended after Project #3' : '';

    let progressionScore = 0;
    if (!isCompleted) {
      if (locked) {
        progressionScore = 0;
      } else if ((proj.recommendedOrder || 99) === lowestIncompleteOrder) {
        progressionScore = 20;
      } else if ((proj.recommendedOrder || 99) <= lowestIncompleteOrder + 1) {
        progressionScore = 12;
      } else {
        progressionScore = 5;
      }
    }

    const totalScore = isCompleted ? 0 : clampedFit + readinessScore + progressionScore;

    // Human-readable reasons
    const reasons = [];
    if (matchedDisplay.length > 0) {
      const topSkills = matchedDisplay.slice(0, 3).join(' and ');
      reasons.push(`Uses ${topSkills} which ${matchedDisplay.length === 1 ? 'is' : 'are'} already in your profile`);
    }
    if (hasLearningPath && prereqTopics.length > 0) {
      reasons.push(`You've completed ${completedPrereqCount}/${prereqTopics.length} prerequisite topics`);
    }
    if (!isCompleted && highestCompletedOrder > 0 && (proj.recommendedOrder || 99) === highestCompletedOrder + 1) {
      reasons.push(`Builds on your completed Project #${highestCompletedOrder}`);
    } else if (!isCompleted && (proj.recommendedOrder || 99) === lowestIncompleteOrder && reasons.length === 0) {
      reasons.push(`Recommended starting step #${proj.recommendedOrder || 1} for ${roadmap?.title || proj.roadmapSlug}`);
    }

    return {
      ...proj,
      score: totalScore,
      reasons,
      status,
      locked,
      lockHint,
      nextUp: false,
      progress: pr
        ? {
            status: pr.status,
            startedAt: pr.startedAt || null,
            completedAt: pr.completedAt || null,
            githubUrl: pr.githubUrl || '',
            liveUrl: pr.liveUrl || '',
            demoUrl: pr.demoUrl || '',
            reportUrl: pr.reportUrl || '',
            role: pr.role || '',
            notes: pr.notes || '',
            checklist: Array.isArray(pr.checklist) ? pr.checklist : []
          }
        : null
    };
  });

  // Choose exactly one nextUp (highest score among non-completed, preferring unlocked)
  const candidates = scored.filter(p => p.status !== 'completed');
  if (candidates.length > 0) {
    const unlockedCandidates = candidates.filter(p => !p.locked);
    const pool = unlockedCandidates.length > 0 ? unlockedCandidates : candidates;
    pool.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return (a.recommendedOrder || 99) - (b.recommendedOrder || 99);
    });
    pool[0].nextUp = true;
  }

  // Sort final output by recommendedOrder ascending so core 1..5 stay in order
  scored.sort((a, b) => (a.recommendedOrder || 99) - (b.recommendedOrder || 99));

  if (typeof limit === 'number' && limit > 0) {
    return scored.slice(0, limit);
  }
  return scored;
}

module.exports = {
  recommend,
  normalizeSkill,
  SKILL_ALIASES
};
