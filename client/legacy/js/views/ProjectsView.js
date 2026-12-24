/**
 * Project Recommendations & Progress System View
 * Consumes /api/roadmaps?view=summary, /api/projects/recommended, and /api/projects/:slug/*
 * Uses escapeHtml() on all dynamic text and data-* event delegation (no string-built onclick).
 */
const ProjectsView = {
  roadmaps: [],
  selectedBranch: 'Any',
  selectedRoadmap: null,
  projects: [],
  activeModalProject: null,
  loadError: null,
  _containerBound: false,

  async render() {
    this.loadError = null;
    try {
      if (!this.roadmaps || !this.roadmaps.length) {
        this.roadmaps = await API.request('/roadmaps?view=summary');
      }

      // Resolve target roadmap: route param / URL query -> profile.activeRoadmapId -> first roadmap
      const urlParams = new URLSearchParams(window.location.search);
      const requestedSlug = app.routeParams?.roadmap || urlParams.get('roadmap');

      let activeProfileSlug = null;
      if (!requestedSlug && app.currentUser && API.getToken()) {
        try {
          const prof = await API.request('/profile');
          activeProfileSlug = prof?.activeRoadmapId || null;
        } catch {
          // Guest or profile unavailable
        }
      }

      const targetSlug = requestedSlug || this.selectedRoadmap?.slug || activeProfileSlug || this.roadmaps[0]?.slug;
      this.selectedRoadmap = this.roadmaps.find(r => r.slug === targetSlug) || this.roadmaps[0] || null;

      if (this.selectedRoadmap) {
        await this.fetchRecommendedForRoadmap(this.selectedRoadmap.slug);
      } else {
        this.projects = [];
      }
    } catch (err) {
      this.loadError = err?.message || 'Failed to load project recommendations.';
    }

    if (this.loadError) {
      return `
        <div class="card view-error-card">
          <i class="fa-solid fa-triangle-exclamation" style="font-size: 2.5rem; color: var(--warning); margin-bottom: 0.75rem;"></i>
          <h3 style="margin-bottom: 0.5rem;">Could not load projects</h3>
          <p style="color: var(--text-muted); margin-bottom: 1.25rem;">${escapeHtml(this.loadError)}</p>
          <button type="button" class="btn btn-primary" id="projects-retry-btn">
            <i class="fa-solid fa-rotate-right"></i> Retry
          </button>
        </div>
      `;
    }

    const branches = Array.from(new Set(this.roadmaps.flatMap(r => r.branches || []))).sort();
    const filteredRoadmaps = this.selectedBranch === 'Any'
      ? this.roadmaps
      : this.roadmaps.filter(r => (r.branches || []).includes(this.selectedBranch));

    const groupedByCategory = new Map();
    for (const r of filteredRoadmaps) {
      const cat = r.category || 'Other';
      if (!groupedByCategory.has(cat)) groupedByCategory.set(cat, []);
      groupedByCategory.get(cat).push(r);
    }

    const coreProjects = this.projects.filter(p => (p.recommendedOrder || 1) <= 5);
    const completedCount = coreProjects.filter(p => p.status === 'completed').length;
    const inProgressCount = coreProjects.filter(p => p.status === 'in_progress').length;
    const totalCore = coreProjects.length || 5;
    const progressPct = Math.round((completedCount / totalCore) * 100);
    const nextUpProject = this.projects.find(p => p.nextUp) || null;

    setTimeout(() => this.bindEvents(), 0);

    return `
      <div style="margin-bottom: 1.75rem;">
        <h2>Project Recommendations</h2>
        <p style="color: var(--text-muted); font-size: 0.95rem;">Personalized engineering projects matched to your profile skills, learning progress, and career roadmap.</p>
      </div>

      <!-- Filter & Roadmap Selector Card -->
      <div class="card" style="margin-bottom: 1.5rem;">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; align-items: end;">
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label"><i class="fa-solid fa-graduation-cap" style="color: var(--primary);"></i> Filter by Branch</label>
            <select id="project-branch-filter" class="form-control">
              <option value="Any" ${this.selectedBranch === 'Any' ? 'selected' : ''}>All Branches</option>
              ${branches.map(b => `<option value="${escapeHtml(b)}" ${this.selectedBranch === b ? 'selected' : ''}>${escapeHtml(b)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label"><i class="fa-solid fa-compass" style="color: var(--primary);"></i> Select a Career Roadmap</label>
            <select id="project-roadmap-selector" class="form-control" data-select-label="Career Roadmaps">
              ${Array.from(groupedByCategory.entries()).map(([cat, list]) => `
                <optgroup label="${escapeHtml(cat)}">
                  ${list.map(r => `
                    <option value="${escapeHtml(r.slug)}" ${this.selectedRoadmap?.slug === r.slug ? 'selected' : ''}>
                      ${escapeHtml(r.title)} (${escapeHtml((r.branches || []).join(', '))})
                    </option>
                  `).join('')}
                </optgroup>
              `).join('')}
            </select>
          </div>
        </div>
      </div>

      <!-- Progress Summary Strip -->
      ${this.selectedRoadmap ? `
        <div class="card" style="margin-bottom: 1.5rem; border-color: var(--primary); background: linear-gradient(135deg, rgba(99, 102, 241, 0.08), transparent);">
          <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 0.85rem;">
            <div>
              <span class="badge badge-primary">${escapeHtml(this.selectedRoadmap.category || 'Career Path')}</span>
              <span class="badge badge-success" style="margin-left: 0.4rem;"><i class="fa-solid fa-graduation-cap"></i> ${escapeHtml((this.selectedRoadmap.branches || []).join(' • '))}</span>
              <h3 style="font-size: 1.35rem; margin-top: 0.35rem;">${escapeHtml(this.selectedRoadmap.title)}</h3>
            </div>
            <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; align-items: center;">
              <span class="badge badge-success"><i class="fa-solid fa-check"></i> ${completedCount} / ${totalCore} Completed</span>
              ${inProgressCount > 0 ? `<span class="badge badge-primary"><i class="fa-solid fa-spinner"></i> ${inProgressCount} In Progress</span>` : ''}
            </div>
          </div>
          <div class="progress-bar-container" style="height: 10px; margin-bottom: 0.65rem;">
            <div class="progress-bar-fill" style="width: ${progressPct}%;"></div>
          </div>
          <p style="font-size: 0.88rem; color: var(--text-muted); margin: 0;">${escapeHtml(this.selectedRoadmap.description || '')}</p>
        </div>
      ` : ''}

      <!-- Next Up Recommendation Card -->
      ${nextUpProject ? `
        <div class="card" style="margin-bottom: 2rem; border-left: 4px solid var(--primary);">
          <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 1rem;">
            <div style="flex: 1; min-width: 240px;">
              <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.4rem;">
                <span class="badge badge-primary"><i class="fa-solid fa-bolt"></i> Next Up For You</span>
                <span class="badge">#${Number(nextUpProject.recommendedOrder || 1)} • ${escapeHtml(nextUpProject.difficulty)}</span>
                <span class="badge"><i class="fa-regular fa-clock"></i> ${escapeHtml(nextUpProject.estimatedTime || '1-2 weeks')}</span>
                ${nextUpProject.estimatedCost ? `<span class="badge"><i class="fa-solid fa-tag"></i> ${escapeHtml(nextUpProject.estimatedCost)}</span>` : ''}
              </div>
              <h3 style="font-size: 1.25rem; margin-bottom: 0.4rem;">${escapeHtml(nextUpProject.title)}</h3>
              <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.65rem;">${escapeHtml(nextUpProject.description)}</p>
              ${(nextUpProject.reasons || []).length ? `
                <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
                  ${nextUpProject.reasons.map(rs => `<span class="badge badge-success"><i class="fa-solid fa-sparkles"></i> ${escapeHtml(rs)}</span>`).join('')}
                </div>
              ` : ''}
            </div>
            <div>
              <button type="button" class="btn btn-primary btn-sm project-open-btn" data-project-slug="${escapeHtml(nextUpProject.slug)}">
                <i class="fa-solid fa-play"></i> ${nextUpProject.status === 'in_progress' ? 'Continue Project' : 'Open Project'}
              </button>
            </div>
          </div>
        </div>
      ` : ''}

      <!-- Categorized Project Grid -->
      <div id="projects-list-container">
        ${this.renderProjectsGrid()}
      </div>
    `;
  },

  bindEvents() {
    const retryBtn = document.getElementById('projects-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => app.retryCurrentView());
    }

    const branchSelect = document.getElementById('project-branch-filter');
    if (branchSelect) {
      branchSelect.addEventListener('change', (e) => {
        this.selectedBranch = e.target.value || 'Any';
        const filtered = this.selectedBranch === 'Any'
          ? this.roadmaps
          : this.roadmaps.filter(r => (r.branches || []).includes(this.selectedBranch));
        if (filtered.length && !filtered.some(r => r.slug === this.selectedRoadmap?.slug)) {
          this.selectedRoadmap = filtered[0];
        }
        if (this.selectedRoadmap) {
          this.onRoadmapChange(this.selectedRoadmap.slug);
        }
      });
    }

    const roadmapSelect = document.getElementById('project-roadmap-selector');
    if (roadmapSelect) {
      roadmapSelect.addEventListener('change', (e) => {
        this.onRoadmapChange(e.target.value);
      });
    }

    const mainContent = document.getElementById('main-content');
    if (mainContent && !this._containerBound) {
      this._containerBound = true;
      mainContent.addEventListener('click', (e) => {
        const btn = e.target.closest('.project-open-btn');
        if (btn && btn.dataset.projectSlug) {
          this.openProjectModal(btn.dataset.projectSlug);
        }
      });
    }
  },

  async fetchRecommendedForRoadmap(slug) {
    try {
      const res = await API.request(`/projects/recommended?roadmapSlug=${encodeURIComponent(slug)}&include=bonus`);
      this.projects = Array.isArray(res?.projects) ? res.projects : [];
    } catch (e) {
      this.projects = [];
      throw e;
    }
  },

  async onRoadmapChange(slug) {
    this.selectedRoadmap = this.roadmaps.find(r => r.slug === slug) || { slug, title: slug };
    if (window.app) {
      app.routeParams = { ...(app.routeParams || {}), roadmap: slug };
    }
    const listContainer = document.getElementById('projects-list-container');
    if (listContainer) {
      listContainer.innerHTML = `
        <div class="card" style="text-align: center; padding: 2.5rem; color: var(--text-muted);">
          <i class="fa-solid fa-spinner fa-spin" style="font-size: 2rem; color: var(--primary); margin-bottom: 0.75rem;"></i>
          <p>Loading projects for <strong>${escapeHtml(this.selectedRoadmap.title || slug)}</strong>...</p>
        </div>
      `;
    }
    await this.fetchRecommendedForRoadmap(slug);
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
      mainContent.innerHTML = await this.render();
      if (window.ModernSelect && typeof window.ModernSelect.upgradeAll === 'function') {
        window.ModernSelect.upgradeAll();
      }
    }
  },

  renderProjectsGrid() {
    if (!this.projects.length) {
      return `
        <div class="card" style="text-align: center; padding: 3rem; color: var(--text-muted);">
          <i class="fa-solid fa-folder-open" style="font-size: 2.5rem; margin-bottom: 1rem; color: var(--text-subtle);"></i>
          <h3>No projects found for this roadmap</h3>
          <p>Try selecting another career roadmap above.</p>
        </div>
      `;
    }

    const core = this.projects.filter(p => (p.recommendedOrder || 1) <= 5);
    const bonus = this.projects.filter(p => (p.recommendedOrder || 1) > 5);

    const easyProjects = core.filter(p => p.difficulty === 'easy');
    const mediumProjects = core.filter(p => p.difficulty === 'medium');
    const hardProjects = core.filter(p => p.difficulty === 'hard');

    return `
      ${easyProjects.length ? `
        <div style="margin-bottom: 2.5rem;">
          <h3 class="project-section-heading project-section-heading--easy">
            <i class="fa-solid fa-seedling"></i> EASY — Practice Projects (${easyProjects.length})
            <span style="font-size: 0.8rem; font-weight: 400; color: var(--text-muted);">(Core Concept Practice)</span>
          </h3>
          <div class="features-grid">
            ${easyProjects.map(p => this.renderProjectCard(p, 'easy')).join('')}
          </div>
        </div>
      ` : ''}

      ${mediumProjects.length ? `
        <div style="margin-bottom: 2.5rem;">
          <h3 class="project-section-heading project-section-heading--medium">
            <i class="fa-solid fa-layer-group"></i> MEDIUM — Skill-Building Projects (${mediumProjects.length})
            <span style="font-size: 0.8rem; font-weight: 400; color: var(--text-muted);">(Resume-Worthy Applications)</span>
          </h3>
          <div class="features-grid">
            ${mediumProjects.map(p => this.renderProjectCard(p, 'medium')).join('')}
          </div>
        </div>
      ` : ''}

      ${hardProjects.length ? `
        <div style="margin-bottom: 2rem;">
          <h3 class="project-section-heading project-section-heading--hard">
            <i class="fa-solid fa-trophy"></i> HARD — Portfolio-Level Projects (${hardProjects.length})
            <span style="font-size: 0.8rem; font-weight: 400; color: var(--text-muted);">(Standout Technical Capability)</span>
          </h3>
          <div class="features-grid">
            ${hardProjects.map(p => this.renderProjectCard(p, 'hard')).join('')}
          </div>
        </div>
      ` : ''}

      ${bonus.length ? `
        <details style="margin-top: 1.5rem;">
          <summary style="cursor: pointer; font-weight: 600; color: var(--text-main); margin-bottom: 1rem;">
            <i class="fa-solid fa-lightbulb" style="color: var(--warning);"></i> More Project Ideas (${bonus.length})
          </summary>
          <div class="features-grid">
            ${bonus.map(p => this.renderProjectCard(p, p.difficulty || 'medium')).join('')}
          </div>
        </details>
      ` : ''}
    `;
  },

  renderProjectCard(p, difficultyType) {
    const badgeClass = difficultyType === 'easy'
      ? 'project-badge-easy'
      : difficultyType === 'medium'
      ? 'project-badge-medium'
      : 'project-badge-hard';

    const cardExtraClass = difficultyType === 'hard' ? ' project-card--hard' : '';

    const statusBadge = p.status === 'completed'
      ? `<span class="badge badge-success"><i class="fa-solid fa-check"></i> Completed</span>`
      : p.status === 'in_progress'
      ? `<span class="badge badge-primary"><i class="fa-solid fa-spinner"></i> In Progress</span>`
      : `<span class="badge">Not Started</span>`;

    const actionLabel = p.status === 'completed'
      ? 'Completed ✓'
      : p.status === 'in_progress'
      ? 'Continue'
      : 'View Project Details';

    const actionBtnClass = p.status === 'completed'
      ? 'btn btn-secondary btn-block btn-sm project-open-btn'
      : p.status === 'in_progress'
      ? 'btn btn-primary btn-block btn-sm project-open-btn'
      : 'btn btn-outline btn-block btn-sm project-open-btn';

    return `
      <div class="feature-card project-card${cardExtraClass}" data-project-slug="${escapeHtml(p.slug)}">
        <div class="project-card-meta">
          <span class="badge ${badgeClass}">#${Number(p.recommendedOrder || 1)} • ${escapeHtml(p.difficulty)}</span>
          ${statusBadge}
        </div>

        <h3 class="project-card-title">${escapeHtml(p.title)}</h3>
        <p class="project-card-desc">${escapeHtml(p.description)}</p>

        <div style="display: flex; flex-wrap: wrap; gap: 0.35rem; margin-bottom: 0.75rem;">
          <span class="badge"><i class="fa-solid fa-clock"></i> ${escapeHtml(p.estimatedTime || '1-2 weeks')}</span>
          ${p.estimatedCost ? `<span class="badge"><i class="fa-solid fa-tag"></i> ${escapeHtml(p.estimatedCost)}</span>` : ''}
          ${p.locked && p.lockHint ? `<span class="badge" style="color: var(--warning);"><i class="fa-solid fa-lock"></i> ${escapeHtml(p.lockHint)}</span>` : ''}
        </div>

        ${(p.reasons || []).length ? `
          <div style="font-size: 0.76rem; color: var(--success); margin-bottom: 0.75rem;">
            <i class="fa-solid fa-sparkles"></i> ${escapeHtml(p.reasons[0])}
          </div>
        ` : ''}

        <div class="project-card-tech">
          <strong class="project-card-tech-label">TOOLS &amp; TECHNOLOGIES:</strong>
          <div class="project-card-tech-list">
            ${(p.technologies || []).slice(0, 5).map(t => `<span class="badge">${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>

        <div class="project-card-value">
          <span>Resume: <strong style="color: var(--success);">${escapeHtml(p.resumeValue || 'High')}</strong></span>
          <span>Portfolio: <strong style="color: var(--primary);">${escapeHtml(p.portfolioValue || 'High')}</strong></span>
        </div>

        <div class="project-card-actions">
          <button type="button" class="${actionBtnClass}" data-project-slug="${escapeHtml(p.slug)}">
            <i class="fa-solid fa-circle-info"></i> ${escapeHtml(actionLabel)}
          </button>
        </div>
      </div>
    `;
  },

  async openProjectModal(slug) {
    let p = this.projects.find(item => item.slug === slug);
    try {
      const fresh = await API.request(`/projects/${encodeURIComponent(slug)}`);
      if (fresh && fresh.slug) {
        p = { ...(p || {}), ...fresh };
      }
    } catch {
      // Fall back to in-memory item if available
    }
    if (!p) return;

    this.activeModalProject = p;
    const modal = document.getElementById('modal-root');
    const body = document.getElementById('modal-body');

    const badgeClass = p.difficulty === 'easy'
      ? 'project-badge-easy'
      : p.difficulty === 'medium'
      ? 'project-badge-medium'
      : 'project-badge-hard';

    const pr = p.progress || {};
    const status = pr.status || p.status || 'not_started';
    const checklist = Array.isArray(pr.checklist) && pr.checklist.length
      ? pr.checklist
      : (p.developmentSteps || []).map(step => ({ step, done: false }));

    body.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.85rem;">
        <div>
          <span class="badge ${badgeClass}" style="margin-bottom: 0.3rem;">Order #${Number(p.recommendedOrder || 1)} • ${escapeHtml(p.difficulty)}</span>
          ${p.locked && p.lockHint ? `<span class="badge" style="margin-left: 0.4rem; color: var(--warning);"><i class="fa-solid fa-lock"></i> ${escapeHtml(p.lockHint)}</span>` : ''}
          <h2>${escapeHtml(p.title)}</h2>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="modal-close-btn"><i class="fa-solid fa-xmark"></i></button>
      </div>

      <div style="max-height: 68vh; overflow-y: auto; padding-right: 0.5rem;">
        <div style="margin-bottom: 1.25rem;">
          <h4 style="color: var(--text-main); margin-bottom: 0.4rem;">Project Overview</h4>
          <p style="font-size: 0.95rem; color: var(--text-muted); margin-bottom: 0.85rem;">${escapeHtml(p.description)}</p>
          ${p.whyBuildIt ? `
            <div style="background-color: var(--bg-input); border-left: 4px solid var(--primary); padding: 0.85rem 1rem; border-radius: 4px; margin-bottom: 1rem;">
              <strong style="font-size: 0.85rem; color: var(--primary); display: block; margin-bottom: 0.2rem;"><i class="fa-solid fa-lightbulb"></i> Why Build This Project?</strong>
              <div style="font-size: 0.9rem; color: var(--text-main);">${escapeHtml(p.whyBuildIt)}</div>
            </div>
          ` : ''}
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-bottom: 1.25rem;">
          <div class="card" style="background-color: var(--bg-input); padding: 1rem;">
            <strong style="font-size: 0.82rem; color: var(--text-subtle); display: block; margin-bottom: 0.45rem;">TECHNOLOGIES &amp; TOOLS:</strong>
            <div style="display: flex; gap: 0.35rem; flex-wrap: wrap;">
              ${Array.from(new Set([...(p.technologies || []), ...(p.tools || [])])).map(t => `<span class="badge badge-primary">${escapeHtml(t)}</span>`).join('')}
            </div>
          </div>
          <div class="card" style="background-color: var(--bg-input); padding: 1rem;">
            <strong style="font-size: 0.82rem; color: var(--text-subtle); display: block; margin-bottom: 0.45rem;">DELIVERABLES:</strong>
            <ul style="padding-left: 1.1rem; font-size: 0.85rem; color: var(--text-muted); margin: 0;">
              ${(p.deliverables || []).map(d => `<li>${escapeHtml(d)}</li>`).join('')}
            </ul>
          </div>
        </div>

        ${(p.evaluationCriteria || []).length ? `
          <div style="margin-bottom: 1.25rem;">
            <h4 style="color: var(--text-main); margin-bottom: 0.5rem;"><i class="fa-solid fa-clipboard-check" style="color: var(--success);"></i> Evaluation Criteria</h4>
            <ul style="padding-left: 1.25rem; font-size: 0.88rem; color: var(--text-muted);">
              ${p.evaluationCriteria.map(c => `<li style="margin-bottom: 0.25rem;">${escapeHtml(c)}</li>`).join('')}
            </ul>
          </div>
        ` : ''}

        <!-- Interactive Step Checklist -->
        <div style="margin-bottom: 1.25rem;">
          <h4 style="color: var(--text-main); margin-bottom: 0.65rem;"><i class="fa-solid fa-bars-staggered" style="color: var(--primary);"></i> Interactive Development Checklist</h4>
          <div id="project-modal-checklist" style="display: flex; flex-direction: column; gap: 0.5rem;">
            ${checklist.map((item, idx) => `
              <label style="display: flex; align-items: flex-start; gap: 0.65rem; background: var(--bg-input); padding: 0.6rem 0.85rem; border-radius: var(--radius-sm); font-size: 0.875rem; cursor: pointer;">
                <input type="checkbox" class="project-step-checkbox" data-step-index="${idx}" ${item.done ? 'checked' : ''} style="margin-top: 0.2rem; accent-color: var(--primary);">
                <span style="color: var(--text-main); ${item.done ? 'text-decoration: line-through; opacity: 0.7;' : ''}">${escapeHtml(item.step)}</span>
              </label>
            `).join('')}
          </div>
        </div>

        ${(p.extensions || []).length ? `
          <div style="margin-bottom: 1.25rem;">
            <h4 style="color: var(--text-main); margin-bottom: 0.45rem;"><i class="fa-solid fa-wand-magic-sparkles" style="color: var(--primary);"></i> Stretch Ideas</h4>
            <ul style="padding-left: 1.25rem; font-size: 0.88rem; color: var(--text-muted);">
              ${p.extensions.map(ex => `<li>${escapeHtml(ex)}</li>`).join('')}
            </ul>
          </div>
        ` : ''}

        ${(p.resources || []).length ? `
          <div style="margin-bottom: 1.25rem;">
            <h4 style="color: var(--text-main); margin-bottom: 0.45rem;"><i class="fa-solid fa-book-open" style="color: var(--primary);"></i> Reference Resources</h4>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
              ${p.resources.map(res => `<a href="${escapeHtml(res.url)}" target="_blank" rel="noopener noreferrer" class="badge badge-primary" style="text-decoration: none;"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${escapeHtml(res.title)}</a>`).join('')}
            </div>
          </div>
        ` : ''}

        ${(p.relatedTopicIds || []).length ? `
          <div style="margin-bottom: 1.25rem;">
            <h4 style="color: var(--text-main); margin-bottom: 0.45rem;"><i class="fa-solid fa-route" style="color: var(--primary);"></i> Related Roadmap Topics</h4>
            <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
              ${p.relatedTopicIds.map(tid => `<button type="button" class="badge project-topic-chip" data-roadmap-slug="${escapeHtml(p.roadmapSlug)}" style="cursor: pointer;">${escapeHtml(tid)}</button>`).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Submission / Progress Form -->
        ${app.currentUser ? `
          <div class="card" style="background: var(--bg-input); padding: 1rem; margin-bottom: 0.5rem;">
            <h4 style="margin-bottom: 0.75rem;">Your Project Submission &amp; Notes</h4>
            <div id="project-modal-error" style="display: none; color: var(--danger); font-size: 0.85rem; margin-bottom: 0.65rem;"></div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.75rem; margin-bottom: 0.75rem;">
              <div>
                <label class="form-label">GitHub Repository URL (optional)</label>
                <input type="url" id="proj-modal-github" class="form-control" value="${escapeHtml(pr.githubUrl || '')}" placeholder="https://github.com/username/repo">
              </div>
              <div>
                <label class="form-label">Live / Deployed URL (optional)</label>
                <input type="url" id="proj-modal-live" class="form-control" value="${escapeHtml(pr.liveUrl || '')}" placeholder="https://your-app.vercel.app">
              </div>
              <div>
                <label class="form-label">Demo Video URL (optional)</label>
                <input type="url" id="proj-modal-demo" class="form-control" value="${escapeHtml(pr.demoUrl || '')}" placeholder="https://youtu.be/...">
              </div>
              <div>
                <label class="form-label">Report / Docs URL (optional)</label>
                <input type="url" id="proj-modal-report" class="form-control" value="${escapeHtml(pr.reportUrl || '')}" placeholder="https://drive.google.com/...">
              </div>
            </div>
            <div style="margin-bottom: 0.75rem;">
              <label class="form-label">Role</label>
              <input type="text" id="proj-modal-role" class="form-control" value="${escapeHtml(pr.role || '')}" placeholder="e.g. Developer, Structural Designer">
            </div>
            <div>
              <label class="form-label">Implementation Notes</label>
              <textarea id="proj-modal-notes" class="form-control" style="min-height: 70px;" placeholder="Key design decisions, benchmarks, or test results...">${escapeHtml(pr.notes || '')}</textarea>
            </div>
          </div>
        ` : `
          <div class="card" style="background: var(--bg-input); padding: 1rem; text-align: center;">
            <p style="color: var(--text-muted); margin-bottom: 0.5rem;">Sign in to track checklist progress, save links, and sync completed projects to your profile.</p>
            <button type="button" class="btn btn-primary btn-sm" id="proj-modal-signin-btn">Sign In</button>
          </div>
        `}
      </div>

      ${app.currentUser ? `
        <div style="margin-top: 1rem; border-top: 1px solid var(--border-color); padding-top: 1rem; display: flex; flex-wrap: wrap; gap: 0.65rem; justify-content: space-between;">
          ${status === 'not_started' ? `
            <button type="button" class="btn btn-secondary" id="proj-start-btn"><i class="fa-solid fa-play"></i> Start Project</button>
          ` : `
            <button type="button" class="btn btn-secondary" id="proj-save-progress-btn"><i class="fa-solid fa-floppy-disk"></i> Save Progress</button>
          `}
          <div style="display: flex; gap: 0.65rem; flex-wrap: wrap;">
            ${status === 'completed' ? `
              <button type="button" class="btn btn-outline" id="proj-reopen-btn"><i class="fa-solid fa-rotate-left"></i> Reopen</button>
            ` : ''}
            <button type="button" class="btn btn-primary" id="proj-complete-btn">
              <i class="fa-solid fa-check-circle"></i> ${status === 'completed' ? 'Update & Sync to Profile' : 'Mark Completed & Sync to Profile'}
            </button>
          </div>
        </div>
      ` : ''}
    `;

    this.bindModalEvents(p, checklist);

    if (window.paperTransitions && typeof paperTransitions.openComponent === 'function') {
      paperTransitions.openComponent(body);
    }
    modal.classList.add('active');
  },

  bindModalEvents(p, checklist) {
    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', () => app.closeModal());

    const signInBtn = document.getElementById('proj-modal-signin-btn');
    if (signInBtn) {
      signInBtn.addEventListener('click', () => {
        app.closeModal();
        app.openSignIn();
      });
    }

    document.querySelectorAll('.project-topic-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const rSlug = chip.dataset.roadmapSlug;
        app.closeModal();
        app.navigate('roadmap-detail', { slug: rSlug });
      });
    });

    const checklistEl = document.getElementById('project-modal-checklist');
    if (checklistEl) {
      checklistEl.addEventListener('change', async (e) => {
        const cb = e.target.closest('.project-step-checkbox');
        if (!cb) return;
        const idx = Number(cb.dataset.stepIndex);
        if (Number.isInteger(idx) && checklist[idx]) {
          checklist[idx].done = cb.checked;
          const span = cb.nextElementSibling;
          if (span) {
            span.style.textDecoration = cb.checked ? 'line-through' : 'none';
            span.style.opacity = cb.checked ? '0.7' : '1';
          }
          if (app.currentUser) {
            try {
              await API.request(`/projects/${encodeURIComponent(p.slug)}/progress`, {
                method: 'PATCH',
                body: JSON.stringify({ checklist })
              });
            } catch {
              // Toast already shown by API.request
            }
          }
        }
      });
    }

    const collectPayload = () => ({
      githubUrl: document.getElementById('proj-modal-github')?.value.trim() || '',
      liveUrl: document.getElementById('proj-modal-live')?.value.trim() || '',
      demoUrl: document.getElementById('proj-modal-demo')?.value.trim() || '',
      reportUrl: document.getElementById('proj-modal-report')?.value.trim() || '',
      role: document.getElementById('proj-modal-role')?.value.trim() || '',
      notes: document.getElementById('proj-modal-notes')?.value || '',
      checklist
    });

    const showModalError = (msg) => {
      const errEl = document.getElementById('project-modal-error');
      if (errEl) {
        errEl.textContent = msg;
        errEl.style.display = 'block';
      }
    };

    const startBtn = document.getElementById('proj-start-btn');
    if (startBtn) {
      startBtn.addEventListener('click', async () => {
        try {
          await API.request(`/projects/${encodeURIComponent(p.slug)}/start`, { method: 'POST' });
          API.showToast('Project started!');
          await this.openProjectModal(p.slug);
          await this.refreshGridInPlace();
        } catch (err) {
          showModalError(err.message);
        }
      });
    }

    const saveBtn = document.getElementById('proj-save-progress-btn');
    if (saveBtn) {
      saveBtn.addEventListener('click', async () => {
        try {
          await API.request(`/projects/${encodeURIComponent(p.slug)}/progress`, {
            method: 'PATCH',
            body: JSON.stringify(collectPayload())
          });
          API.showToast('Project progress saved.');
          await this.refreshGridInPlace();
        } catch (err) {
          showModalError(err.message);
        }
      });
    }

    const completeBtn = document.getElementById('proj-complete-btn');
    if (completeBtn) {
      completeBtn.addEventListener('click', async () => {
        try {
          const res = await API.request(`/projects/${encodeURIComponent(p.slug)}/complete`, {
            method: 'POST',
            body: JSON.stringify(collectPayload())
          });
          app.closeModal();
          API.showToast(res.message);
          await this.refreshGridInPlace();
        } catch (err) {
          showModalError(err.message);
        }
      });
    }

    const reopenBtn = document.getElementById('proj-reopen-btn');
    if (reopenBtn) {
      reopenBtn.addEventListener('click', async () => {
        try {
          const res = await API.request(`/projects/${encodeURIComponent(p.slug)}/reopen`, { method: 'POST' });
          app.closeModal();
          API.showToast(res.message);
          await this.refreshGridInPlace();
        } catch (err) {
          showModalError(err.message);
        }
      });
    }
  },

  async refreshGridInPlace() {
    if (!this.selectedRoadmap) return;
    await this.fetchRecommendedForRoadmap(this.selectedRoadmap.slug);
    const mainContent = document.getElementById('main-content');
    if (mainContent && app.currentRoute === 'projects') {
      mainContent.innerHTML = await this.render();
      if (window.ModernSelect && typeof window.ModernSelect.upgradeAll === 'function') {
        window.ModernSelect.upgradeAll();
      }
    }
  }
};

window.ProjectsView = ProjectsView;
