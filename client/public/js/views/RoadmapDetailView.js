/**
 * Interactive Career Roadmap Visual Route Map View
 * Renders dynamic serpentine visual route, real topic details, prerequisite chips,
 * Career Info panel, and live progress tracking.
 */
const RoadmapDetailView = {
  roadmap: null,
  activeUserPath: null,
  userCompletedTopicIds: new Set(),
  topicMap: new Map(),
  _delegatedBound: false,
  _pendingScrollRestore: null,

  bindDelegatedEvents() {
    if (this._delegatedBound) return;
    this._delegatedBound = true;

    document.addEventListener('click', (e) => {
      const prereqChip = e.target.closest('[data-prereq-topic-id]');
      if (prereqChip) {
        const prereqId = prereqChip.getAttribute('data-prereq-topic-id');
        if (prereqId) this.openTopicModal(prereqId);
      }
    });
  },

  afterRender() {
    if (!this.roadmap || !window.CareerTrail) return;
    const restore = this._pendingScrollRestore;
    this._pendingScrollRestore = null;
    CareerTrail.mount(this.roadmap, this.userCompletedTopicIds, this.topicMap, {
      initialScrollLeft: restore ? restore.trailScrollLeft : undefined
    });
    if (restore && typeof restore.windowScrollY === 'number') {
      window.scrollTo({ top: restore.windowScrollY, behavior: 'auto' });
      requestAnimationFrame(() => {
        window.scrollTo({ top: restore.windowScrollY, behavior: 'auto' });
      });
    }
  },

  destroy() {
    if (window.CareerTrail && typeof CareerTrail.destroy === 'function') {
      CareerTrail.destroy();
    }
  },

  async render(slug) {
    if (!slug) slug = 'frontend-developer';
    this.bindDelegatedEvents();

    try {
      this.roadmap = await API.request(`/roadmaps/${encodeURIComponent(slug)}`);
    } catch (err) {
      if (err && err.status === 404) {
        return `
          <div class="card" style="text-align: center; padding: 4rem;">
            <i class="fa-solid fa-triangle-exclamation" style="font-size: 3rem; color: var(--warning); margin-bottom: 1rem;"></i>
            <h2>Roadmap Not Found</h2>
            <p style="color: var(--text-muted); margin-bottom: 1.5rem;">The career roadmap you are looking for does not exist or has been moved.</p>
            <button class="btn btn-primary" onclick="app.navigate('roadmaps')">
              <i class="fa-solid fa-arrow-left"></i> Back to Roadmaps
            </button>
          </div>
        `;
      }
      throw err;
    }

    // Fetch user's learning paths strictly matching this roadmap slug
    this.activeUserPath = null;
    this.userCompletedTopicIds = new Set();
    try {
      const paths = await API.request('/learning-plan/paths');
      if (Array.isArray(paths) && paths.length) {
        this.activeUserPath =
          paths.find(p => p.roadmapSlug === slug && p.isActive) ||
          paths.find(p => p.roadmapSlug === slug) ||
          null;

        if (this.activeUserPath?.weeks) {
          this.activeUserPath.weeks.forEach(w => {
            (w.topics || []).forEach(t => {
              if (t.completed || t.isCompleted) {
                this.userCompletedTopicIds.add(t.topicId);
              }
            });
          });
        }
      }
    } catch {
      this.activeUserPath = null;
      this.userCompletedTopicIds = new Set();
    }

    // Build topicMap & aggregate hours
    this.topicMap = new Map();
    const allTopics = [];
    let totalHours = 0;
    (this.roadmap.levels || []).forEach(lvl => {
      (lvl.topics || []).forEach(top => {
        const enriched = { ...top, levelTitle: lvl.title, levelNum: lvl.level };
        this.topicMap.set(top.id, enriched);
        allTopics.push(enriched);
        totalHours += Number(top.estimatedHours) || 0;
      });
    });

    const totalTopicsCount = allTopics.length;
    const completedCount = allTopics.filter(t => this.userCompletedTopicIds.has(t.id)).length;
    const progressPercent = totalTopicsCount > 0 ? Math.round((completedCount / totalTopicsCount) * 100) : 0;
    const estWeeksAt10h = Math.max(1, Math.round(totalHours / 10));
    const safeSlug = escapeHtml(this.roadmap.slug);
    const ci = this.roadmap.careerInfo || {};

    return `
      <!-- Navigation Header -->
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;">
        <button class="btn btn-outline btn-sm" onclick="app.navigate('roadmaps')">
          <i class="fa-solid fa-arrow-left"></i> Back to Career Roadmaps
        </button>
        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
          <button class="btn btn-secondary btn-sm" data-roadmap-slug="${safeSlug}" onclick="ProjectsView.selectedRoadmap = { slug: this.dataset.roadmapSlug }; app.navigate('projects');">
            <i class="fa-solid fa-folder-open"></i> View Recommended Projects
          </button>
          <button class="btn btn-primary btn-sm" data-roadmap-slug="${safeSlug}" onclick="RoadmapsView.openPersonalizationModal(this.dataset.roadmapSlug)">
            <i class="fa-solid fa-wand-magic-sparkles"></i> Start Personalized Learning Path
          </button>
        </div>
      </div>

      <!-- Roadmap Header Banner Card -->
      <div class="card" style="margin-bottom: 1.75rem; border-color: var(--primary); background: linear-gradient(135deg, var(--primary-light), var(--bg-card));">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1rem;">
          <div style="flex: 1; min-width: 260px;">
            <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.4rem;">
              <span class="badge badge-primary">${escapeHtml(this.roadmap.category)}</span>
              <span class="badge badge-success"><i class="fa-solid fa-graduation-cap"></i> Suitable: ${(this.roadmap.branches || []).map(b => escapeHtml(b)).join(' • ')}</span>
              <span class="badge badge-secondary"><i class="fa-solid fa-clock"></i> ~${totalHours} h · ~${estWeeksAt10h} weeks at 10 h/week</span>
            </div>
            <h1 style="font-size: 1.8rem; margin-bottom: 0.35rem;">${escapeHtml(this.roadmap.title)}</h1>
            <p style="color: var(--text-muted); font-size: 0.95rem; max-width: 820px;">${escapeHtml(this.roadmap.description)}</p>
          </div>
          
          <!-- Progress Widget -->
          <div style="background: var(--bg-input); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1rem 1.25rem; min-width: 240px; text-align: center;">
            <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.4rem;">
              <span>Your Roadmap Progress</span>
              <span style="color: var(--primary);">${progressPercent}%</span>
            </div>
            <div class="progress-bar-container" style="height: 10px; margin-bottom: 0.4rem;">
              <div class="progress-bar-fill" style="width: ${progressPercent}%;"></div>
            </div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">
              ${completedCount} of ${totalTopicsCount} Skills Completed
            </div>
          </div>
        </div>

        <div style="display: flex; gap: 0.4rem; flex-wrap: wrap; align-items: center; border-top: 1px solid var(--border-color); padding-top: 0.85rem; margin-top: 0.5rem;">
          <strong style="font-size: 0.8rem; color: var(--text-subtle);">KEY SKILLS:</strong>
          ${(this.roadmap.requiredSkills || []).map(sk => `<span class="badge">${escapeHtml(sk)}</span>`).join('')}
        </div>
      </div>

      <!-- Career Info Panel -->
      ${(ci.jobRoles?.length || ci.entryRoute || ci.futureOutlook) ? `
        <div class="card" style="margin-bottom: 2rem;">
          <h3 style="font-size: 1.15rem; margin-bottom: 1rem;"><i class="fa-solid fa-briefcase" style="color: var(--primary);"></i> Career Outlook &amp; Industry Reality</h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-bottom: 1rem;">
            <div style="background: var(--bg-input); padding: 0.9rem; border-radius: var(--radius-md);">
              <strong style="font-size: 0.8rem; color: var(--text-subtle); display: block; margin-bottom: 0.4rem;">JOB ROLES</strong>
              <ul style="padding-left: 1.1rem; margin: 0; font-size: 0.88rem; color: var(--text-main);">
                ${(ci.jobRoles || []).map(r => `<li>${escapeHtml(r)}</li>`).join('')}
              </ul>
            </div>
            <div style="background: var(--bg-input); padding: 0.9rem; border-radius: var(--radius-md);">
              <strong style="font-size: 0.8rem; color: var(--text-subtle); display: block; margin-bottom: 0.4rem;">CERTIFICATIONS</strong>
              <ul style="padding-left: 1.1rem; margin: 0; font-size: 0.88rem; color: var(--text-main);">
                ${(ci.certifications || []).map(c => `<li>${escapeHtml(c)}</li>`).join('')}
              </ul>
            </div>
            <div style="background: var(--bg-input); padding: 0.9rem; border-radius: var(--radius-md);">
              <strong style="font-size: 0.8rem; color: var(--text-subtle); display: block; margin-bottom: 0.4rem;">TYPICAL EMPLOYERS</strong>
              <ul style="padding-left: 1.1rem; margin: 0; font-size: 0.88rem; color: var(--text-main);">
                ${(ci.typicalEmployers || []).map(emp => `<li>${escapeHtml(emp)}</li>`).join('')}
              </ul>
            </div>
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem;">
            ${ci.entryRoute ? `<div style="font-size: 0.88rem; color: var(--text-muted);"><strong style="color: var(--text-main);">Fresher Entry Route:</strong> ${escapeHtml(ci.entryRoute)}</div>` : ''}
            ${ci.futureOutlook ? `<div style="font-size: 0.88rem; color: var(--text-muted);"><strong style="color: var(--text-main);">Future Outlook:</strong> ${escapeHtml(ci.futureOutlook)}</div>` : ''}
          </div>
        </div>
      ` : ''}

      <!-- Main Visual Winding Route Map Container -->
      <div class="card" id="roadmap-route-container" style="position: relative; padding: 1.75rem 1.25rem; overflow: hidden; background: var(--bg-card); border-radius: var(--radius-lg);">
        <div class="roadmap-journey-header" style="margin-bottom: 1.25rem;">
          <h2 style="font-size: 1.4rem; color: var(--text-main); margin-bottom: 0.3rem;">
            <i class="fa-solid fa-route" style="color: var(--primary);"></i> Interactive Career Learning Journey
          </h2>
          <p style="font-size: 0.9rem; color: var(--text-muted);">
            Scroll, drag, or use the mini-map to travel from Start Journey to Career Ready. Click any topic note to inspect concepts, resources, and prerequisites.
          </p>
        </div>

        <!-- Horizontal Career Trail -->
        ${window.CareerTrail ? CareerTrail.renderHTML(this.roadmap, this.userCompletedTopicIds, this.topicMap) : ''}
      </div>
    `;
  },

  /**
   * Opens Topic Detail Modal using real topic data looked up by ID
   */
  openTopicModal(topicId) {
    const top = this.topicMap.get(topicId);
    if (!top) return;

    const isCompleted = this.userCompletedTopicIds.has(top.id);
    const modal = document.getElementById('modal-root');
    const body = document.getElementById('modal-body');

    const prereqChips = (top.prerequisites || []).map(pid => {
      const pTopic = this.topicMap.get(pid);
      const pLabel = pTopic ? pTopic.title : pid;
      const pDone = this.userCompletedTopicIds.has(pid);
      return `
        <button type="button" class="badge ${pDone ? 'badge-success' : 'badge-warning'} topic-modal-prereq-chip" data-prereq-topic-id="${escapeHtml(pid)}">
          <i class="fa-solid ${pDone ? 'fa-check' : 'fa-arrow-up-right-from-square'}"></i> ${escapeHtml(pLabel)}
        </button>
      `;
    }).join('');

    const resourcesHtml = (top.resources || []).map(res => `
      <div class="topic-modal-resource-row">
        <div>
          <strong class="topic-modal-resource-title">${escapeHtml(res.title)}</strong>
          <span class="badge badge-primary topic-modal-resource-type">${escapeHtml(res.type)}</span>
        </div>
        <a href="${escapeHtml(safeUrl(res.url))}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
          Open <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      </div>
    `).join('');

    body.innerHTML = `
      <div class="topic-modal-header">
        <div>
          <span class="badge ${top.importance === 'essential' ? 'badge-primary' : 'badge-success'} topic-modal-badge-top">${escapeHtml(top.importance)} Module</span>
          <h2>${escapeHtml(top.title)}</h2>
        </div>
        <button class="btn btn-outline btn-sm" onclick="app.closeModal()" aria-label="Close modal"><i class="fa-solid fa-xmark"></i></button>
      </div>

      <div class="topic-modal-body">
        <p class="topic-modal-desc">${escapeHtml(top.description)}</p>
        ${top.whyItMatters ? `
          <div class="topic-modal-why">
            <strong>Why it matters:</strong> ${escapeHtml(top.whyItMatters)}
          </div>
        ` : ''}

        <div class="topic-modal-meta-grid">
          <div class="topic-modal-meta-card">
            <span class="topic-modal-meta-label">ESTIMATED TIME</span>
            <strong class="topic-modal-meta-val topic-modal-meta-val--primary"><i class="fa-solid fa-clock"></i> ~${Number(top.estimatedHours) || 4} Hours</strong>
          </div>
          <div class="topic-modal-meta-card">
            <span class="topic-modal-meta-label">DIFFICULTY</span>
            <strong class="topic-modal-meta-val topic-modal-meta-val--success"><i class="fa-solid fa-chart-line"></i> ${escapeHtml(top.difficulty || 'beginner')}</strong>
          </div>
        </div>

        ${(top.prerequisites || []).length ? `
          <div class="topic-modal-section">
            <strong class="topic-modal-section-label">PREREQUISITES (CLICK TO INSPECT):</strong>
            <div class="topic-modal-chips">${prereqChips}</div>
          </div>
        ` : ''}

        ${(top.skills || []).length ? `
          <div class="topic-modal-section">
            <strong class="topic-modal-section-label">SKILLS GAINED:</strong>
            <div class="topic-modal-chips">${top.skills.map(sk => `<span class="badge">${escapeHtml(sk)}</span>`).join('')}</div>
          </div>
        ` : ''}

        ${(top.concepts || []).length ? `
          <h4 class="topic-modal-heading"><i class="fa-solid fa-list-check" style="color: var(--primary);"></i> Key Concepts</h4>
          <ul class="topic-modal-list">
            ${top.concepts.map(c => `<li>${escapeHtml(c)}</li>`).join('')}
          </ul>
        ` : ''}

        ${(top.practiceIdeas || []).length ? `
          <h4 class="topic-modal-heading"><i class="fa-solid fa-flask" style="color: var(--success);"></i> Practice Ideas</h4>
          <ul class="topic-modal-list">
            ${top.practiceIdeas.map(p => `<li>${escapeHtml(p)}</li>`).join('')}
          </ul>
        ` : ''}

        ${(top.resources || []).length ? `
          <h4 class="topic-modal-heading"><i class="fa-solid fa-book-open" style="color: var(--primary);"></i> Study Resources</h4>
          <div class="topic-modal-resources">
            ${resourcesHtml}
          </div>
        ` : ''}
      </div>

      <div class="topic-modal-actions">
        <button id="toggle-topic-complete-btn"
                class="btn ${isCompleted ? 'btn-secondary' : 'btn-primary'} btn-block btn-lg"
                data-topic-id="${escapeHtml(top.id)}"
                data-roadmap-slug="${escapeHtml(this.roadmap.slug)}"
                onclick="RoadmapDetailView.toggleTopicCompletion(this.dataset.topicId, this.dataset.roadmapSlug)">
          <i class="fa-solid ${isCompleted ? 'fa-xmark' : 'fa-check'}"></i> ${isCompleted ? 'Mark as Incomplete' : 'Mark as Complete'}
        </button>
      </div>
    `;

    if (window.paperTransitions && typeof paperTransitions.openComponent === 'function') {
      paperTransitions.openComponent(body);
    }
    modal.classList.add('active');
  },

  async toggleTopicCompletion(topicId, slug) {
    this._pendingScrollRestore = {
      trailScrollLeft: window.CareerTrail ? CareerTrail.getScrollLeft() : 0,
      windowScrollY: window.scrollY
    };
    app.closeModal();
    try {
      if (this.activeUserPath) {
        const res = await API.request(`/learning-plan/paths/${encodeURIComponent(this.activeUserPath._id)}/topic-toggle`, {
          method: 'PATCH',
          body: JSON.stringify({ topicId })
        });
        API.showToast(res.message);
      } else {
        const genRes = await API.request('/learning-plan/generate', {
          method: 'POST',
          body: JSON.stringify({
            roadmapSlug: slug,
            durationLabel: '3 Months',
            durationWeeks: 12,
            dailyHoursLabel: '2 hours/day',
            hoursPerWeek: 14
          })
        });
        const res = await API.request(`/learning-plan/paths/${encodeURIComponent(genRes.path._id)}/topic-toggle`, {
          method: 'PATCH',
          body: JSON.stringify({ topicId })
        });
        API.showToast(res.message);
      }
      await app.renderCurrentView();
    } catch {
      this._pendingScrollRestore = null;
      // Handled by API.request
    }
  },

  openInterviewModal() {
    const modal = document.getElementById('modal-root');
    const body = document.getElementById('modal-body');

    body.innerHTML = `
      <div class="topic-modal-header">
        <div>
          <span class="badge badge-warning topic-modal-badge-top">Career Readiness</span>
          <h2>${escapeHtml(this.roadmap.title)} Interview Preparation</h2>
        </div>
        <button class="btn btn-outline btn-sm" onclick="app.closeModal()" aria-label="Close modal"><i class="fa-solid fa-xmark"></i></button>
      </div>

      <div class="topic-modal-body">
        <h4 class="topic-modal-heading"><i class="fa-solid fa-circle-question" style="color: var(--warning);"></i> Core Interview Focus Questions</h4>
        <ul class="topic-modal-list">
          ${(this.roadmap.interviewPreparation || []).map(q => `<li>${escapeHtml(q)}</li>`).join('')}
        </ul>

        <h4 class="topic-modal-heading"><i class="fa-solid fa-book-open" style="color: var(--primary);"></i> Recommended Study Resources</h4>
        <div class="topic-modal-resources">
          ${(this.roadmap.recommendedResources || []).map(r => `
            <div class="topic-modal-resource-row">
              <div>
                <strong class="topic-modal-resource-title">${escapeHtml(r.title)}</strong>
                <span class="badge badge-primary topic-modal-resource-type">${escapeHtml(r.type)}</span>
              </div>
              <a href="${escapeHtml(safeUrl(r.url))}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Explore <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="topic-modal-actions topic-modal-actions--bordered">
        <button class="btn btn-primary btn-block btn-lg" onclick="app.closeModal(); app.navigate('resume');">
          <i class="fa-solid fa-file-invoice"></i> Build Resume with Verified Skills
        </button>
      </div>
    `;

    if (window.paperTransitions && typeof paperTransitions.openComponent === 'function') {
      paperTransitions.openComponent(body);
    }
    modal.classList.add('active');
  }
};
