/**
 * API Smoke Test for Project Recommendations (runs on in-memory store, no MongoDB required).
 * Usage: node server/src/scripts/testProjectApiSmoke.js
 */

const assert = require('assert');
const express = require('express');
const authRoutes = require('../routes/authRoutes');
const profileRoutes = require('../routes/profileRoutes');
const projectRoutes = require('../routes/projectRoutes');
const errorHandler = require('../middleware/errorHandler');

async function runSmokeTest() {
  const app = express();
  app.use(express.json());
  app.use('/api/auth', authRoutes);
  app.use('/api/profile', profileRoutes);
  app.use('/api/projects', projectRoutes);
  app.use(errorHandler);

  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });

  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    // 1. Guest GET structural-engineer projects -> 200, structural titles (NOT frontend)
    const structRes = await fetch(`${baseUrl}/api/projects?roadmapSlug=structural-engineer`);
    assert.strictEqual(structRes.status, 200);
    const structProjects = await structRes.json();
    assert.strictEqual(structProjects.length, 5, 'structural-engineer must have 5 core projects');
    assert.ok(!structProjects.some(p => p.roadmapSlug === 'frontend-developer'), 'Must never fall back to frontend-developer');
    console.log('Guest GET structural-engineer titles:', structProjects.map(p => p.title));

    // 2. Guest GET unknown slug -> 200 []
    const unknownRes = await fetch(`${baseUrl}/api/projects?roadmapSlug=does-not-exist`);
    assert.strictEqual(unknownRes.status, 200);
    const unknownList = await unknownRes.json();
    assert.deepStrictEqual(unknownList, []);

    // 3. Guest POST start -> 401
    const unauthPost = await fetch(`${baseUrl}/api/projects/structural-engineer-easy-1/start`, { method: 'POST' });
    assert.strictEqual(unauthPost.status, 401);

    // 4. Register user
    const regRes = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Civil Smoke Tester',
        email: `smoke_${Date.now()}@example.com`,
        password: 'Password123!'
      })
    });
    assert.strictEqual(regRes.status, 201);
    const { token } = await regRes.json();
    assert.ok(token);

    const authHeaders = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    };

    const slug = structProjects[0].slug;

    // 5. Start project
    const startRes = await fetch(`${baseUrl}/api/projects/${slug}/start`, {
      method: 'POST',
      headers: authHeaders
    });
    assert.strictEqual(startRes.status, 200);
    const startBody = await startRes.json();
    assert.strictEqual(startBody.progress.status, 'in_progress');
    assert.ok(startBody.progress.checklist.length >= 6);

    // 6. Patch checklist
    const updatedChecklist = startBody.progress.checklist.map((item, idx) => ({
      ...item,
      done: idx === 0
    }));
    const patchRes = await fetch(`${baseUrl}/api/projects/${slug}/progress`, {
      method: 'PATCH',
      headers: authHeaders,
      body: JSON.stringify({ checklist: updatedChecklist, notes: 'Checked beam deflection.' })
    });
    assert.strictEqual(patchRes.status, 200);
    const patchBody = await patchRes.json();
    assert.strictEqual(patchBody.progress.checklist[0].done, true);

    // 7. Complete with GitHub URL -> profile has exactly 1 synced entry with that URL
    const ghUrl = 'https://github.com/civil-student/etabs-analysis';
    const comp1 = await fetch(`${baseUrl}/api/projects/${slug}/complete`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ githubUrl: ghUrl })
    });
    assert.strictEqual(comp1.status, 200);

    // Complete again -> never duplicates
    const comp2 = await fetch(`${baseUrl}/api/projects/${slug}/complete`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ githubUrl: ghUrl, role: 'Structural Analyst' })
    });
    assert.strictEqual(comp2.status, 200);

    const profRes1 = await fetch(`${baseUrl}/api/profile`, { headers: authHeaders });
    const prof1 = await profRes1.json();
    const synced1 = prof1.projects.filter(p => p.projectSlug === slug);
    assert.strictEqual(synced1.length, 1, 'Completing twice must not duplicate profile project');
    assert.strictEqual(synced1[0].githubUrl, ghUrl);
    assert.strictEqual(synced1[0].role, 'Structural Analyst');

    // 8. Reopen removes synced entry
    const reopenRes = await fetch(`${baseUrl}/api/projects/${slug}/reopen`, {
      method: 'POST',
      headers: authHeaders
    });
    assert.strictEqual(reopenRes.status, 200);

    const profRes2 = await fetch(`${baseUrl}/api/profile`, { headers: authHeaders });
    const prof2 = await profRes2.json();
    assert.strictEqual(prof2.projects.filter(p => p.projectSlug === slug).length, 0, 'Reopen must remove synced entry');

    // 9. Complete a fresh project WITHOUT GitHub URL -> githubUrl stays empty (never fabricated)
    const slug2 = structProjects[1].slug;
    const compNoUrl = await fetch(`${baseUrl}/api/projects/${slug2}/complete`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({})
    });
    assert.strictEqual(compNoUrl.status, 200);
    const compNoUrlBody = await compNoUrl.json();
    assert.strictEqual(compNoUrlBody.project.githubUrl, '');
    assert.strictEqual(compNoUrlBody.project.liveUrl, '');

    console.log('✅ All Project API smoke tests passed!');
  } finally {
    server.close();
  }
}

runSmokeTest().catch((err) => {
  console.error('❌ Smoke test failed:', err);
  process.exit(1);
});
