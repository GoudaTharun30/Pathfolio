/**
 * Reports which ProjectRecommendation docs in seedData are missing any upgraded fields.
 * Usage: node server/src/scripts/enrichProjects.js
 */

const seedData = require('../seeds/seedData');

function auditProjects() {
  const projects = seedData.projects || [];
  const report = [];

  for (const p of projects) {
    const missing = [];
    if (!Array.isArray(p.developmentSteps) || p.developmentSteps.length < 6) missing.push('developmentSteps(<6)');
    if (!Array.isArray(p.relatedTopicIds) || p.relatedTopicIds.length === 0) missing.push('relatedTopicIds');
    if (!Array.isArray(p.unlocksAfterTopicIds) || p.unlocksAfterTopicIds.length === 0) missing.push('unlocksAfterTopicIds');
    if (!Array.isArray(p.tools) || p.tools.length === 0) missing.push('tools');
    if (!p.estimatedCost) missing.push('estimatedCost');
    if (!Array.isArray(p.deliverables) || p.deliverables.length < 2) missing.push('deliverables(<2)');
    if (!Array.isArray(p.evaluationCriteria) || p.evaluationCriteria.length < 3) missing.push('evaluationCriteria(<3)');
    if (!Array.isArray(p.resources) || p.resources.length === 0) missing.push('resources');

    if (missing.length > 0) {
      report.push({ slug: p.slug, missing });
    }
  }

  console.log(`Audited ${projects.length} project docs.`);
  console.log(`Docs with missing fields: ${report.length}`);
  if (report.length > 0) {
    console.log(JSON.stringify(report.slice(0, 20), null, 2));
  }
}

auditProjects();
