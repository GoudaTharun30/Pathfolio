const { getDbState, memoryStore } = require('../config/database');
const ProjectRecommendation = require('../models/ProjectRecommendation');
const UserProjectProgress = require('../models/UserProjectProgress');
const Profile = require('../models/Profile');
const CareerRoadmap = require('../models/CareerRoadmap');
const UserLearningPath = require('../models/UserLearningPath');
const seedData = require('../seeds/seedData');
const { recommend } = require('../services/projectRecommender');

function isValidHttpUrl(value) {
  if (!value || typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function validateProgressPayload(body = {}) {
  const urlFields = ['githubUrl', 'liveUrl', 'demoUrl', 'reportUrl'];
  for (const field of urlFields) {
    const val = body[field];
    if (val !== undefined && val !== null && String(val).trim() !== '') {
      if (!isValidHttpUrl(String(val))) {
        return `${field} must be a valid http:// or https:// URL.`;
      }
      if (String(val).trim().length > 500) {
        return `${field} must be 500 characters or fewer.`;
      }
    }
  }
  if (body.notes !== undefined && body.notes !== null && String(body.notes).length > 1000) {
    return 'notes must be 1000 characters or fewer.';
  }
  if (body.role !== undefined && body.role !== null && String(body.role).length > 100) {
    return 'role must be 100 characters or fewer.';
  }
  return null;
}

function defaultRoleForRoadmap(roadmapSlug = '') {
  const s = String(roadmapSlug).toLowerCase();
  if (/developer|engineer|devops|architect|analyst|scientist|designer/.test(s)) {
    if (/frontend|backend|fullstack|mobile|software|web/.test(s)) return 'Developer';
    return 'Engineer';
  }
  return 'Developer';
}

async function ensureProjectsLoaded(roadmapSlug, useMemoryStore) {
  if (useMemoryStore) {
    if (!Array.isArray(memoryStore.projectRecommendations) || memoryStore.projectRecommendations.length < seedData.projects.length) {
      memoryStore.projectRecommendations = seedData.projects.map(p => ({ ...p }));
    }
    return memoryStore.projectRecommendations.filter(p => p.roadmapSlug === roadmapSlug);
  }

  let docs = await ProjectRecommendation.find({ roadmapSlug }).lean();
  const seedMatches = (seedData.projects || []).filter(p => p.roadmapSlug === roadmapSlug);
  if (seedMatches.length && docs.length < seedMatches.length) {
    try {
      const ops = seedMatches.map(p => ({
        updateOne: { filter: { slug: p.slug }, update: { $set: p }, upsert: true }
      }));
      await ProjectRecommendation.bulkWrite(ops, { ordered: false });
      docs = await ProjectRecommendation.find({ roadmapSlug }).lean();
    } catch {
      docs = seedMatches;
    }
  }
  return docs;
}

async function findProjectBySlugOrId(idOrSlug, useMemoryStore) {
  if (!idOrSlug) return null;
  if (useMemoryStore) {
    const pool = (Array.isArray(memoryStore.projectRecommendations) && memoryStore.projectRecommendations.length)
      ? memoryStore.projectRecommendations
      : seedData.projects;
    return pool.find(p => p.slug === idOrSlug || String(p._id) === String(idOrSlug)) || null;
  }

  const orConds = [{ slug: idOrSlug }];
  if (/^[0-9a-fA-F]{24}$/.test(String(idOrSlug))) {
    orConds.push({ _id: idOrSlug });
  }
  let doc = await ProjectRecommendation.findOne({ $or: orConds }).lean();
  if (!doc) {
    doc = (seedData.projects || []).find(p => p.slug === idOrSlug) || null;
  }
  return doc;
}

async function getUserProgressList(userId, useMemoryStore, roadmapSlug = null) {
  if (!userId) return [];
  if (useMemoryStore) {
    if (!Array.isArray(memoryStore.projectProgress)) memoryStore.projectProgress = [];
    return memoryStore.projectProgress.filter(
      pr => pr.userId === userId && (!roadmapSlug || pr.roadmapSlug === roadmapSlug)
    );
  }
  const query = { userId };
  if (roadmapSlug) query.roadmapSlug = roadmapSlug;
  return UserProjectProgress.find(query).lean();
}

async function resolveTargetRoadmapSlug(userId, explicitSlug, useMemoryStore) {
  if (explicitSlug && String(explicitSlug).trim()) {
    return String(explicitSlug).trim();
  }
  if (userId) {
    const prof = useMemoryStore
      ? memoryStore.profiles?.find(p => p.userId === userId)
      : await Profile.findOne({ userId }).lean();
    if (prof?.activeRoadmapId) return prof.activeRoadmapId;
  }
  return 'frontend-developer';
}

function buildDefaultChecklist(proj) {
  return (proj.developmentSteps || []).map(step => ({ step, done: false }));
}

function mergeProgressOntoProjects(projects, progressList) {
  const bySlug = new Map((progressList || []).map(pr => [pr.projectSlug, pr]));
  return projects.map(p => {
    const pr = bySlug.get(p.slug) || null;
    return {
      ...p,
      status: pr?.status || 'not_started',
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
}

async function upsertProfileProject(userId, proj, progressData, useMemoryStore) {
  const entry = {
    projectSlug: proj.slug,
    source: 'pathfolio',
    name: proj.title || proj.name,
    description: proj.description || '',
    technologies: proj.technologies || proj.skillsLearned || [],
    githubUrl: (progressData.githubUrl || '').trim(),
    liveUrl: (progressData.liveUrl || '').trim(),
    role: (progressData.role || '').trim() || defaultRoleForRoadmap(proj.roadmapSlug)
  };

  if (useMemoryStore) {
    let prof = memoryStore.profiles.find(p => p.userId === userId);
    if (!prof) {
      prof = { userId, basicInfo: {}, skills: [], education: [], projects: [], updatedAt: new Date() };
      memoryStore.profiles.push(prof);
    }
    if (!Array.isArray(prof.projects)) prof.projects = [];
    const idx = prof.projects.findIndex(p => p.projectSlug === proj.slug || (p.source === 'pathfolio' && p.name === entry.name));
    if (idx >= 0) {
      prof.projects[idx] = { ...prof.projects[idx], ...entry };
    } else {
      prof.projects.push(entry);
    }
    return entry;
  }

  let prof = await Profile.findOne({ userId });
  if (!prof) {
    prof = new Profile({ userId, projects: [entry] });
    await prof.save();
    return entry;
  }
  if (!Array.isArray(prof.projects)) prof.projects = [];
  const idx = prof.projects.findIndex(p => p.projectSlug === proj.slug || (p.source === 'pathfolio' && p.name === entry.name));
  if (idx >= 0) {
    prof.projects[idx] = entry;
  } else {
    prof.projects.push(entry);
  }
  prof.updatedAt = new Date();
  await prof.save();
  return entry;
}

async function removeProfileProject(userId, slug, useMemoryStore) {
  if (useMemoryStore) {
    const prof = memoryStore.profiles.find(p => p.userId === userId);
    if (prof && Array.isArray(prof.projects)) {
      prof.projects = prof.projects.filter(p => !(p.projectSlug === slug && p.source === 'pathfolio'));
    }
    return;
  }
  const prof = await Profile.findOne({ userId });
  if (prof && Array.isArray(prof.projects)) {
    prof.projects = prof.projects.filter(p => !(p.projectSlug === slug && p.source === 'pathfolio'));
    prof.updatedAt = new Date();
    await prof.save();
  }
}

const getProjectsList = async (req, res, next) => {
  try {
    const userId = req.user?.id || null;
    const { include } = req.query;
    const { useMemoryStore } = getDbState();

    const roadmapSlug = await resolveTargetRoadmapSlug(userId, req.query.roadmapSlug, useMemoryStore);
    let matchedProjects = await ensureProjectsLoaded(roadmapSlug, useMemoryStore);

    if (include !== 'bonus') {
      matchedProjects = matchedProjects.filter(p => (p.recommendedOrder || 1) <= 5);
    }

    matchedProjects.sort((a, b) => (a.recommendedOrder || 1) - (b.recommendedOrder || 1));

    const progressList = await getUserProgressList(userId, useMemoryStore, roadmapSlug);
    const merged = mergeProgressOntoProjects(matchedProjects, progressList);

    return res.json(merged);
  } catch (error) {
    next(error);
  }
};

const getProjectsForRoadmap = async (req, res, next) => {
  try {
    const userId = req.user?.id || null;
    const { slug } = req.params;
    const { include } = req.query;
    const { useMemoryStore } = getDbState();

    let matchedProjects = await ensureProjectsLoaded(slug, useMemoryStore);
    if (include !== 'bonus') {
      matchedProjects = matchedProjects.filter(p => (p.recommendedOrder || 1) <= 5);
    }
    matchedProjects.sort((a, b) => (a.recommendedOrder || 1) - (b.recommendedOrder || 1));

    const progressList = await getUserProgressList(userId, useMemoryStore, slug);
    const merged = mergeProgressOntoProjects(matchedProjects, progressList);

    return res.json({
      roadmapSlug: slug,
      projects: merged,
      message: merged.length ? undefined : `No projects found for roadmap "${slug}".`
    });
  } catch (error) {
    next(error);
  }
};

const getRecommendedWithScores = async (req, res, next) => {
  try {
    const userId = req.user?.id || null;
    const { useMemoryStore } = getDbState();
    const roadmapSlug = await resolveTargetRoadmapSlug(userId, req.query.roadmapSlug, useMemoryStore);
    const limit = req.query.limit ? Number(req.query.limit) : null;

    let projects = await ensureProjectsLoaded(roadmapSlug, useMemoryStore);
    if (req.query.include !== 'bonus') {
      projects = projects.filter(p => (p.recommendedOrder || 1) <= 5);
    }

    if (!projects.length) {
      return res.json({ roadmapSlug, projects: [] });
    }

    const roadmap = useMemoryStore
      ? (memoryStore.roadmaps?.find(r => r.slug === roadmapSlug) || seedData.roadmaps.find(r => r.slug === roadmapSlug) || null)
      : (await CareerRoadmap.findOne({ slug: roadmapSlug }).lean() || seedData.roadmaps.find(r => r.slug === roadmapSlug) || null);

    let profile = null;
    let learningPath = null;
    let progress = [];

    if (userId) {
      if (useMemoryStore) {
        profile = memoryStore.profiles?.find(p => p.userId === userId) || null;
        learningPath = memoryStore.learningPlans?.find(lp => lp.userId === userId && lp.roadmapSlug === roadmapSlug && lp.isActive)
          || memoryStore.learningPlans?.find(lp => lp.userId === userId && lp.roadmapSlug === roadmapSlug)
          || null;
      } else {
        profile = await Profile.findOne({ userId }).lean();
        learningPath = await UserLearningPath.findOne({ userId, roadmapSlug, isActive: true }).lean()
          || await UserLearningPath.findOne({ userId, roadmapSlug }).lean();
      }
      progress = await getUserProgressList(userId, useMemoryStore, roadmapSlug);
    }

    const recommended = recommend({
      roadmap,
      projects,
      profile,
      learningPath,
      progress,
      limit: Number.isFinite(limit) && limit > 0 ? limit : null
    });

    return res.json({ roadmapSlug, projects: recommended });
  } catch (error) {
    next(error);
  }
};

const getProgressSummary = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { useMemoryStore } = getDbState();
    const items = await getUserProgressList(userId, useMemoryStore);

    let completed = 0;
    let inProgress = 0;
    const byRoadmap = {};

    for (const item of items) {
      if (!byRoadmap[item.roadmapSlug]) {
        byRoadmap[item.roadmapSlug] = { completed: 0, inProgress: 0 };
      }
      if (item.status === 'completed') {
        completed++;
        byRoadmap[item.roadmapSlug].completed++;
      } else if (item.status === 'in_progress') {
        inProgress++;
        byRoadmap[item.roadmapSlug].inProgress++;
      }
    }

    return res.json({ completed, inProgress, byRoadmap, items });
  } catch (error) {
    next(error);
  }
};

const getProjectById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id || null;
    const { useMemoryStore } = getDbState();

    const project = await findProjectBySlugOrId(id, useMemoryStore);
    if (!project) {
      return res.status(404).json({ error: 'Project recommendation not found.' });
    }

    const progressList = await getUserProgressList(userId, useMemoryStore, project.roadmapSlug);
    const [merged] = mergeProgressOntoProjects([project], progressList);
    return res.json(merged);
  } catch (error) {
    next(error);
  }
};

const startProject = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { slug } = req.params;
    const { useMemoryStore } = getDbState();

    const proj = await findProjectBySlugOrId(slug, useMemoryStore);
    if (!proj) {
      return res.status(404).json({ error: 'Project recommendation not found.' });
    }

    const now = new Date();
    const defaultChecklist = buildDefaultChecklist(proj);

    if (useMemoryStore) {
      if (!Array.isArray(memoryStore.projectProgress)) memoryStore.projectProgress = [];
      let pr = memoryStore.projectProgress.find(p => p.userId === userId && p.projectSlug === slug);
      if (!pr) {
        pr = {
          userId,
          projectSlug: slug,
          roadmapSlug: proj.roadmapSlug,
          status: 'in_progress',
          startedAt: now,
          completedAt: null,
          githubUrl: '',
          liveUrl: '',
          demoUrl: '',
          reportUrl: '',
          role: defaultRoleForRoadmap(proj.roadmapSlug),
          notes: '',
          checklist: defaultChecklist,
          updatedAt: now
        };
        memoryStore.projectProgress.push(pr);
      } else {
        if (pr.status === 'not_started') pr.status = 'in_progress';
        if (!pr.startedAt) pr.startedAt = now;
        if (!Array.isArray(pr.checklist) || !pr.checklist.length) pr.checklist = defaultChecklist;
        pr.updatedAt = now;
      }
      return res.json({ message: 'Project started.', progress: pr });
    }

    let pr = await UserProjectProgress.findOne({ userId, projectSlug: slug });
    if (!pr) {
      pr = new UserProjectProgress({
        userId,
        projectSlug: slug,
        roadmapSlug: proj.roadmapSlug,
        status: 'in_progress',
        startedAt: now,
        role: defaultRoleForRoadmap(proj.roadmapSlug),
        checklist: defaultChecklist,
        updatedAt: now
      });
    } else {
      if (pr.status === 'not_started') pr.status = 'in_progress';
      if (!pr.startedAt) pr.startedAt = now;
      if (!Array.isArray(pr.checklist) || !pr.checklist.length) pr.checklist = defaultChecklist;
      pr.updatedAt = now;
    }
    await pr.save();
    return res.json({ message: 'Project started.', progress: pr });
  } catch (error) {
    next(error);
  }
};

const updateProjectProgress = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { slug } = req.params;
    const body = req.body || {};
    const validationErr = validateProgressPayload(body);
    if (validationErr) {
      return res.status(400).json({ error: validationErr });
    }

    const { useMemoryStore } = getDbState();
    const proj = await findProjectBySlugOrId(slug, useMemoryStore);
    if (!proj) {
      return res.status(404).json({ error: 'Project recommendation not found.' });
    }

    const now = new Date();
    const applyUpdates = (pr) => {
      if (pr.status === 'not_started') pr.status = 'in_progress';
      if (!pr.startedAt) pr.startedAt = now;
      if (Array.isArray(body.checklist)) {
        pr.checklist = body.checklist.map(item => ({
          step: String(item.step || ''),
          done: Boolean(item.done)
        }));
      }
      if (body.notes !== undefined) pr.notes = String(body.notes || '');
      if (body.githubUrl !== undefined) pr.githubUrl = String(body.githubUrl || '').trim();
      if (body.liveUrl !== undefined) pr.liveUrl = String(body.liveUrl || '').trim();
      if (body.demoUrl !== undefined) pr.demoUrl = String(body.demoUrl || '').trim();
      if (body.reportUrl !== undefined) pr.reportUrl = String(body.reportUrl || '').trim();
      if (body.role !== undefined) pr.role = String(body.role || '').trim();
      pr.updatedAt = now;
    };

    if (useMemoryStore) {
      if (!Array.isArray(memoryStore.projectProgress)) memoryStore.projectProgress = [];
      let pr = memoryStore.projectProgress.find(p => p.userId === userId && p.projectSlug === slug);
      if (!pr) {
        pr = {
          userId,
          projectSlug: slug,
          roadmapSlug: proj.roadmapSlug,
          status: 'in_progress',
          startedAt: now,
          completedAt: null,
          githubUrl: '',
          liveUrl: '',
          demoUrl: '',
          reportUrl: '',
          role: defaultRoleForRoadmap(proj.roadmapSlug),
          notes: '',
          checklist: buildDefaultChecklist(proj),
          updatedAt: now
        };
        memoryStore.projectProgress.push(pr);
      }
      applyUpdates(pr);
      return res.json({ message: 'Progress saved.', progress: pr });
    }

    let pr = await UserProjectProgress.findOne({ userId, projectSlug: slug });
    if (!pr) {
      pr = new UserProjectProgress({
        userId,
        projectSlug: slug,
        roadmapSlug: proj.roadmapSlug,
        status: 'in_progress',
        startedAt: now,
        role: defaultRoleForRoadmap(proj.roadmapSlug),
        checklist: buildDefaultChecklist(proj),
        updatedAt: now
      });
    }
    applyUpdates(pr);
    await pr.save();
    return res.json({ message: 'Progress saved.', progress: pr });
  } catch (error) {
    next(error);
  }
};

const completeProject = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const slug = req.params.slug || req.body?.projectSlug;
    if (!slug) {
      return res.status(400).json({ error: 'projectSlug is required.' });
    }

    const body = req.body || {};
    const validationErr = validateProgressPayload(body);
    if (validationErr) {
      return res.status(400).json({ error: validationErr });
    }

    const { useMemoryStore } = getDbState();
    const proj = await findProjectBySlugOrId(slug, useMemoryStore);
    if (!proj) {
      return res.status(404).json({ error: 'Project recommendation not found.' });
    }

    const now = new Date();
    let pr;

    if (useMemoryStore) {
      if (!Array.isArray(memoryStore.projectProgress)) memoryStore.projectProgress = [];
      pr = memoryStore.projectProgress.find(p => p.userId === userId && p.projectSlug === slug);
      if (!pr) {
        pr = {
          userId,
          projectSlug: slug,
          roadmapSlug: proj.roadmapSlug,
          status: 'completed',
          startedAt: now,
          completedAt: now,
          githubUrl: '',
          liveUrl: '',
          demoUrl: '',
          reportUrl: '',
          role: '',
          notes: '',
          checklist: buildDefaultChecklist(proj),
          updatedAt: now
        };
        memoryStore.projectProgress.push(pr);
      }
      pr.status = 'completed';
      if (!pr.startedAt) pr.startedAt = now;
      pr.completedAt = now;
      if (body.githubUrl !== undefined) pr.githubUrl = String(body.githubUrl || '').trim();
      if (body.liveUrl !== undefined) pr.liveUrl = String(body.liveUrl || '').trim();
      if (body.demoUrl !== undefined) pr.demoUrl = String(body.demoUrl || '').trim();
      if (body.reportUrl !== undefined) pr.reportUrl = String(body.reportUrl || '').trim();
      if (body.role !== undefined) pr.role = String(body.role || '').trim();
      if (body.notes !== undefined) pr.notes = String(body.notes || '');
      pr.updatedAt = now;
    } else {
      pr = await UserProjectProgress.findOne({ userId, projectSlug: slug });
      if (!pr) {
        pr = new UserProjectProgress({
          userId,
          projectSlug: slug,
          roadmapSlug: proj.roadmapSlug,
          startedAt: now,
          checklist: buildDefaultChecklist(proj)
        });
      }
      pr.status = 'completed';
      if (!pr.startedAt) pr.startedAt = now;
      pr.completedAt = now;
      if (body.githubUrl !== undefined) pr.githubUrl = String(body.githubUrl || '').trim();
      if (body.liveUrl !== undefined) pr.liveUrl = String(body.liveUrl || '').trim();
      if (body.demoUrl !== undefined) pr.demoUrl = String(body.demoUrl || '').trim();
      if (body.reportUrl !== undefined) pr.reportUrl = String(body.reportUrl || '').trim();
      if (body.role !== undefined) pr.role = String(body.role || '').trim();
      if (body.notes !== undefined) pr.notes = String(body.notes || '');
      pr.updatedAt = now;
      await pr.save();
    }

    const syncedProject = await upsertProfileProject(userId, proj, pr, useMemoryStore);

    return res.json({
      message: `Project "${syncedProject.name}" completed and synced to your Profile!`,
      project: syncedProject,
      progress: pr
    });
  } catch (error) {
    next(error);
  }
};

const reopenProject = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { slug } = req.params;
    const { useMemoryStore } = getDbState();

    const proj = await findProjectBySlugOrId(slug, useMemoryStore);
    if (!proj) {
      return res.status(404).json({ error: 'Project recommendation not found.' });
    }

    const now = new Date();
    let pr;

    if (useMemoryStore) {
      if (!Array.isArray(memoryStore.projectProgress)) memoryStore.projectProgress = [];
      pr = memoryStore.projectProgress.find(p => p.userId === userId && p.projectSlug === slug);
      if (pr) {
        pr.status = 'in_progress';
        pr.completedAt = null;
        pr.updatedAt = now;
      }
    } else {
      pr = await UserProjectProgress.findOne({ userId, projectSlug: slug });
      if (pr) {
        pr.status = 'in_progress';
        pr.completedAt = null;
        pr.updatedAt = now;
        await pr.save();
      }
    }

    await removeProfileProject(userId, slug, useMemoryStore);

    return res.json({
      message: `Project "${proj.title}" reopened.`,
      progress: pr || null
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRecommendedProjects: getProjectsList,
  getProjectsForRoadmap,
  getRecommendedWithScores,
  getProgressSummary,
  getProjectById,
  startProject,
  updateProjectProgress,
  completeProject,
  reopenProject
};
