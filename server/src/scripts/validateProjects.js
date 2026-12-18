/**
 * Validator for Project Recommendations Seed Data.
 * Checks:
 *  - Every roadmap slug has exactly 5 core docs (recommendedOrder 1..5)
 *  - Core difficulty order is easy, easy, medium, medium, hard
 *  - All project slugs are unique
 *  - developmentSteps >= 6 and NO step text is shared verbatim between any two projects
 *  - relatedTopicIds & unlocksAfterTopicIds all exist in that roadmap's topics
 *  - deliverables >= 2, evaluationCriteria >= 3, description >= 60 chars
 *  - resource URLs start with https://
 *
 * Usage: npm run validate:projects
 */

const seedData = require('../seeds/seedData');

function validateProjects() {
  const roadmaps = seedData.roadmaps || [];
  const projects = seedData.projects || [];
  const errors = [];

  const roadmapBySlug = new Map();
  const topicIdsByRoadmap = new Map();

  for (const r of roadmaps) {
    roadmapBySlug.set(r.slug, r);
    const ids = new Set();
    for (const lvl of r.levels || []) {
      for (const t of lvl.topics || []) {
        if (t && t.id) ids.add(t.id);
      }
    }
    topicIdsByRoadmap.set(r.slug, ids);
  }

  const seenSlugs = new Set();
  const seenStepText = new Map(); // normalized step -> slug
  const coreByRoadmap = new Map();

  for (const p of projects) {
    if (!p.slug) {
      errors.push('Project missing slug');
      continue;
    }
    if (seenSlugs.has(p.slug)) {
      errors.push(`Duplicate project slug: ${p.slug}`);
    }
    seenSlugs.add(p.slug);

    if (!roadmapBySlug.has(p.roadmapSlug)) {
      errors.push(`${p.slug}: references unknown roadmapSlug "${p.roadmapSlug}"`);
    }

    if (!p.description || String(p.description).trim().length < 60) {
      errors.push(`${p.slug}: description must be >= 60 chars (got ${(p.description || '').length})`);
    }

    const steps = Array.isArray(p.developmentSteps) ? p.developmentSteps : [];
    if (steps.length < 6) {
      errors.push(`${p.slug}: developmentSteps must have >= 6 steps (got ${steps.length})`);
    }
    for (const st of steps) {
      const norm = String(st || '').trim().toLowerCase();
      if (!norm) {
        errors.push(`${p.slug}: contains empty developmentStep`);
        continue;
      }
      if (seenStepText.has(norm)) {
        errors.push(`${p.slug}: shares developmentStep "${st}" with ${seenStepText.get(norm)}`);
      } else {
        seenStepText.set(norm, p.slug);
      }
    }

    const validTopics = topicIdsByRoadmap.get(p.roadmapSlug) || new Set();
    for (const tid of p.relatedTopicIds || []) {
      if (!validTopics.has(tid)) {
        errors.push(`${p.slug}: relatedTopicId "${tid}" does not exist in roadmap "${p.roadmapSlug}"`);
      }
    }
    for (const tid of p.unlocksAfterTopicIds || []) {
      if (!validTopics.has(tid)) {
        errors.push(`${p.slug}: unlocksAfterTopicId "${tid}" does not exist in roadmap "${p.roadmapSlug}"`);
      }
    }

    if (!Array.isArray(p.deliverables) || p.deliverables.length < 2) {
      errors.push(`${p.slug}: deliverables must have >= 2 items`);
    }
    if (!Array.isArray(p.evaluationCriteria) || p.evaluationCriteria.length < 3) {
      errors.push(`${p.slug}: evaluationCriteria must have >= 3 items`);
    }

    for (const res of p.resources || []) {
      if (!res || !res.url || !String(res.url).startsWith('https://')) {
        errors.push(`${p.slug}: resource URL must start with https:// (got ${res?.url})`);
      }
    }

    if ((p.recommendedOrder || 0) >= 1 && (p.recommendedOrder || 0) <= 5) {
      if (!coreByRoadmap.has(p.roadmapSlug)) coreByRoadmap.set(p.roadmapSlug, []);
      coreByRoadmap.get(p.roadmapSlug).push(p);
    }
  }

  const expectedDiffs = ['easy', 'easy', 'medium', 'medium', 'hard'];
  const summaryRows = [];

  for (const r of roadmaps) {
    const core = (coreByRoadmap.get(r.slug) || []).slice().sort((a, b) => a.recommendedOrder - b.recommendedOrder);
    summaryRows.push({ slug: r.slug, coreCount: core.length });
    if (core.length !== 5) {
      errors.push(`Roadmap "${r.slug}": expected 5 core projects, found ${core.length}`);
      continue;
    }
    core.forEach((proj, idx) => {
      if (proj.difficulty !== expectedDiffs[idx]) {
        errors.push(`Roadmap "${r.slug}" order ${idx + 1} (${proj.slug}): expected difficulty "${expectedDiffs[idx]}", got "${proj.difficulty}"`);
      }
    });
  }

  console.log('====================================================');
  console.log('   Pathfolio Project Recommendations Validator');
  console.log('====================================================');
  console.log(`Roadmaps checked : ${roadmaps.length}`);
  console.log(`Total projects   : ${projects.length}`);
  console.log('\nRoadmap Slug -> Core Project Count:');
  summaryRows.forEach(row => {
    console.log(`  ${row.slug.padEnd(36)} ${row.coreCount}`);
  });

  if (errors.length > 0) {
    console.error(`\n❌ VALIDATION FAILED with ${errors.length} error(s):`);
    errors.slice(0, 30).forEach(e => console.error(`  - ${e}`));
    process.exit(1);
  }

  console.log('\n✅ ALL PROJECT VALIDATIONS PASSED!');
  process.exit(0);
}

validateProjects();
