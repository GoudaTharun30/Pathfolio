/**
 * Idempotent Roadmap & Project Seeder / Upsert Service
 */

const CareerRoadmap = require('../models/CareerRoadmap');
const ProjectRecommendation = require('../models/ProjectRecommendation');

/**
 * Upsert roadmaps into MongoDB by slug, comparing version to skip unchanged docs.
 */
async function upsertRoadmapsMongo(roadmaps) {
  const existing = await CareerRoadmap.find({}, { slug: 1, version: 1 }).lean();
  const existingBySlug = new Map(existing.map(doc => [doc.slug, doc.version || 0]));

  const ops = [];
  for (const r of roadmaps) {
    const targetVersion = r.version || 1;
    const currentVersion = existingBySlug.get(r.slug);
    if (currentVersion === undefined || currentVersion !== targetVersion) {
      ops.push({
        updateOne: {
          filter: { slug: r.slug },
          update: { $set: r },
          upsert: true
        }
      });
    }
  }

  if (ops.length === 0) {
    return { total: roadmaps.length, upserted: 0, modified: 0, skipped: roadmaps.length };
  }

  const res = await CareerRoadmap.bulkWrite(ops, { ordered: false });
  return {
    total: roadmaps.length,
    upserted: res.upsertedCount || 0,
    modified: res.modifiedCount || 0,
    skipped: roadmaps.length - ops.length
  };
}

/**
 * Upsert projects into MongoDB by slug so npm run seed is idempotent.
 */
async function upsertProjectsMongo(projects) {
  if (!Array.isArray(projects) || projects.length === 0) {
    return { total: 0, upserted: 0, modified: 0, skipped: 0 };
  }
  const existing = await ProjectRecommendation.find({}, { slug: 1 }).lean();
  const existingSlugs = new Set(existing.map(p => p.slug));

  const ops = [];
  for (const p of projects) {
    if (!existingSlugs.has(p.slug)) {
      ops.push({
        updateOne: {
          filter: { slug: p.slug },
          update: { $set: p },
          upsert: true
        }
      });
    }
  }

  if (ops.length === 0) {
    return { total: projects.length, upserted: 0, modified: 0, skipped: projects.length };
  }

  const res = await ProjectRecommendation.bulkWrite(ops, { ordered: false });
  return {
    total: projects.length,
    upserted: res.upsertedCount || 0,
    modified: res.modifiedCount || 0,
    skipped: projects.length - ops.length
  };
}

/**
 * Ensure in-memory store has the latest merged roadmaps.
 */
function ensureMemoryRoadmaps(memoryStore, roadmaps) {
  if (!Array.isArray(memoryStore.roadmaps) || memoryStore.roadmaps.length === 0) {
    memoryStore.roadmaps = [...roadmaps];
    return memoryStore.roadmaps;
  }

  const bySlug = new Map(memoryStore.roadmaps.map(r => [r.slug, r]));
  let changed = false;
  for (const r of roadmaps) {
    const cur = bySlug.get(r.slug);
    if (!cur || (cur.version || 0) !== (r.version || 1)) {
      bySlug.set(r.slug, r);
      changed = true;
    }
  }
  if (changed) {
    memoryStore.roadmaps = Array.from(bySlug.values());
  }
  return memoryStore.roadmaps;
}

module.exports = {
  upsertRoadmapsMongo,
  upsertProjectsMongo,
  ensureMemoryRoadmaps
};
