# Pathfolio Project Recommendations System

## 1. Overview
The Project Recommendations system pairs every career roadmap (37 roadmaps × 5 core projects = 185 core projects) with a personalized recommendation engine, per-project checklist & progress tracking, and real profile syncing without fabricated URLs.

## 2. Data Models

### `ProjectRecommendation` (`server/src/models/ProjectRecommendation.js`)
- `slug` (unique, `<roadmapSlug>-easy-1|easy-2|med-1|med-2|hard-1`)
- `roadmapSlug`, `title`, `difficulty` (`easy | medium | hard`), `recommendedOrder` (`1..5` core, `6+` bonus)
- `description`, `whyBuildIt`, `estimatedTime`, `estimatedCost`
- `technologies[]`, `skillsLearned[]`, `tools[]`, `hardwareNeeded[]`, `teamSize`
- `relatedTopicIds[]`, `unlocksAfterTopicIds[]` (validated against the parent roadmap's topic IDs)
- `deliverables[]`, `evaluationCriteria[]`, `extensions[]`, `resources[{ title, type, url }]`
- `developmentSteps[]` (unique per project, `>= 6` steps)
- `source` (`curated | roadmap-embedded`), `version`

### `UserProjectProgress` (`server/src/models/UserProjectProgress.js`)
- Unique index on `{ userId, projectSlug }`
- `roadmapSlug`, `status` (`not_started | in_progress | completed`)
- `startedAt`, `completedAt`, `updatedAt`
- `githubUrl`, `liveUrl`, `demoUrl`, `reportUrl`, `role`, `notes` (max 1000 chars)
- `checklist`: `[{ step, done }]`

## 3. Recommendation Scoring Formula (`server/src/services/projectRecommender.js`)
Each project is scored from `0` to `100` (completed projects score `0` and are never marked `nextUp`):
- **Fit (0–40)**: Overlap between project `technologies / skillsLearned / tools` and `profile.skills` using case-insensitive normalization and common aliases (e.g., `reactjs` → `react`, `js` → `javascript`, `py` → `python`).
- **Readiness (0–40)**: Fraction of `unlocksAfterTopicIds` marked `completed` in the user's active `UserLearningPath` for that roadmap (defaults to neutral `20` when no learning path exists).
- **Progression (0–20)**: Prefers the lowest-order incomplete project (`+20`). Hard projects receive `0` and are soft-locked (`locked: true`, `lockHint: "Recommended after Project #3"`) until at least 1 medium project is completed (they remain viewable).

Exactly one incomplete project (preferring unlocked candidates) is flagged `nextUp: true`.

## 4. API Reference

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/projects?roadmapSlug=...` | Optional | Ordered list with user status merged; returns `[]` for unknown slugs |
| `GET` | `/api/projects/for-roadmap/:slug` | Optional | `{ roadmapSlug, projects, message? }` |
| `GET` | `/api/projects/recommended` | Optional | Scored recommendations with `reasons[]`, `locked`, `nextUp` |
| `GET` | `/api/projects/:id` | Optional | Single project by slug or `_id` with user progress merged |
| `GET` | `/api/projects/progress` | Required | `{ completed, inProgress, byRoadmap, items }` |
| `POST` | `/api/projects/:slug/start` | Required | Marks project `in_progress` and initializes step checklist |
| `PATCH` | `/api/projects/:slug/progress` | Required | Updates `checklist`, `notes`, and validated `http(s)` URLs |
| `POST` | `/api/projects/:slug/complete` | Required | Marks `completed` and upserts synced project into `Profile.projects` |
| `POST` | `/api/projects/:slug/reopen` | Required | Resets status to `in_progress` and removes synced `Profile.projects` entry |

## 5. How Completion Syncs to Profile
When `POST /api/projects/:slug/complete` runs:
1. It validates any provided URLs (`githubUrl`, `liveUrl`, `demoUrl`, `reportUrl`) as `http://` or `https://`.
2. It upserts a `Profile.projects` entry keyed by `projectSlug` with `source: 'pathfolio'`.
3. Student-supplied URLs are saved verbatim; omitted URLs remain `""` (never fabricated).
4. Re-completing updates the existing entry rather than creating duplicates; reopening removes only the `source: 'pathfolio'` entry for that `projectSlug`.

## 6. Adding or Updating Projects
1. Add/update hand-curated entries in `server/src/seeds/curatedCoreProjects.js` or embedded `projects[]` in roadmap batches.
2. Run `npm run validate:projects` to verify 5 core projects per roadmap, unique `developmentSteps`, valid topic IDs, and `https://` resource URLs.
3. Run `npm run seed` to idempotently upsert all roadmaps and projects into MongoDB.
