# Career Roadmaps Content & Tooling Guide

## Architecture Overview
- **Constants:** [constants.js](file:///t:/pathfolio/server/src/seeds/constants.js) defines `BRANCHES` (9 engineering branches) and `CATEGORIES` (16 career categories).
- **Content Batches:** `server/src/seeds/batches/batch1..batch6/` store individual roadmap modules (`module.exports = { ... }`) aggregated by `batchN.js` index files.
- **Merged Seed:** [seedData.js](file:///t:/pathfolio/server/src/seeds/seedData.js) merges all 6 batches (37 roadmaps) and preserves the 85 project recommendations.
- **Idempotent Seeding:** [roadmapSeeder.js](file:///t:/pathfolio/server/src/services/roadmapSeeder.js) and [seedAtlas.js](file:///t:/pathfolio/server/src/scripts/seedAtlas.js) perform `bulkWrite` upserts by `slug` comparing `version`, skipping unchanged documents.

## Adding or Updating a Roadmap
1. Create or edit a file in `server/src/seeds/batches/<batch>/<slug>.js` and export it in `batches/<batch>.js`.
2. Bump `version` (e.g. `2 -> 3`) when updating an existing roadmap so `npm run seed` updates MongoDB automatically.
3. **Compatibility rule:** Never delete or rename an existing `slug` or `topic.id` — saved `UserLearningPath` documents reference them.
4. **Required fields:**
   - `slug` (kebab-case), `title`, `category` ∈ `CATEGORIES`, `branches` ⊆ `BRANCHES` (non-empty), `description`, `requiredSkills` (≥ 5), `tags` (≥ 2).
   - `careerInfo`: `jobRoles` (≥ 3), `certifications` (≥ 3), `typicalEmployers` (≥ 3), `entryRoute` (≥ 40 chars), `futureOutlook` (≥ 40 chars).
   - `levels`: 5–9 levels numbered `1..n`, each with ≥ 2 topics; 14–26 topics total; 120–360 total `estimatedHours`.
   - Each topic: globally unique `id`, `importance`, `difficulty`, `estimatedHours` (2–40), `description` (≥ 40), `whyItMatters` (≥ 25), `skills` (≥ 1), `concepts` (≥ 3), `practiceIdeas` (≥ 1), 1–3 `https://` `resources`, and `prerequisites` referencing only earlier topic IDs in the same roadmap (none on Level 1).
   - `projects`: exactly 5 (`easy, easy, medium, medium, hard`) with domain-specific `developmentSteps` (≥ 6) and optional `relatedTopicIds`.
   - `interviewPreparation` (≥ 6) and `recommendedResources` (≥ 3 `https://` links).

## Validation, Link Checking & Planner Tests
- Validate schema & rules:
  ```bash
  node server/src/scripts/validateRoadmaps.js server/src/seeds/seedData.js
  ```
- Verify all resource URLs (re-run periodically to catch link rot):
  ```bash
  node server/src/scripts/checkLinks.js
  ```
- Run planner unit tests:
  ```bash
  npm run test:planner
  ```
- Seed/update MongoDB idempotently:
  ```bash
  npm run seed
  ```

## Planner Behaviour (`plannerAlgorithm.js`)
- Orders topics via topological sort over exact `prerequisites` IDs (tie-breaking by importance, level, and original order). Cycles or unknown IDs emit warnings without crashing.
- Packs topics sequentially into weeks up to `hoursPerWeek`, splitting large topics across consecutive weeks when needed.
- Marks topics overlapping `Profile.skills` as `isReview: true` with 25% hours (min 1h).
- If capacity is insufficient, prioritizes `essential` -> `important` -> `advanced` -> `optional` and populates `coverage.essentialCoveredPct`, `droppedTopicIds`, and `warnings`.
- Inserts `type: 'milestone'` project markers every 2–3 levels and a `Revision & Interview Preparation` block when total hours are below capacity.
