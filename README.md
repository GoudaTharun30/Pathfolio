# Pathfolio — Full-Stack Career & Portfolio Platform

**Pathfolio** is a modern, scalable, full-stack career-development platform designed for students and early-career software developers. It brings together profile management, career roadmaps, actionable learning plans, project recommendations, resume and portfolio builders, and an AI career assistant into a single connected career ecosystem.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, React Router (`client/src`)
- **Backend**: Node.js, Express.js (`server/src`)
- **Database**: MongoDB with Mongoose (optional in-memory fallback when `ALLOW_MEMORY_DB=true`)
- **AI Service Abstraction**: Multi-provider support for Google Gemini API, OpenAI API, and an intelligent rule-based Mock fallback provider
- **Authentication**: JWT (JSON Web Tokens), Clerk, bcrypt password hashing, input validation, and protected routes

---

## 🚀 Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup
Create or update `.env`:
```env
PORT=5000

# MongoDB Atlas Cloud Database (Recommended):
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/pathfolio?retryWrites=true&w=majority

# Local MongoDB (Alternative for offline local development):
# MONGODB_URI=mongodb://127.0.0.1:27017/pathfolio

# Required in every environment:
JWT_SECRET=your_strong_random_jwt_secret

# Optional: allow in-memory fallback when MongoDB is unavailable (default: false)
# ALLOW_MEMORY_DB=true

# Optional: comma-separated allowed CORS origins (localhost:5173 allowed automatically in development)
# CORS_ORIGINS=http://localhost:5000

# AI Provider Options: gemini | openai | mock
AI_PROVIDER=gemini
GEMINI_API_KEY=your_gemini_key_here
OPENAI_API_KEY=your_openai_key_here
```

### 3. Verify Database Connection
```bash
npm test
```
(Or run `npm run seed` to populate initial roadmaps and project recommendations.)

### 4. Build & Start Application
```bash
npm run build
npm start
```
For local development with Vite HMR + Express API proxy:
```bash
npm run dev
```
Open **`http://localhost:5000`** (production) or **`http://localhost:5173`** (Vite dev server) in your browser.

---

## 📁 Folder Structure

```text
pathfolio/
├── client/
│   ├── public/          # Static assets & Paper/Normal theme CSS
│   ├── src/
│   │   ├── components/  # Shared UI components, modals, navbar, AI chat
│   │   ├── context/     # AuthContext & ToastContext
│   │   ├── pages/       # Route pages (Landing, Dashboard, Profile, etc.)
│   │   └── utils/       # API client, themeManager, templateRenderers, PDF export
│   ├── index.html
│   └── vite.config.js
├── server/
│   └── src/
│       ├── config/      # Database connection & memory fallback
│       ├── controllers/ # Route handlers
│       ├── middleware/  # Auth, errorHandler, rate limiting
│       ├── models/      # Mongoose schemas
│       ├── routes/      # Express API routes
│       ├── scripts/     # DB verification, planner/project tests, seeders
│       └── services/    # AI, planner, project recommendation, and resume services
├── scripts/             # E2E & visual verification scripts
└── package.json
```

---

## 📜 Available Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start Express API and Vite React dev server concurrently |
| `npm run build` | Build the React client (`client/dist`) |
| `npm start` | Start the Express production server |
| `npm test` / `npm run db:verify` | Verify MongoDB connection |
| `npm run seed` | Seed roadmaps and project recommendations |
| `npm run test:planner` | Run learning planner unit checks |
| `npm run test:projects` | Run project recommender unit checks |
| `npm run validate:projects` | Validate project seed data |
| `npm run test:e2e` | Run Playwright end-to-end tests |


---

## 🌟 Key Application Features

1. **Public Landing Page**:
   - Hero section ("Build Your Career. Build Your Path.")
   - Feature highlights, step-by-step workflow, expandable FAQ accordion, responsive navigation.
2. **Secure Authentication**:
   - Registration and Login with bcrypt password hashing and JWT sessions.
3. **Authenticated Dashboard**:
   - Career progress metrics, quick action buttons, personalized recommended next steps.
4. **Comprehensive User Profile**:
   - Basic Info, Education, Skills chips, Work Experience, Projects, Certifications, and Social Links.
5. **Career Roadmaps & Filtering**:
   - Multi-level stages for Full Stack, Backend, Data, Cloud/DevOps, Cybersecurity, and Embedded Systems.
   - Filter by current skills, target skills, or educational branch.
6. **Actionable Learning Planner**:
   - Converts active roadmaps into week-by-week todo tasks with completion tracking and interview prep.
7. **Project Recommendations Engine**:
   - Skill-matched projects. Completing projects automatically syncs them to the user's profile to power Resumes and Portfolios.
8. **Resume Builder**:
   - 5 modular templates (Classic, Modern, Developer, Minimal, Professional), profile auto-sync, AI style prompt customization, PDF export.
9. **Portfolio Builder**:
   - 5 templates, custom AI design prompt with safe structured JSON configuration, responsive device preview toggle (Desktop/Tablet/Mobile), HTML package export.
10. **Floating AI Career Assistant**:
    - Floating bottom-right chatbot providing context-aware advice based on user profile and roadmap progress.
11. **🎉 Signature 3D Paper Crunch Ball Transition**:
    - Realistic paper-crumpling animation between all pages and theme switches (see below).

---

## 🎉 Signature Paper Crunch Ball Animation

Pathfolio's most distinctive feature: a fully 3D, physically-modeled paper-crumpling transition system built with **Three.js WebGL** — no pre-rendered videos, no sprite sheets, no fake CSS tricks.

### How It Works

Every page navigation and theme switch triggers a 5-stage animation:

1. **Page Crunch** — The current page visually compresses inward via a procedural vertex-deformation mesh (52×52 subdivisions, 6 pinch anchors, 4 overlapping fold vectors).
2. **Paper Ball** — Vertices are radially projected onto an irregular sphere (`BALL_RADIUS: 0.95`) with faceted displacement, creating a tactile crumpled-paper ball at screen center.
3. **Apex** — The view/theme change fires here (guaranteed frame-safe trigger at 44% progress). The ball rotates with a soft ambient + directional light rig (`roughness: 0.94, metalness: 0.0`).
4. **Unfold** — The ball progressively flattens back via inverse deformation, expanding to fill the viewport.
5. **Settle** — A subtle CSS `paper-unfold-settle` keyframe completes the reveal; the transition overlay is removed and interaction is restored.

### Architecture

| File | Purpose |
|---|---|
| `client/src/utils/themeManager.js` | Theme state, Paper/Normal mode, and `setThemeStyle()` transitions |
| `client/src/App.jsx` | React Router routes and layout/modal/drawer composition |
| `client/public/css/paper/paper-crunch.css` | Overlay styles, `paper-unfold-settle` keyframe, reduced-motion guard |

### Features

- ✅ **All 8 app pages** use the same transition engine
- ✅ **Professional ↔ Paper World** theme switch with contextual badge
- ✅ **Localized modal physics** (`openComponent` / `closeComponent`) for roadmap, project, and profile panels
- ✅ **Browser back/forward** history triggers transitions
- ✅ **Rapid-navigation debounce** guard prevents overlapping animations
- ✅ **Reduced-motion accessibility** — skips deformation, fires callback instantly
- ✅ **CSS 3D fallback** for environments without WebGL

### Running Tests

```bash
npm run test:planner
npm run test:projects
npm run validate:projects
npm run test:e2e
```
