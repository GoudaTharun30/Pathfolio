#!/usr/bin/env node
/**
 * Career Roadmap Validator
 * Usage: node server/src/scripts/validateRoadmaps.js <files...>
 * Each file may export a single roadmap object or an array of roadmap objects (or { roadmaps: [...] }).
 */

const path = require('path');
const {
  BRANCHES,
  CATEGORIES,
  IMPORTANCE_LEVELS,
  DIFFICULTY_LEVELS,
  PROJECT_DIFFICULTIES
} = require('../seeds/constants');

const GENERIC_DEFAULT_STEPS = new Set([
  'Define project scope and requirement architecture',
  'Design data schemas, component models, or hardware pinouts',
  'Build foundation core logic and basic user interface/controller',
  'Implement authentication, data processing, or signal conversion',
  'Integrate APIs, hardware buses, or database storage layer',
  'Implement search, filtering, telemetry visualization, or alerts',
  'Conduct thorough unit testing, error handling, and debugging',
  'Deploy application to cloud/hosting platform or upload firmware',
  'Document technical architecture, write README, and showcase on GitHub'
]);

const KEBAB_CASE_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const HTTPS_URL_RE = /^https:\/\/[^\s]+$/i;

function isNonEmptyString(val, minLen = 1) {
  return typeof val === 'string' && val.trim().length >= minLen;
}

function validateRoadmap(roadmap, context, seenSlugs, seenTopicIds) {
  const errors = [];
  const prefix = `[${roadmap?.slug || context}]`;

  if (!roadmap || typeof roadmap !== 'object') {
    return [`${context}: Roadmap must be an object`];
  }

  // Slug
  if (!isNonEmptyString(roadmap.slug) || !KEBAB_CASE_RE.test(roadmap.slug)) {
    errors.push(`${prefix} Invalid or missing kebab-case slug: "${roadmap.slug}"`);
  } else if (seenSlugs.has(roadmap.slug)) {
    errors.push(`${prefix} Duplicate slug "${roadmap.slug}"`);
  } else {
    seenSlugs.add(roadmap.slug);
  }

  // Basic fields
  if (!isNonEmptyString(roadmap.title, 2)) {
    errors.push(`${prefix} Missing or empty title`);
  }
  if (!isNonEmptyString(roadmap.description, 20)) {
    errors.push(`${prefix} Description must be at least 20 characters`);
  }
  if (!CATEGORIES.includes(roadmap.category)) {
    errors.push(`${prefix} Invalid category "${roadmap.category}". Allowed: ${CATEGORIES.join(', ')}`);
  }

  if (!Array.isArray(roadmap.branches) || roadmap.branches.length === 0) {
    errors.push(`${prefix} branches must be a non-empty array`);
  } else {
    for (const b of roadmap.branches) {
      if (!BRANCHES.includes(b)) {
        errors.push(`${prefix} Invalid branch "${b}". Allowed: ${BRANCHES.join(', ')}`);
      }
    }
  }

  if (!Array.isArray(roadmap.requiredSkills) || roadmap.requiredSkills.length < 5) {
    errors.push(`${prefix} requiredSkills must have at least 5 items (got ${roadmap.requiredSkills?.length || 0})`);
  }

  if (!Array.isArray(roadmap.tags) || roadmap.tags.length < 2) {
    errors.push(`${prefix} tags must have at least 2 items (got ${roadmap.tags?.length || 0})`);
  }

  // Career Info
  const ci = roadmap.careerInfo;
  if (!ci || typeof ci !== 'object') {
    errors.push(`${prefix} Missing careerInfo object`);
  } else {
    if (!Array.isArray(ci.jobRoles) || ci.jobRoles.length < 3) {
      errors.push(`${prefix} careerInfo.jobRoles must have >= 3 items`);
    }
    if (!Array.isArray(ci.certifications) || ci.certifications.length < 3) {
      errors.push(`${prefix} careerInfo.certifications must have >= 3 items`);
    }
    if (!Array.isArray(ci.typicalEmployers) || ci.typicalEmployers.length < 3) {
      errors.push(`${prefix} careerInfo.typicalEmployers must have >= 3 items`);
    }
    if (!isNonEmptyString(ci.entryRoute, 40)) {
      errors.push(`${prefix} careerInfo.entryRoute must be >= 40 chars`);
    }
    if (!isNonEmptyString(ci.futureOutlook, 40)) {
      errors.push(`${prefix} careerInfo.futureOutlook must be >= 40 chars`);
    }
  }

  // Interview prep & recommended resources
  if (!Array.isArray(roadmap.interviewPreparation) || roadmap.interviewPreparation.length < 6) {
    errors.push(`${prefix} interviewPreparation must have >= 6 items (got ${roadmap.interviewPreparation?.length || 0})`);
  }

  if (!Array.isArray(roadmap.recommendedResources) || roadmap.recommendedResources.length < 3) {
    errors.push(`${prefix} recommendedResources must have >= 3 items (got ${roadmap.recommendedResources?.length || 0})`);
  } else {
    roadmap.recommendedResources.forEach((res, idx) => {
      if (!res || !isNonEmptyString(res.title) || !isNonEmptyString(res.type) || !HTTPS_URL_RE.test(res.url || '')) {
        errors.push(`${prefix} recommendedResources[${idx}] must have title, type, and https url`);
      }
    });
  }

  // Levels & Topics
  if (!Array.isArray(roadmap.levels) || roadmap.levels.length < 5 || roadmap.levels.length > 9) {
    errors.push(`${prefix} levels must have between 5 and 9 items (got ${roadmap.levels?.length || 0})`);
  }

  const roadmapTopicIds = new Set();
  const earlierTopicIds = new Set();
  let totalTopics = 0;
  let totalHours = 0;

  if (Array.isArray(roadmap.levels)) {
    roadmap.levels.forEach((lvl, idx) => {
      const expectedLevel = idx + 1;
      if (lvl.level !== expectedLevel) {
        errors.push(`${prefix} levels[${idx}].level must be ${expectedLevel} (got ${lvl.level})`);
      }
      if (!isNonEmptyString(lvl.title)) {
        errors.push(`${prefix} levels[${idx}] missing title`);
      }
      if (!Array.isArray(lvl.topics) || lvl.topics.length < 2) {
        errors.push(`${prefix} level ${expectedLevel} must have >= 2 topics (got ${lvl.topics?.length || 0})`);
        return;
      }

      lvl.topics.forEach((t, tIdx) => {
        totalTopics++;
        const tPrefix = `${prefix}[L${expectedLevel}:${t?.id || tIdx}]`;

        if (!isNonEmptyString(t.id)) {
          errors.push(`${tPrefix} missing topic id`);
        } else {
          if (seenTopicIds.has(t.id)) {
            errors.push(`${tPrefix} duplicate global topic id "${t.id}" (already seen in ${seenTopicIds.get(t.id)})`);
          } else {
            seenTopicIds.set(t.id, roadmap.slug || context);
          }
          roadmapTopicIds.add(t.id);
        }

        if (!isNonEmptyString(t.title)) {
          errors.push(`${tPrefix} missing topic title`);
        }
        if (!IMPORTANCE_LEVELS.includes(t.importance)) {
          errors.push(`${tPrefix} invalid importance "${t.importance}"`);
        }
        if (!DIFFICULTY_LEVELS.includes(t.difficulty)) {
          errors.push(`${tPrefix} invalid difficulty "${t.difficulty}"`);
        }
        if (typeof t.estimatedHours !== 'number' || t.estimatedHours < 2 || t.estimatedHours > 40) {
          errors.push(`${tPrefix} estimatedHours must be 2..40 (got ${t.estimatedHours})`);
        } else {
          totalHours += t.estimatedHours;
        }

        if (!isNonEmptyString(t.description, 40)) {
          errors.push(`${tPrefix} description must be >= 40 chars`);
        }
        if (!isNonEmptyString(t.whyItMatters, 25)) {
          errors.push(`${tPrefix} whyItMatters must be >= 25 chars`);
        }
        if (!Array.isArray(t.skills) || t.skills.length < 1) {
          errors.push(`${tPrefix} skills must have >= 1 item`);
        }
        if (!Array.isArray(t.concepts) || t.concepts.length < 3) {
          errors.push(`${tPrefix} concepts must have >= 3 items`);
        }
        if (!Array.isArray(t.practiceIdeas) || t.practiceIdeas.length < 1) {
          errors.push(`${tPrefix} practiceIdeas must have >= 1 item`);
        }

        if (!Array.isArray(t.resources) || t.resources.length < 1 || t.resources.length > 3) {
          errors.push(`${tPrefix} resources must have 1..3 items (got ${t.resources?.length || 0})`);
        } else {
          t.resources.forEach((res, rIdx) => {
            if (!res || !isNonEmptyString(res.title) || !isNonEmptyString(res.type) || !HTTPS_URL_RE.test(res.url || '')) {
              errors.push(`${tPrefix} resources[${rIdx}] must have title, type, and https url`);
            }
          });
        }

        if (!Array.isArray(t.prerequisites)) {
          errors.push(`${tPrefix} prerequisites must be an array`);
        } else {
          if (expectedLevel === 1 && t.prerequisites.length > 0) {
            errors.push(`${tPrefix} level-1 topics must have no prerequisites`);
          }
          t.prerequisites.forEach(pr => {
            if (!earlierTopicIds.has(pr)) {
              errors.push(`${tPrefix} prerequisite "${pr}" does not reference an earlier topic id in this roadmap`);
            }
          });
        }

        if (isNonEmptyString(t.id)) {
          earlierTopicIds.add(t.id);
        }
      });
    });
  }

  if (totalTopics < 14 || totalTopics > 26) {
    errors.push(`${prefix} total topics must be 14..26 (got ${totalTopics})`);
  }
  if (totalHours < 120 || totalHours > 360) {
    errors.push(`${prefix} total estimatedHours must be 120..360 (got ${totalHours})`);
  }

  // Embedded Projects
  if (!Array.isArray(roadmap.projects) || roadmap.projects.length !== 5) {
    errors.push(`${prefix} projects must have exactly 5 items (got ${roadmap.projects?.length || 0})`);
  } else {
    roadmap.projects.forEach((proj, pIdx) => {
      const pPrefix = `${prefix}[proj:${pIdx}]`;
      const expectedDiff = PROJECT_DIFFICULTIES[pIdx];
      if (!proj || typeof proj !== 'object') {
        errors.push(`${pPrefix} project must be an object`);
        return;
      }
      if (proj.difficulty !== expectedDiff) {
        errors.push(`${pPrefix} difficulty must be "${expectedDiff}" (got "${proj.difficulty}")`);
      }
      if (!isNonEmptyString(proj.title)) {
        errors.push(`${pPrefix} missing title`);
      }
      if (!isNonEmptyString(proj.description, 60)) {
        errors.push(`${pPrefix} description must be >= 60 chars`);
      }
      if (!isNonEmptyString(proj.whyBuildIt, 20)) {
        errors.push(`${pPrefix} whyBuildIt must be >= 20 chars`);
      }
      if (!isNonEmptyString(proj.estimatedTime)) {
        errors.push(`${pPrefix} missing estimatedTime`);
      }
      if (!Array.isArray(proj.technologies) || proj.technologies.length < 2) {
        errors.push(`${pPrefix} technologies must have >= 2 items`);
      }
      if (!Array.isArray(proj.skillsLearned) || proj.skillsLearned.length < 2) {
        errors.push(`${pPrefix} skillsLearned must have >= 2 items`);
      }
      if (!Array.isArray(proj.features) || proj.features.length < 3) {
        errors.push(`${pPrefix} features must have >= 3 items`);
      }
      if (!Array.isArray(proj.developmentSteps) || proj.developmentSteps.length < 6) {
        errors.push(`${pPrefix} developmentSteps must have >= 6 items`);
      } else {
        const genericMatches = proj.developmentSteps.filter(s => GENERIC_DEFAULT_STEPS.has(s)).length;
        if (genericMatches >= 3) {
          errors.push(`${pPrefix} developmentSteps appear to reuse generic defaultSteps (${genericMatches} matches)`);
        }
      }
      if (proj.relatedTopicIds !== undefined) {
        if (!Array.isArray(proj.relatedTopicIds)) {
          errors.push(`${pPrefix} relatedTopicIds must be an array if provided`);
        } else {
          proj.relatedTopicIds.forEach(tid => {
            if (!roadmapTopicIds.has(tid)) {
              errors.push(`${pPrefix} relatedTopicId "${tid}" does not exist in roadmap`);
            }
          });
        }
      }
    });
  }

  return errors;
}

function loadFile(filePath) {
  const abs = path.resolve(process.cwd(), filePath);
  const mod = require(abs);
  if (Array.isArray(mod)) return mod;
  if (mod && Array.isArray(mod.roadmaps)) return mod.roadmaps;
  if (mod && typeof mod === 'object' && mod.slug) return [mod];
  throw new Error(`File ${filePath} does not export a roadmap, array of roadmaps, or { roadmaps }`);
}

function main() {
  const files = process.argv.slice(2);
  if (files.length === 0) {
    console.error('Usage: node server/src/scripts/validateRoadmaps.js <files...>');
    process.exit(1);
  }

  const seenSlugs = new Set();
  const seenTopicIds = new Map();
  let totalRoadmaps = 0;
  let allErrors = [];

  for (const f of files) {
    let items;
    try {
      items = loadFile(f);
    } catch (err) {
      allErrors.push(`Failed to load ${f}: ${err.message}`);
      continue;
    }

    for (const r of items) {
      totalRoadmaps++;
      const errs = validateRoadmap(r, f, seenSlugs, seenTopicIds);
      allErrors = allErrors.concat(errs);
    }
  }

  if (allErrors.length > 0) {
    console.error(`\n❌ Validation FAILED (${allErrors.length} error(s) across ${totalRoadmaps} roadmap(s)):\n`);
    for (const err of allErrors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(`OK — ${totalRoadmaps} roadmap(s) validated, ${seenTopicIds.size} unique topic IDs, 0 errors.`);
  process.exit(0);
}

main();
