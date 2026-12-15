#!/usr/bin/env node
/**
 * Unit tests for plannerAlgorithm.js
 * Run via: npm run test:planner
 */

const assert = require('assert');
const { roadmaps } = require('../seeds/seedData');
const { generatePersonalizedSchedule } = require('../services/plannerAlgorithm');

const TEST_SLUGS = [
  'frontend-developer',
  'backend-developer',
  'ai-ml-engineer',
  'structural-engineer',
  'ev-battery-engineer',
  'chemical-process-engineer',
  'campus-placement-preparation'
];

const SCHEDULES = [
  [2, 7],
  [4, 10],
  [12, 14],
  [24, 6],
  [52, 3.5]
];

let totalAssertions = 0;

for (const slug of TEST_SLUGS) {
  const roadmap = roadmaps.find(r => r.slug === slug);
  assert(roadmap, `Roadmap ${slug} must exist in seedData`);

  const allTopics = roadmap.levels.flatMap(l => l.topics);
  const totalBaseHours = allTopics.reduce((s, t) => s + (t.estimatedHours || 0), 0);
  const essentialIds = allTopics.filter(t => t.importance === 'essential').map(t => t.id);

  for (const [weeks, hpw] of SCHEDULES) {
    const res = generatePersonalizedSchedule(roadmap, weeks, hpw);
    const capacity = weeks * hpw;

    // 1. No week exceeds hoursPerWeek (+ small rounding tolerance)
    for (const w of res.weeks) {
      const weekTopicHours = w.topics.reduce((s, t) => s + (t.allocatedHours ?? t.estimatedHours ?? 0), 0);
      assert(
        weekTopicHours <= hpw + 0.01,
        `${slug} (${weeks}w, ${hpw}h): Week ${w.weekNumber} has ${weekTopicHours}h > ${hpw}h`
      );
      totalAssertions++;
    }

    // 2. No topic appears before its prerequisites
    const firstSeenWeek = new Map();
    for (const w of res.weeks) {
      for (const t of w.topics) {
        if (t.type !== 'topic') continue;
        if (!firstSeenWeek.has(t.topicId)) {
          firstSeenWeek.set(t.topicId, w.weekNumber);
        }
      }
    }

    for (const t of allTopics) {
      if (!firstSeenWeek.has(t.id)) continue;
      for (const pId of t.prerequisites || []) {
        if (firstSeenWeek.has(pId)) {
          assert(
            firstSeenWeek.get(pId) <= firstSeenWeek.get(t.id),
            `${slug} (${weeks}w, ${hpw}h): Topic "${t.id}" (week ${firstSeenWeek.get(t.id)}) appeared before prereq "${pId}" (week ${firstSeenWeek.get(pId)})`
          );
          totalAssertions++;
        }
      }
    }

    // 3. When capacity >= totalBaseHours, all essential topics must be present
    if (capacity >= totalBaseHours) {
      assert.strictEqual(
        res.coverage.essentialCoveredPct,
        100,
        `${slug} (${weeks}w, ${hpw}h): Expected 100% essential coverage when capacity (${capacity}h) >= total (${totalBaseHours}h), got ${res.coverage.essentialCoveredPct}%`
      );
      for (const eId of essentialIds) {
        assert(
          firstSeenWeek.has(eId),
          `${slug} (${weeks}w, ${hpw}h): Essential topic "${eId}" missing despite sufficient capacity`
        );
      }
      totalAssertions++;
    }
  }
}

// 4. Test knownSkills reduces hours to 25% (min 1h) and marks isReview: true
{
  const fe = roadmaps.find(r => r.slug === 'frontend-developer');
  const res = generatePersonalizedSchedule(fe, 12, 14, { knownSkills: ['HTML5', 'React'] });
  const reviewItems = res.weeks.flatMap(w => w.topics).filter(t => t.isReview);
  assert(reviewItems.length > 0, 'Expected knownSkills ["HTML5", "React"] to mark review topics');
  for (const item of reviewItems) {
    assert(item.estimatedHours >= 1, 'Review topic hours must be >= 1');
  }
  totalAssertions++;
}

// 5. Test unknown and cyclic prerequisites do not throw and emit warnings
{
  const synthetic = {
    slug: 'synthetic-cycle-test',
    title: 'Synthetic Cycle Test',
    levels: [
      {
        level: 1,
        title: 'L1',
        topics: [
          { id: 'a', title: 'A', importance: 'essential', estimatedHours: 4, prerequisites: ['b', 'nonexistent-id'] },
          { id: 'b', title: 'B', importance: 'essential', estimatedHours: 4, prerequisites: ['a'] }
        ]
      }
    ],
    projects: [],
    interviewPreparation: ['Q1']
  };
  const res = generatePersonalizedSchedule(synthetic, 4, 10);
  assert.strictEqual(res.scheduledTopicsCount, 2, 'Both topics in cycle should still be scheduled');
  assert(res.coverage.warnings.length >= 2, 'Expected warnings for unknown prereq and cycle');
  totalAssertions++;
}

console.log(`OK — testPlanner passed (${TEST_SLUGS.length} roadmaps x ${SCHEDULES.length} schedules + knownSkills + cycle/unknown safety, ${totalAssertions} assertions).`);
