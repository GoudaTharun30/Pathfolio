/**
 * Time-Based Personalized Learning Path Scheduler
 * Topological prerequisite ordering + hours-based bin packing + known-skill review + milestones.
 */

const IMPORTANCE_WEIGHTS = {
  essential: 4,
  important: 3,
  advanced: 2,
  optional: 1
};

function normalizeSkill(s) {
  return String(s || '').trim().toLowerCase();
}

/**
 * Topological sort over exact prerequisite topic IDs.
 * Tie-breaks by importance (essential > important > advanced > optional), then levelNumber, then originalIndex.
 * Detects unknown prerequisite IDs and cycles, emitting warnings without throwing.
 */
function topologicalSortTopics(allTopics) {
  const warnings = [];
  const topicById = new Map(allTopics.map(t => [t.topicId, t]));

  // Validate prerequisites and build adjacency list (prereq -> dependents)
  const inDegree = new Map();
  const dependents = new Map();

  for (const t of allTopics) {
    inDegree.set(t.topicId, 0);
    dependents.set(t.topicId, []);
  }

  for (const t of allTopics) {
    const validPrereqs = new Set();
    for (const prereqId of t.prerequisites || []) {
      if (!topicById.has(prereqId)) {
        warnings.push(`Unknown prerequisite "${prereqId}" referenced by topic "${t.topicId}" (ignored).`);
        continue;
      }
      if (prereqId === t.topicId) {
        warnings.push(`Self-prerequisite detected on topic "${t.topicId}" (ignored).`);
        continue;
      }
      if (!validPrereqs.has(prereqId)) {
        validPrereqs.add(prereqId);
        dependents.get(prereqId).push(t.topicId);
        inDegree.set(t.topicId, inDegree.get(t.topicId) + 1);
      }
    }
    t._validPrereqs = Array.from(validPrereqs);
  }

  const compareTopics = (a, b) => {
    const wDiff = (IMPORTANCE_WEIGHTS[b.importance] || 0) - (IMPORTANCE_WEIGHTS[a.importance] || 0);
    if (wDiff !== 0) return wDiff;
    if (a.levelNumber !== b.levelNumber) return a.levelNumber - b.levelNumber;
    return a.originalIndex - b.originalIndex;
  };

  const ordered = [];
  const remaining = new Set(allTopics.map(t => t.topicId));
  let cycleWarned = false;

  while (remaining.size > 0) {
    const ready = [];
    for (const id of remaining) {
      if ((inDegree.get(id) || 0) === 0) {
        ready.push(topicById.get(id));
      }
    }

    let chosen;
    if (ready.length > 0) {
      ready.sort(compareTopics);
      chosen = ready[0];
    } else {
      // Cycle detected: break cleanly without crashing
      if (!cycleWarned) {
        warnings.push('Cyclic prerequisite dependency detected; breaking cycle by level/importance order.');
        cycleWarned = true;
      }
      const fallbackPool = Array.from(remaining).map(id => topicById.get(id));
      fallbackPool.sort((a, b) => a.levelNumber - b.levelNumber || compareTopics(a, b));
      chosen = fallbackPool[0];
    }

    ordered.push(chosen);
    remaining.delete(chosen.topicId);

    for (const depId of dependents.get(chosen.topicId) || []) {
      if (remaining.has(depId)) {
        inDegree.set(depId, Math.max(0, (inDegree.get(depId) || 0) - 1));
      }
    }
  }

  return { ordered, warnings };
}

/**
 * Select topics when total hours exceed totalCapacityHours, prioritizing essential -> important -> advanced -> optional.
 */
function selectWithinCapacity(orderedTopics, totalCapacityHours) {
  const totalEssential = orderedTopics.filter(t => t.importance === 'essential').length;

  // Priority order for inclusion: importance desc, then topological order index
  const indexed = orderedTopics.map((t, topoIdx) => ({ ...t, topoIdx }));
  const byPriority = [...indexed].sort((a, b) => {
    const wDiff = (IMPORTANCE_WEIGHTS[b.importance] || 0) - (IMPORTANCE_WEIGHTS[a.importance] || 0);
    if (wDiff !== 0) return wDiff;
    return a.topoIdx - b.topoIdx;
  });

  const selectedIds = new Set();
  let usedHours = 0;

  for (const t of byPriority) {
    if (usedHours + t.effectiveHours <= totalCapacityHours || selectedIds.size === 0) {
      selectedIds.add(t.topicId);
      usedHours += t.effectiveHours;
    }
  }

  const keptTopics = orderedTopics.filter(t => selectedIds.has(t.topicId));
  const droppedTopicIds = orderedTopics.filter(t => !selectedIds.has(t.topicId)).map(t => t.topicId);
  const keptEssential = keptTopics.filter(t => t.importance === 'essential').length;
  const essentialCoveredPct = totalEssential > 0 ? Math.round((keptEssential / totalEssential) * 100) : 100;

  return { keptTopics, droppedTopicIds, essentialCoveredPct };
}

/**
 * Generate a personalized learning schedule based on available weeks, weekly hours, and known skills.
 */
function generatePersonalizedSchedule(roadmap, durationWeeks, hoursPerWeek, options = {}) {
  const weeksCount = Math.max(1, Number(durationWeeks) || 12);
  const weeklyCap = Math.max(1, Number(hoursPerWeek) || 10);
  const totalCapacityHours = Math.round(weeksCount * weeklyCap * 100) / 100;

  const knownSet = new Set(
    (Array.isArray(options.knownSkills) ? options.knownSkills : [])
      .map(normalizeSkill)
      .filter(Boolean)
  );

  // 1. Flatten all topics from all levels
  const allTopics = [];
  let idx = 0;
  (roadmap.levels || []).forEach(lvl => {
    (lvl.topics || []).forEach(t => {
      const topicSkills = (t.skills || []).map(normalizeSkill).filter(Boolean);
      const isReview = knownSet.size > 0 && topicSkills.some(sk => knownSet.has(sk));
      const baseHours = Number(t.estimatedHours) || 4;
      const effectiveHours = isReview ? Math.max(1, Math.round(baseHours * 0.25)) : baseHours;

      allTopics.push({
        topicId: t.id || t.title.toLowerCase().replace(/[^a-z0-9]/g, '-'),
        title: t.title,
        importance: t.importance || 'essential',
        difficulty: t.difficulty || 'beginner',
        estimatedHours: baseHours,
        effectiveHours,
        isReview,
        prerequisites: Array.isArray(t.prerequisites) ? t.prerequisites : [],
        levelNumber: lvl.level || 1,
        levelTitle: lvl.title || '',
        originalIndex: idx++
      });
    });
  });

  // 2. Topological sort over exact prerequisite IDs
  const { ordered, warnings } = topologicalSortTopics(allTopics);

  const totalTopicHours = ordered.reduce((sum, t) => sum + t.effectiveHours, 0);
  const totalEssentialCount = ordered.filter(t => t.importance === 'essential').length;

  let selectedTopics = ordered;
  let droppedTopicIds = [];
  let essentialCoveredPct = 100;

  if (totalTopicHours > totalCapacityHours) {
    const capRes = selectWithinCapacity(ordered, totalCapacityHours);
    selectedTopics = capRes.keptTopics;
    droppedTopicIds = capRes.droppedTopicIds;
    essentialCoveredPct = capRes.essentialCoveredPct;

    if (droppedTopicIds.length > 0) {
      warnings.push(
        `Your ${weeksCount}-week plan covers ${essentialCoveredPct}% of essential topics (${droppedTopicIds.length} topic(s) omitted); increase hours or duration to cover the rest.`
      );
    }
  }

  // 3. Build milestone insertion points (after every 2-3 levels, referencing embedded projects easy -> medium -> hard)
  const embeddedProjects = Array.isArray(roadmap.projects) ? roadmap.projects : [];
  const levelNumbers = Array.from(new Set(selectedTopics.map(t => t.levelNumber))).sort((a, b) => a - b);
  const milestoneAfterLevel = new Map();
  if (embeddedProjects.length > 0 && levelNumbers.length >= 2) {
    const step = levelNumbers.length >= 6 ? 2 : Math.max(2, Math.ceil(levelNumbers.length / 3));
    let projIdx = 0;
    for (let i = step - 1; i < levelNumbers.length && projIdx < embeddedProjects.length; i += step) {
      milestoneAfterLevel.set(levelNumbers[i], embeddedProjects[projIdx++]);
    }
  }

  // 4. Hours-based sequential bin packing across weeks 1..weeksCount (splitting large topics if needed)
  const weeksSchedule = [];
  let currentWeekNum = 1;
  let currentWeekTopics = [];
  let currentWeekHours = 0;
  const triggeredMilestoneLevels = new Set();

  const flushWeek = () => {
    if (currentWeekTopics.length === 0) return;
    const firstTopic = currentWeekTopics.find(x => x.type === 'topic') || currentWeekTopics[0];
    weeksSchedule.push({
      weekNumber: currentWeekNum,
      monthNumber: Math.ceil(currentWeekNum / 4),
      title: `Week ${currentWeekNum}: ${firstTopic.title}`,
      totalHours: Math.round(currentWeekHours * 100) / 100,
      topics: currentWeekTopics
    });
    currentWeekNum++;
    currentWeekTopics = [];
    currentWeekHours = 0;
  };

  for (let i = 0; i < selectedTopics.length; i++) {
    const t = selectedTopics[i];
    let remainingToAssign = t.effectiveHours;

    while (remainingToAssign > 0) {
      const spaceLeft = Math.round((weeklyCap - currentWeekHours) * 100) / 100;

      if (spaceLeft <= 0) {
        flushWeek();
        continue;
      }

      // If topic fits in remaining week capacity, place it whole
      if (remainingToAssign <= spaceLeft) {
        currentWeekTopics.push({
          topicId: t.topicId,
          title: t.title,
          importance: t.importance,
          estimatedHours: t.effectiveHours,
          allocatedHours: remainingToAssign,
          isReview: t.isReview,
          type: 'topic',
          completed: false
        });
        currentWeekHours += remainingToAssign;
        remainingToAssign = 0;
      } else if (currentWeekTopics.length === 0 || spaceLeft >= 2) {
        // Split across consecutive weeks if this is a fresh week or >= 2h remains
        const chunk = Math.min(remainingToAssign, spaceLeft);
        currentWeekTopics.push({
          topicId: t.topicId,
          title: `${t.title} (Part)`,
          importance: t.importance,
          estimatedHours: t.effectiveHours,
          allocatedHours: chunk,
          isReview: t.isReview,
          type: 'topic',
          completed: false
        });
        currentWeekHours += chunk;
        remainingToAssign = Math.round((remainingToAssign - chunk) * 100) / 100;
        flushWeek();
      } else {
        // Less than 2h left in current week — move whole topic to next week
        flushWeek();
      }
    }

    // Check if we just finished the last topic of a milestone level
    const nextTopic = selectedTopics[i + 1];
    const finishedLevel = !nextTopic || nextTopic.levelNumber !== t.levelNumber;
    if (finishedLevel && milestoneAfterLevel.has(t.levelNumber) && !triggeredMilestoneLevels.has(t.levelNumber)) {
      triggeredMilestoneLevels.add(t.levelNumber);
      const proj = milestoneAfterLevel.get(t.levelNumber);
      currentWeekTopics.push({
        topicId: `milestone-lvl-${t.levelNumber}`,
        title: `Build: ${proj.title}`,
        importance: 'important',
        estimatedHours: 0,
        allocatedHours: 0,
        isReview: false,
        type: 'milestone',
        projectTitle: proj.title,
        completed: false
      });
    }
  }

  flushWeek();

  // 5. If total hours < capacity (unused weeks remain), do NOT pad; add a Revision & Interview Prep block
  if (totalTopicHours < totalCapacityHours && weeksSchedule.length < weeksCount) {
    const prepCount = (roadmap.interviewPreparation || []).length;
    const revWeekNum = weeksSchedule.length + 1;
    const revisionItems = [
      {
        topicId: 'revision-interview-prep',
        title: `Revision & Interview Preparation (${prepCount} practice questions)`,
        importance: 'important',
        estimatedHours: Math.min(weeklyCap, 6),
        allocatedHours: Math.min(weeklyCap, 6),
        isReview: false,
        type: 'revision',
        completed: false
      }
    ];

    if (embeddedProjects.length > 0) {
      const capstone = embeddedProjects[embeddedProjects.length - 1];
      revisionItems.push({
        topicId: 'milestone-capstone-suggestion',
        title: `Build: ${capstone.title}`,
        importance: 'important',
        estimatedHours: 0,
        allocatedHours: 0,
        isReview: false,
        type: 'milestone',
        projectTitle: capstone.title,
        completed: false
      });
    }

    weeksSchedule.push({
      weekNumber: revWeekNum,
      monthNumber: Math.ceil(revWeekNum / 4),
      title: `Week ${revWeekNum}: Revision & Interview Preparation`,
      totalHours: revisionItems[0].allocatedHours,
      topics: revisionItems
    });
  }

  return {
    totalCapacityHours,
    scheduledTopicsCount: selectedTopics.length,
    totalEssentialCount,
    coverage: {
      essentialCoveredPct,
      droppedTopicIds,
      warnings
    },
    weeks: weeksSchedule
  };
}

module.exports = {
  generatePersonalizedSchedule,
  topologicalSortTopics
};
