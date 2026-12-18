/**
 * Derives ProjectRecommendation documents from a CareerRoadmap's embedded projects[].
 * Never overwrites hand-curated docs that already exist in existingCuratedSlugs.
 */

const SLUG_SUFFIXES = ['easy-1', 'easy-2', 'med-1', 'med-2', 'hard-1'];
const DIFFICULTIES_BY_INDEX = ['easy', 'easy', 'medium', 'medium', 'hard'];

function collectRoadmapTopics(roadmap) {
  const topics = [];
  for (const lvl of roadmap.levels || []) {
    for (const t of lvl.topics || []) {
      if (t && t.id) {
        topics.push({
          id: t.id,
          levelNumber: lvl.levelNumber || 1,
          title: String(t.title || '').toLowerCase(),
          skills: (t.skills || []).map(s => String(s).toLowerCase())
        });
      }
    }
  }
  return topics;
}

function matchTopicIdsFromKeywords(roadmapTopics, keywords) {
  if (!roadmapTopics.length) return [];
  const lowerKeys = (keywords || []).map(k => String(k).toLowerCase().trim()).filter(Boolean);
  const matched = [];
  for (const topic of roadmapTopics) {
    const haystack = `${topic.title} ${topic.skills.join(' ')}`;
    if (lowerKeys.some(kw => kw.length >= 2 && haystack.includes(kw))) {
      matched.push(topic.id);
    }
    if (matched.length >= 4) break;
  }
  if (!matched.length && roadmapTopics.length) {
    return roadmapTopics.slice(0, Math.min(2, roadmapTopics.length)).map(t => t.id);
  }
  return matched;
}

function deriveProjectDocs(roadmap, existingCuratedSlugs = new Set()) {
  if (!roadmap || !roadmap.slug || !Array.isArray(roadmap.projects)) return [];

  const roadmapTopics = collectRoadmapTopics(roadmap);
  const validTopicIdSet = new Set(roadmapTopics.map(t => t.id));
  const docs = [];

  roadmap.projects.slice(0, 5).forEach((embedded, idx) => {
    const suffix = SLUG_SUFFIXES[idx] || `proj-${idx + 1}`;
    const slug = `${roadmap.slug}-${suffix}`;
    if (existingCuratedSlugs.has(slug)) return;

    const difficulty = String(embedded.difficulty || DIFFICULTIES_BY_INDEX[idx] || 'medium').toLowerCase();
    const rawRelated = Array.isArray(embedded.relatedTopicIds)
      ? embedded.relatedTopicIds.filter(id => validTopicIdSet.has(id))
      : [];
    const relatedTopicIds = rawRelated.length
      ? rawRelated
      : matchTopicIdsFromKeywords(roadmapTopics, [
          ...(embedded.technologies || []),
          ...(embedded.skillsLearned || [])
        ]);

    const rawUnlocks = Array.isArray(embedded.unlocksAfterTopicIds)
      ? embedded.unlocksAfterTopicIds.filter(id => validTopicIdSet.has(id))
      : [];
    const unlocksAfterTopicIds = rawUnlocks.length
      ? rawUnlocks
      : relatedTopicIds.slice(0, Math.min(2, relatedTopicIds.length));

    docs.push({
      slug,
      roadmapSlug: roadmap.slug,
      title: embedded.title,
      difficulty: ['easy', 'medium', 'hard'].includes(difficulty) ? difficulty : DIFFICULTIES_BY_INDEX[idx],
      recommendedOrder: idx + 1,
      description: embedded.description || '',
      whyBuildIt: embedded.whyBuildIt || '',
      estimatedTime: embedded.estimatedTime || (difficulty === 'easy' ? '1 week' : difficulty === 'medium' ? '2-3 weeks' : '4-6 weeks'),
      technologies: Array.isArray(embedded.technologies) ? embedded.technologies : [],
      skillsLearned: Array.isArray(embedded.skillsLearned) ? embedded.skillsLearned : [],
      features: Array.isArray(embedded.features) ? embedded.features : [],
      prerequisites: Array.isArray(embedded.prerequisites) ? embedded.prerequisites : [],
      resumeValue: embedded.resumeValue || 'High',
      portfolioValue: embedded.portfolioValue || 'High',
      developmentSteps: Array.isArray(embedded.developmentSteps) ? embedded.developmentSteps : [],
      relatedTopicIds,
      unlocksAfterTopicIds,
      tools: Array.isArray(embedded.tools) && embedded.tools.length ? embedded.tools : (embedded.technologies || []).slice(0, 4),
      estimatedCost: embedded.estimatedCost || 'Free',
      hardwareNeeded: Array.isArray(embedded.hardwareNeeded) ? embedded.hardwareNeeded : [],
      teamSize: embedded.teamSize || 'Solo',
      deliverables: Array.isArray(embedded.deliverables) ? embedded.deliverables : [],
      evaluationCriteria: Array.isArray(embedded.evaluationCriteria) ? embedded.evaluationCriteria : [],
      extensions: Array.isArray(embedded.extensions) ? embedded.extensions : [],
      resources: Array.isArray(embedded.resources) ? embedded.resources : [],
      tags: Array.isArray(embedded.tags) ? embedded.tags : [],
      version: embedded.version || 1,
      source: 'roadmap-embedded'
    });
  });

  return docs;
}

module.exports = {
  deriveProjectDocs,
  collectRoadmapTopics,
  matchTopicIdsFromKeywords
};
