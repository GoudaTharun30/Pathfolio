/**
 * Unit tests for server/src/services/projectRecommender.js
 * Usage: npm run test:projects
 */

const assert = require('assert');
const { recommend, normalizeSkill } = require('../services/projectRecommender');

const sampleRoadmap = {
  slug: 'frontend-developer',
  title: 'Frontend Developer'
};

const sampleProjects = [
  {
    slug: 'frontend-developer-easy-1',
    roadmapSlug: 'frontend-developer',
    title: 'Portfolio Page',
    difficulty: 'easy',
    recommendedOrder: 1,
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    skillsLearned: ['Grid', 'DOM'],
    tools: ['Git'],
    unlocksAfterTopicIds: ['fe-html-semantics', 'fe-css-flexbox-grid']
  },
  {
    slug: 'frontend-developer-easy-2',
    roadmapSlug: 'frontend-developer',
    title: 'Filter Interface',
    difficulty: 'easy',
    recommendedOrder: 2,
    technologies: ['JavaScript', 'HTML5'],
    skillsLearned: ['Filtering'],
    tools: ['VS Code'],
    unlocksAfterTopicIds: ['fe-js-basics', 'fe-js-dom']
  },
  {
    slug: 'frontend-developer-med-1',
    roadmapSlug: 'frontend-developer',
    title: 'Job Tracker',
    difficulty: 'medium',
    recommendedOrder: 3,
    technologies: ['React', 'TailwindCSS'],
    skillsLearned: ['Hooks'],
    tools: ['Vite'],
    unlocksAfterTopicIds: ['fe-react-fundamentals', 'fe-react-hooks']
  },
  {
    slug: 'frontend-developer-med-2',
    roadmapSlug: 'frontend-developer',
    title: 'Weather Dashboard',
    difficulty: 'medium',
    recommendedOrder: 4,
    technologies: ['React', 'Fetch API'],
    skillsLearned: ['Async'],
    tools: ['Chart.js'],
    unlocksAfterTopicIds: ['fe-js-async', 'fe-react-hooks']
  },
  {
    slug: 'frontend-developer-hard-1',
    roadmapSlug: 'frontend-developer',
    title: 'Collaborative Canvas',
    difficulty: 'hard',
    recommendedOrder: 5,
    technologies: ['React', 'TypeScript', 'WebSockets'],
    skillsLearned: ['Canvas'],
    tools: ['Redux Toolkit'],
    unlocksAfterTopicIds: ['fe-typescript', 'fe-react-hooks']
  }
];

// 1. New user with no data -> order 1 is nextUp, hard is soft-locked
{
  const res = recommend({ roadmap: sampleRoadmap, projects: sampleProjects });
  assert.strictEqual(res.length, 5);
  const next = res.filter(p => p.nextUp);
  assert.strictEqual(next.length, 1, 'Exactly one project must be nextUp');
  assert.strictEqual(next[0].recommendedOrder, 1, 'New user should get order 1 as nextUp');
  const hard = res.find(p => p.difficulty === 'hard');
  assert.strictEqual(hard.locked, true, 'Hard project should be soft-locked before any medium is completed');
  assert.strictEqual(hard.lockHint, 'Recommended after Project #3');
}

// 2. Alias matching ("reactjs" -> "React", "js" -> "JavaScript", "py" -> "Python")
{
  assert.strictEqual(normalizeSkill('reactjs'), 'react');
  assert.strictEqual(normalizeSkill('JS'), 'javascript');
  assert.strictEqual(normalizeSkill('py'), 'python');

  const noSkillRes = recommend({ roadmap: sampleRoadmap, projects: sampleProjects, profile: { skills: [] } });
  const reactSkillRes = recommend({ roadmap: sampleRoadmap, projects: sampleProjects, profile: { skills: ['reactjs', 'js'] } });
  const med1NoSkill = noSkillRes.find(p => p.slug === 'frontend-developer-med-1');
  const med1WithSkill = reactSkillRes.find(p => p.slug === 'frontend-developer-med-1');
  assert.ok(med1WithSkill.score > med1NoSkill.score, 'Matching alias skills must raise fit score');
  assert.ok(med1WithSkill.reasons.some(r => r.includes('React')), 'Reasons should mention matched skill React');
}

// 3. Completed easy 1-2 -> medium is nextUp, hard still locked until 1 medium completed
{
  const progress = [
    { projectSlug: 'frontend-developer-easy-1', status: 'completed' },
    { projectSlug: 'frontend-developer-easy-2', status: 'completed' }
  ];
  const res = recommend({ roadmap: sampleRoadmap, projects: sampleProjects, progress });
  const next = res.find(p => p.nextUp);
  assert.strictEqual(next.recommendedOrder, 3, 'Order 3 (medium) should be nextUp after easy 1 & 2');
  assert.strictEqual(res.find(p => p.difficulty === 'hard').locked, true, 'Hard still locked until 1 medium done');
  assert.strictEqual(res.find(p => p.recommendedOrder === 1).nextUp, false, 'Completed project is never nextUp');
}

// 4. Medium completed -> hard unlocked
{
  const progress = [
    { projectSlug: 'frontend-developer-med-1', status: 'completed' }
  ];
  const res = recommend({ roadmap: sampleRoadmap, projects: sampleProjects, progress });
  assert.strictEqual(res.find(p => p.difficulty === 'hard').locked, false, 'Hard unlocks once >=1 medium is completed');
}

// 5. Unknown roadmap / empty projects -> returns []
{
  const res = recommend({ roadmap: null, projects: [] });
  assert.deepStrictEqual(res, []);
}

console.log('✅ All projectRecommender unit tests passed!');
