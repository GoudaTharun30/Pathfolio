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

  bindDelegatedEvents() {
    if (this._delegatedBound) return;
    this._delegatedBound = true;

    document.addEventListener('click', (e) => {
      const topicCard = e.target.closest('.route-node-card[data-topic-id]');
      if (topicCard) {
        const topicId = topicCard.getAttribute('data-topic-id');
        if (topicId) this.openTopicModal(topicId);
        return;
      }

      const prereqChip = e.target.closest('[data-prereq-topic-id]');
      if (prereqChip) {
        const prereqId = prereqChip.getAttribute('data-prereq-topic-id');
        if (prereqId) this.openTopicModal(prereqId);
      }
    });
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
      <div class="card" style="margin-bottom: 1.75rem; border-color: var(--primary); background: linear-gradient(135deg, rgba(99, 102, 241, 0.12), rgba(15, 23, 42, 0.9));">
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
      <div class="card" id="roadmap-route-container" style="position: relative; padding: 2.5rem 1.5rem; overflow: hidden; background: var(--bg-card); border-radius: var(--radius-lg);">
        <div style="text-align: center; margin-bottom: 2.5rem;">
          <h2 style="font-size: 1.4rem; color: var(--text-main); margin-bottom: 0.3rem;">
            <i class="fa-solid fa-route" style="color: var(--primary);"></i> Interactive Career Learning Journey
          </h2>
          <p style="font-size: 0.9rem; color: var(--text-muted);">
            Follow the winding learning path from Start to Career Ready. Click any topic node to inspect concepts, resources, prerequisites, and practice ideas.
          </p>
        </div>

        <!-- Serpentine Visual Route Engine -->
        <div class="route-map-wrapper" id="route-map-wrapper">
          ${this.renderVisualSerpentineRoute(allTopics)}
        </div>
      </div>

      <style>
        .route-map-wrapper { position: relative; max-width: 900px; margin: 0 auto; padding: 1rem 0; }
        .route-node-row { display: flex; align-items: center; margin-bottom: 2.25rem; position: relative; z-index: 2; }
        .route-node-row.align-left { justify-content: flex-start; padding-left: 5%; }
        .route-node-row.align-center { justify-content: center; }
        .route-node-row.align-right { justify-content: flex-end; padding-right: 5%; }
        .route-node-card {
          position: relative; background: var(--bg-input); border: 2px solid var(--border-color);
          border-radius: var(--radius-md); padding: 0.85rem 1.25rem; min-width: 240px; max-width: 340px;
          cursor: pointer; transition: all 0.25s ease; box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }
        .route-node-card:hover { transform: translateY(-4px) scale(1.02); border-color: var(--primary); box-shadow: 0 8px 24px rgba(99, 102, 241, 0.25); }
        .route-node-card.completed { border-color: #10b981; background: rgba(16, 185, 129, 0.1); }
        .route-node-card.current { border-color: #6366f1; background: rgba(99, 102, 241, 0.18); box-shadow: 0 0 20px rgba(99, 102, 241, 0.4); animation: pulseCurrent 2s infinite alternate; }
        .route-node-card.prereq-pending { border-style: dashed; opacity: 0.88; }
        @keyframes pulseCurrent {
          0% { box-shadow: 0 0 10px rgba(99, 102, 241, 0.3); }
          100% { box-shadow: 0 0 25px rgba(99, 102, 241, 0.7); }
        }
        .level-header-divider { display: flex; align-items: center; justify-content: center; margin: 2rem 0; position: relative; z-index: 2; }
        .level-header-badge {
          background: linear-gradient(135deg, var(--primary), var(--secondary)); color: #fff; font-weight: 700;
          font-size: 0.85rem; padding: 0.4rem 1.2rem; border-radius: 20px; letter-spacing: 0.05em;
          text-transform: uppercase; box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);
        }
        @media (max-width: 768px) {
          .route-node-row.align-left, .route-node-row.align-right { justify-content: center; padding: 0; }
          .route-node-card { max-width: 100%; width: 100%; }
        }
      </style>
    `;
  },

  renderVisualSerpentineRoute() {
    let firstUncompletedFound = false;
    let itemsHtml = `
      <div class="route-node-row align-center">
        <div class="route-node-card" style="background: linear-gradient(135deg, #1e293b, #0f172a); border-color: var(--primary); text-align: center; cursor: default;">
          <div style="font-size: 1.5rem; color: var(--primary); margin-bottom: 0.3rem;"><i class="fa-solid fa-flag-checkered"></i></div>
          <strong style="font-size: 1.1rem; color: #fff;">START JOURNEY</strong>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.2rem;">Engineering Fundamentals</div>
        </div>
      </div>
    `;

    (this.roadmap.levels || []).forEach((lvl) => {
      itemsHtml += `
        <div class="level-header-divider">
          <div class="level-header-badge">
            <i class="fa-solid fa-layer-group"></i> Level ${Number(lvl.level)}: ${escapeHtml(lvl.title)}
          </div>
        </div>
      `;

      (lvl.topics || []).forEach((top, idx) => {
        const isCompleted = this.userCompletedTopicIds.has(top.id);
        let isCurrent = false;
        if (!isCompleted && !firstUncompletedFound) {
          isCurrent = true;
          firstUncompletedFound = true;
        }

        const missingPrereqs = (top.prerequisites || []).filter(pid => !this.userCompletedTopicIds.has(pid));
        const hasPendingPrereqs = !isCompleted && missingPrereqs.length > 0;

        const alignClass = idx % 2 === 0 ? 'align-left' : 'align-right';
        const cardStatusClass = isCompleted ? 'completed' : isCurrent ? 'current' : 'upcoming';
        const prereqClass = hasPendingPrereqs ? 'prereq-pending' : '';

        itemsHtml += `
          <div class="route-node-row ${alignClass}">
            <div class="route-node-card ${cardStatusClass} ${prereqClass}"
                 data-topic-id="${escapeHtml(top.id)}"
                 title="Click for topic details &amp; study resources">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.4rem;">
                <span class="badge ${top.importance === 'essential' ? 'badge-primary' : 'badge-success'}" style="font-size: 0.7rem;">
                  ${escapeHtml(top.importance)}
                </span>
                <span style="font-size: 0.75rem; color: var(--text-muted);">
                  <i class="fa-solid fa-clock"></i> ~${Number(top.estimatedHours) || 4}h
                </span>
              </div>

              <div style="display: flex; align-items: center; gap: 0.6rem;">
                <div style="font-size: 1.2rem;">
                  ${isCompleted
                    ? '<i class="fa-solid fa-circle-check" style="color: #10b981;"></i>'
                    : isCurrent
                    ? '<i class="fa-solid fa-circle-dot" style="color: #6366f1;"></i>'
                    : '<i class="fa-regular fa-circle" style="color: var(--text-subtle);"></i>'}
                </div>
                <div>
                  <strong style="font-size: 0.95rem; color: var(--text-main); font-weight: 600;">${escapeHtml(top.title)}</strong>
                  ${isCurrent ? '<span class="badge badge-primary" style="font-size: 0.65rem; margin-left: 0.3rem;">YOU ARE HERE</span>' : ''}
                </div>
              </div>

              ${hasPendingPrereqs ? `
                <div style="font-size: 0.72rem; color: var(--warning); margin-top: 0.35rem;">
                  <i class="fa-solid fa-lock-open"></i> Recommended after: ${missingPrereqs.map(pid => escapeHtml(this.topicMap.get(pid)?.title || pid)).slice(0, 2).join(', ')}
                </div>
              ` : ''}

              <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.4rem; display: flex; justify-content: space-between;">
                <span>Level: ${escapeHtml(top.difficulty || 'beginner')}</span>
                <span style="color: var(--primary);">Click for Details <i class="fa-solid fa-angle-right"></i></span>
              </div>
            </div>
          </div>
        `;
      });
    });

    const safeSlug = escapeHtml(this.roadmap.slug);
    itemsHtml += `
      <div class="level-header-divider">
        <div class="level-header-badge" style="background: linear-gradient(135deg, #a855f7, #ec4899);">
          <i class="fa-solid fa-rocket"></i> PROJECT MILESTONE
        </div>
      </div>

      <div class="route-node-row align-center">
        <div class="route-node-card" style="border-color: #a855f7; background: rgba(168, 85, 247, 0.1); text-align: center;"
             data-roadmap-slug="${safeSlug}"
             onclick="ProjectsView.selectedRoadmap = { slug: this.dataset.roadmapSlug }; app.navigate('projects');">
          <div style="font-size: 1.5rem; color: #c084fc; margin-bottom: 0.3rem;"><i class="fa-solid fa-diagram-project"></i></div>
          <strong style="font-size: 1.1rem; color: #fff;">Build 5 Recommended Projects</strong>
          <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.3rem;">2 Easy Practice • 2 Medium Skill • 1 Hard Portfolio Project</p>
          <span class="badge badge-primary" style="margin-top: 0.5rem;">Open Project Recommendations <i class="fa-solid fa-arrow-right"></i></span>
        </div>
      </div>

      <div class="level-header-divider">
        <div class="level-header-badge" style="background: linear-gradient(135deg, #f59e0b, #ef4444);">
          <i class="fa-solid fa-user-tie"></i> INTERVIEW PREPARATION
        </div>
      </div>

      <div class="route-node-row align-center">
        <div class="route-node-card" style="border-color: #f59e0b; background: rgba(245, 158, 11, 0.1); text-align: center;"
             onclick="RoadmapDetailView.openInterviewModal()">
          <div style="font-size: 1.5rem; color: #fbbf24; margin-bottom: 0.3rem;"><i class="fa-solid fa-clipboard-question"></i></div>
          <strong style="font-size: 1.1rem; color: #fff;">Career Interview Preparation</strong>
          <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.3rem;">Core Technical Questions &amp; Study Resources</p>
          <span class="badge badge-warning" style="margin-top: 0.5rem; color: #000;">View Interview Questions <i class="fa-solid fa-arrow-right"></i></span>
        </div>
      </div>

      <div class="route-node-row align-center" style="margin-top: 3rem;">
        <div class="route-node-card" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(15, 23, 42, 0.95)); border: 2px solid #10b981; text-align: center; padding: 1.5rem; cursor: default;">
          <div style="font-size: 2.2rem; color: #34d399; margin-bottom: 0.4rem;"><i class="fa-solid fa-trophy"></i></div>
          <strong style="font-size: 1.3rem; color: #6ee7b7;">★ CAREER READY ★</strong>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.4rem; max-width: 260px;">
            You are fully equipped to apply for <strong>${escapeHtml(this.roadmap.title)}</strong> engineering roles!
          </p>
          <div style="margin-top: 1rem;">
            <button class="btn btn-success btn-sm" onclick="app.navigate('resume')">
              <i class="fa-solid fa-file-invoice"></i> Build Resume
            </button>
          </div>
        </div>
      </div>
    `;

    return itemsHtml;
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
        <button type="button" class="badge ${pDone ? 'badge-success' : 'badge-warning'}" style="cursor: pointer; border: none;" data-prereq-topic-id="${escapeHtml(pid)}">
          <i class="fa-solid ${pDone ? 'fa-check' : 'fa-arrow-up-right-from-square'}"></i> ${escapeHtml(pLabel)}
        </button>
      `;
    }).join('');

    const resourcesHtml = (top.resources || []).map(res => `
      <div style="display: flex; justify-content: space-between; align-items: center; background: var(--bg-input); padding: 0.55rem 0.8rem; border-radius: var(--radius-sm); gap: 0.5rem;">
        <div>
          <strong style="font-size: 0.88rem;">${escapeHtml(res.title)}</strong>
          <span class="badge badge-primary" style="margin-left: 0.4rem; font-size: 0.68rem;">${escapeHtml(res.type)}</span>
        </div>
        <a href="${escapeHtml(safeUrl(res.url))}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
          Open <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      </div>
    `).join('');

    body.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.85rem;">
        <div>
          <span class="badge ${top.importance === 'essential' ? 'badge-primary' : 'badge-success'}" style="margin-bottom: 0.3rem;">${escapeHtml(top.importance)} Module</span>
          <h2>${escapeHtml(top.title)}</h2>
        </div>
        <button class="btn btn-outline btn-sm" onclick="app.closeModal()"><i class="fa-solid fa-xmark"></i></button>
      </div>

      <div style="margin-bottom: 1.25rem;">
        <p style="font-size: 0.95rem; color: var(--text-main); margin-bottom: 0.75rem;">${escapeHtml(top.description)}</p>
        ${top.whyItMatters ? `
          <div style="background: rgba(99, 102, 241, 0.08); border-left: 3px solid var(--primary); padding: 0.65rem 0.85rem; border-radius: var(--radius-sm); font-size: 0.88rem; color: var(--text-muted); margin-bottom: 1rem;">
            <strong style="color: var(--text-main);">Why it matters:</strong> ${escapeHtml(top.whyItMatters)}
          </div>
        ` : ''}

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 0.75rem; margin-bottom: 1rem;">
          <div class="card" style="background: var(--bg-input); padding: 0.75rem;">
            <span style="font-size: 0.75rem; color: var(--text-subtle); display: block;">ESTIMATED TIME</span>
            <strong style="font-size: 0.98rem; color: var(--primary);"><i class="fa-solid fa-clock"></i> ~${Number(top.estimatedHours) || 4} Hours</strong>
          </div>
          <div class="card" style="background: var(--bg-input); padding: 0.75rem;">
            <span style="font-size: 0.75rem; color: var(--text-subtle); display: block;">DIFFICULTY</span>
            <strong style="font-size: 0.98rem; color: var(--success);"><i class="fa-solid fa-chart-line"></i> ${escapeHtml(top.difficulty || 'beginner')}</strong>
          </div>
        </div>

        ${(top.prerequisites || []).length ? `
          <div style="margin-bottom: 1rem;">
            <strong style="font-size: 0.82rem; color: var(--text-subtle); display: block; margin-bottom: 0.4rem;">PREREQUISITES (CLICK TO INSPECT):</strong>
            <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">${prereqChips}</div>
          </div>
        ` : ''}

        ${(top.skills || []).length ? `
          <div style="margin-bottom: 1rem;">
            <strong style="font-size: 0.82rem; color: var(--text-subtle); display: block; margin-bottom: 0.4rem;">SKILLS GAINED:</strong>
            <div style="display: flex; flex-wrap: wrap; gap: 0.35rem;">${top.skills.map(sk => `<span class="badge">${escapeHtml(sk)}</span>`).join('')}</div>
          </div>
        ` : ''}

        ${(top.concepts || []).length ? `
          <h4 style="color: var(--text-main); margin-bottom: 0.4rem;"><i class="fa-solid fa-list-check" style="color: var(--primary);"></i> Key Concepts</h4>
          <ul style="padding-left: 1.25rem; font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">
            ${top.concepts.map(c => `<li style="margin-bottom: 0.25rem;">${escapeHtml(c)}</li>`).join('')}
          </ul>
        ` : ''}

        ${(top.practiceIdeas || []).length ? `
          <h4 style="color: var(--text-main); margin-bottom: 0.4rem;"><i class="fa-solid fa-flask" style="color: var(--success);"></i> Practice Ideas</h4>
          <ul style="padding-left: 1.25rem; font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">
            ${top.practiceIdeas.map(p => `<li style="margin-bottom: 0.25rem;">${escapeHtml(p)}</li>`).join('')}
          </ul>
        ` : ''}

        ${(top.resources || []).length ? `
          <h4 style="color: var(--text-main); margin-bottom: 0.4rem;"><i class="fa-solid fa-book-open" style="color: var(--primary);"></i> Study Resources</h4>
          <div style="display: flex; flex-direction: column; gap: 0.4rem; margin-bottom: 1rem;">
            ${resourcesHtml}
          </div>
        ` : ''}
      </div>

      <div style="display: flex; gap: 0.75rem;">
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
      // Handled by API.request
    }
  },

  openInterviewModal() {
    const modal = document.getElementById('modal-root');
    const body = document.getElementById('modal-body');

    body.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.85rem;">
        <div>
          <span class="badge badge-warning" style="margin-bottom: 0.3rem; color: #000;">Career Readiness</span>
          <h2>${escapeHtml(this.roadmap.title)} Interview Preparation</h2>
        </div>
        <button class="btn btn-outline btn-sm" onclick="app.closeModal()"><i class="fa-solid fa-xmark"></i></button>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <h4 style="color: var(--text-main); margin-bottom: 0.75rem;"><i class="fa-solid fa-circle-question" style="color: var(--warning);"></i> Core Interview Focus Questions</h4>
        <ul style="padding-left: 1.25rem; font-size: 0.95rem; color: var(--text-main); margin-bottom: 1.5rem;">
          ${(this.roadmap.interviewPreparation || []).map(q => `<li style="margin-bottom: 0.6rem;">${escapeHtml(q)}</li>`).join('')}
        </ul>

        <h4 style="color: var(--text-main); margin-bottom: 0.75rem;"><i class="fa-solid fa-book-open" style="color: var(--primary);"></i> Recommended Study Resources</h4>
        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          ${(this.roadmap.recommendedResources || []).map(r => `
            <div style="display: flex; justify-content: space-between; align-items: center; background: var(--bg-input); padding: 0.6rem 0.85rem; border-radius: var(--radius-sm);">
              <div>
                <strong style="font-size: 0.9rem;">${escapeHtml(r.title)}</strong>
                <span class="badge badge-primary" style="margin-left: 0.4rem;">${escapeHtml(r.type)}</span>
              </div>
              <a href="${escapeHtml(safeUrl(r.url))}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Explore <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            </div>
          `).join('')}
        </div>
      </div>

      <div style="display: flex; gap: 0.75rem; border-top: 1px solid var(--border-color); padding-top: 1rem;">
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
