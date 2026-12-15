/**
 * Personalized Time-Based Learning Planner View
 * Displays per-week hours, coverage warnings, review-topic badges, and project milestones.
 */
const LearningPlannerView = {
  userPaths: [],
  activePath: null,

  async render() {
    try {
      this.userPaths = await API.request('/learning-plan/paths');
      if (this.userPaths.length) {
        this.activePath = this.userPaths.find(p => p.isActive) || this.userPaths[0];
      } else {
        this.activePath = null;
      }
    } catch {
      this.userPaths = [];
      this.activePath = null;
    }

    if (!this.activePath) {
      return `
        <div class="card" style="text-align: center; padding: 4rem 2rem;">
          <i class="fa-solid fa-compass-drafting" style="font-size: 3rem; color: var(--primary); margin-bottom: 1rem;"></i>
          <h2>No Personalized Learning Path Active</h2>
          <p style="color: var(--text-muted); max-width: 500px; margin: 0.5rem auto 1.5rem;">
            Explore Career Roadmaps and choose your available learning time to generate a personalized priority path!
          </p>
          <button class="btn btn-primary btn-lg" onclick="app.navigate('roadmaps')">
            <i class="fa-solid fa-map-location-dot"></i> Explore Career Roadmaps
          </button>
        </div>
      `;
    }

    const path = this.activePath;
    const progressPct = path.progress || 0;
    const weeks = path.weeks || [];
    const coverage = path.coverage || null;
    const warnings = coverage?.warnings || [];

    const monthsMap = {};
    weeks.forEach(w => {
      const mNum = w.monthNumber || 1;
      if (!monthsMap[mNum]) monthsMap[mNum] = [];
      monthsMap[mNum].push(w);
    });

    return `
      <!-- Header Banner & Path Switcher -->
      <div class="card" style="margin-bottom: 1.5rem; border-color: var(--primary);">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.5rem;">
          <div>
            <div style="display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap; margin-bottom: 0.3rem;">
              <span class="badge badge-primary"><i class="fa-solid fa-compass"></i> Active Learning Path</span>
              <span class="badge badge-success"><i class="fa-solid fa-clock"></i> ${escapeHtml(path.durationLabel)} • ${escapeHtml(path.dailyHoursLabel)}</span>
              ${coverage?.essentialCoveredPct !== undefined ? `<span class="badge">${coverage.essentialCoveredPct}% Essential Covered</span>` : ''}
            </div>
            <h2>${escapeHtml(path.roadmapTitle)}</h2>
          </div>

          <div style="display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap;">
            ${this.userPaths.length > 1 ? `
              <div class="form-group" style="margin-bottom: 0;">
                <select id="path-switcher-select" class="form-control" data-select-label="Learning Paths" onchange="LearningPlannerView.switchActivePath(this.value)">
                  ${this.userPaths.map(p => `
                    <option value="${escapeHtml(p._id)}" ${p._id.toString() === path._id.toString() ? 'selected' : ''}>
                      ${escapeHtml(p.roadmapTitle)} (${p.progress}% completed)
                    </option>
                  `).join('')}
                </select>
              </div>
            ` : ''}
            <button class="btn btn-outline btn-sm" data-roadmap-slug="${escapeHtml(path.roadmapSlug)}" onclick="app.navigate('roadmap-detail', { slug: this.dataset.roadmapSlug })">
              <i class="fa-solid fa-route"></i> View Route
            </button>
            <button class="btn btn-outline btn-sm" onclick="app.navigate('roadmaps')">
              <i class="fa-solid fa-plus"></i> New Career Path
            </button>
          </div>
        </div>

        <!-- Progress Overview -->
        <div style="background-color: var(--bg-input); padding: 1.25rem; border-radius: var(--radius-md);">
          <div style="display: flex; justify-content: space-between; font-weight: 600; font-size: 0.95rem; margin-bottom: 0.5rem;">
            <span>Overall Roadmap Completion</span>
            <span style="color: var(--primary);">${progressPct}% Progress</span>
          </div>
          <div class="progress-bar-container" style="height: 12px;">
            <div class="progress-bar-fill" style="width: ${progressPct}%;"></div>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 0.8rem; color: var(--text-muted); margin-top: 0.5rem; flex-wrap: wrap; gap: 0.5rem;">
            <span><i class="fa-solid fa-calendar"></i> Duration: ${escapeHtml(path.durationLabel)} (${path.durationWeeks} Weeks)</span>
            <span><i class="fa-solid fa-bolt"></i> Budget: ${path.hoursPerWeek} hrs/week (${path.totalCapacityHours} total study hrs)</span>
          </div>
        </div>

        ${warnings.length ? `
          <div style="margin-top: 1rem; background: rgba(245, 158, 11, 0.12); border: 1px solid var(--warning); border-radius: var(--radius-md); padding: 0.85rem 1rem; font-size: 0.88rem;">
            <strong style="color: var(--warning); display: block; margin-bottom: 0.25rem;"><i class="fa-solid fa-triangle-exclamation"></i> Schedule Coverage Notes</strong>
            <ul style="margin: 0; padding-left: 1.2rem; color: var(--text-main);">
              ${warnings.map(w => `<li>${escapeHtml(w)}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
      </div>

      <!-- Schedule Breakdown Grouped by Month -->
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        ${Object.keys(monthsMap).map(monthNum => `
          <div class="card">
            <h3 style="font-size: 1.25rem; color: #a5b4fc; margin-bottom: 1.25rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">
              <i class="fa-solid fa-calendar-check" style="color: var(--primary);"></i> MONTH ${Number(monthNum)} SCHEDULE
            </h3>

            <div style="display: flex; flex-direction: column; gap: 1.25rem;">
              ${monthsMap[monthNum].map(week => {
                const weekHrs = week.totalHours ?? (week.topics || []).reduce((s, t) => s + (t.allocatedHours ?? t.estimatedHours ?? 0), 0);
                const weekTitleClean = String(week.title || '').replace(/^Week \d+:\s*/, '');
                return `
                  <div style="background-color: var(--bg-input); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1.25rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; gap: 0.5rem; flex-wrap: wrap;">
                      <h4 style="font-size: 1.05rem; margin: 0; color: var(--text-main);">
                        Week ${Number(week.weekNumber)}: <span style="font-weight: 400; color: var(--text-muted);">${escapeHtml(weekTitleClean)}</span>
                      </h4>
                      <span class="badge"><i class="fa-regular fa-clock"></i> ${weekHrs}h / ${path.hoursPerWeek}h</span>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 0.65rem;">
                      ${(week.topics || []).map(topic => {
                        if (topic.type === 'milestone') {
                          return `
                            <div class="next-step-item" style="padding: 0.75rem 1rem; border: 1px dashed #a855f7; background: rgba(168, 85, 247, 0.08);">
                              <div class="step-info">
                                <i class="fa-solid fa-diagram-project" style="color: #c084fc; font-size: 1.1rem;"></i>
                                <div>
                                  <strong style="font-size: 0.95rem;">${escapeHtml(topic.title)}</strong>
                                  <div style="font-size: 0.75rem; color: var(--text-muted);">Project Milestone</div>
                                </div>
                              </div>
                              <button class="btn btn-outline btn-sm" data-roadmap-slug="${escapeHtml(path.roadmapSlug)}" onclick="ProjectsView.selectedRoadmap = { slug: this.dataset.roadmapSlug }; app.navigate('projects');">
                                View Project
                              </button>
                            </div>
                          `;
                        }

                        const hrs = topic.allocatedHours ?? topic.estimatedHours ?? 4;
                        return `
                          <div class="next-step-item" style="padding: 0.75rem 1rem; ${topic.completed ? 'opacity: 0.6; background-color: var(--bg-card);' : ''}">
                            <div class="step-info">
                              <input
                                type="checkbox"
                                ${topic.completed ? 'checked' : ''}
                                style="width: 20px; height: 20px; cursor: pointer; accent-color: var(--primary);"
                                data-path-id="${escapeHtml(path._id)}"
                                data-topic-id="${escapeHtml(topic.topicId)}"
                                onchange="LearningPlannerView.toggleTopic(this.dataset.pathId, this.dataset.topicId)"
                              >
                              <div>
                                <strong style="font-size: 0.95rem; ${topic.completed ? 'text-decoration: line-through;' : ''}">${escapeHtml(topic.title)}</strong>
                                <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.15rem; display: flex; flex-wrap: wrap; gap: 0.4rem; align-items: center;">
                                  <span class="badge ${topic.importance === 'essential' ? 'badge-primary' : 'badge-success'}" style="font-size: 0.65rem;">${escapeHtml(topic.importance)}</span>
                                  ${topic.isReview ? '<span class="badge badge-warning" style="font-size: 0.65rem; color: #000;">25% Review</span>' : ''}
                                  ${topic.type === 'revision' ? '<span class="badge badge-primary" style="font-size: 0.65rem;">Revision &amp; Prep</span>' : ''}
                                  <span><i class="fa-solid fa-clock"></i> ${hrs}h</span>
                                </div>
                              </div>
                            </div>
                            <div>
                              ${topic.completed ? '<span class="badge badge-success"><i class="fa-solid fa-check"></i> Finished</span>' : '<span class="badge">In Progress</span>'}
                            </div>
                          </div>
                        `;
                      }).join('')}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  async toggleTopic(pathId, topicId) {
    try {
      const res = await API.request(`/learning-plan/paths/${encodeURIComponent(pathId)}/topic-toggle`, {
        method: 'PATCH',
        body: JSON.stringify({ topicId })
      });
      this.activePath = res.path;
      app.renderCurrentView();
    } catch {
      // Handled
    }
  },

  async switchActivePath(pathId) {
    try {
      await API.request('/learning-plan/paths/set-active', {
        method: 'POST',
        body: JSON.stringify({ pathId })
      });
      app.renderCurrentView();
    } catch {
      // Handled
    }
  }
};
