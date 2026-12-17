/**
 * Career Roadmaps Explorer View with Dynamic Meta Filters, Recommendations,
 * Known-Skills Personalization Modal, and 8-Question Career Finder.
 */
const RoadmapsView = {
  roadmaps: [],
  allSummaries: [],
  meta: null,
  recommendedMap: new Map(),
  profileSkills: [],
  profileBranch: null,
  selectedRoadmap: null,
  debounceTimer: null,
  modalKnownSkills: [],

  async render() {
    await this.loadInitialData();

    const branchOptions = (this.meta?.branches || []).map(b => {
      const label = this.meta?.branchLabels?.[b] || b;
      const selected = this.profileBranch === b ? 'selected' : '';
      return `<option value="${escapeHtml(b)}" ${selected}>${escapeHtml(label)}</option>`;
    }).join('');

    const categoryOptions = (this.meta?.categories || []).map(c =>
      `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`
    ).join('');

    return `
      <div style="display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 1rem; margin-bottom: 1.75rem;">
        <div>
          <h2>Career Roadmaps Explorer</h2>
          <p style="color: var(--text-muted); font-size: 0.95rem;">Discover realistic engineering career paths across 9 branches, explore interactive learning routes, and build an hours-accurate personalized plan.</p>
        </div>
        <button class="btn btn-primary" onclick="RoadmapsView.openCareerFinder()">
          <i class="fa-solid fa-compass"></i> Career Finder Quiz
        </button>
      </div>

      <!-- Filter Controls Card -->
      <div class="card" style="margin-bottom: 2rem;">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
          <!-- 1. Branch Filter -->
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label"><i class="fa-solid fa-graduation-cap"></i> Engineering Branch</label>
            <select id="filter-branch" class="form-control" data-select-label="Engineering Branches" onchange="RoadmapsView.applyFilters()">
              <option value="Any">Any Branch / All</option>
              ${branchOptions}
            </select>
          </div>

          <!-- 2. Category Filter -->
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label"><i class="fa-solid fa-tags"></i> Category</label>
            <select id="filter-category" class="form-control" data-select-label="Categories" onchange="RoadmapsView.applyFilters()">
              <option value="All">All Categories</option>
              ${categoryOptions}
            </select>
          </div>

          <!-- 3. Text Search (q) -->
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label"><i class="fa-solid fa-magnifying-glass"></i> Search Roadmaps &amp; Skills</label>
            <input type="text" id="filter-q" class="form-control" placeholder="e.g. solar, React, Verilog, EV" onkeyup="RoadmapsView.handleSearchInput()">
          </div>

          <!-- 4. Sort -->
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label"><i class="fa-solid fa-arrow-up-wide-short"></i> Sort By</label>
            <select id="filter-sort" class="form-control" onchange="RoadmapsView.applyFilters()">
              <option value="">Recommended / Category</option>
              <option value="title">Title (A–Z)</option>
              <option value="hours">Total Hours (High–Low)</option>
              <option value="topics">Topic Count (High–Low)</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Roadmaps Grid -->
      <div class="features-grid" id="roadmaps-cards-grid" style="margin-bottom: 3rem;">
        ${this.renderRoadmapCards()}
      </div>
    `;
  },

  async loadInitialData() {
    if (!this.meta) {
      this.meta = await API.request('/roadmaps/meta');
    }

    // Try loading personalized recommendations & profile branch if authenticated
    this.recommendedMap = new Map();
    this.profileBranch = null;
    this.profileSkills = [];

    const token = localStorage.getItem('pathfolio_token') || localStorage.getItem('token');
    if (token) {
      try {
        const recRes = await API.request('/roadmaps/recommended');
        if (recRes?.profileBranch) this.profileBranch = recRes.profileBranch;
        (recRes?.recommendations || []).forEach(r => {
          this.recommendedMap.set(r.slug, r.reasons || []);
        });
      } catch {
        // Optional when unauthenticated
      }
      try {
        const prof = await API.request('/profile');
        if (Array.isArray(prof?.skills)) {
          this.profileSkills = prof.skills;
        }
      } catch {
        // Optional
      }
    }

    const initialBranchQuery = this.profileBranch ? `&branch=${encodeURIComponent(this.profileBranch)}` : '';
    this.roadmaps = await API.request('/roadmaps' + `?view=summary${initialBranchQuery}`);
    if (this.roadmaps.length) {
      if (!this.selectedRoadmap || !this.roadmaps.some(r => r.slug === this.selectedRoadmap.slug)) {
        this.selectedRoadmap = this.roadmaps[0];
      }
    } else {
      this.selectedRoadmap = null;
    }

    // Cache full summary list for Career Finder
    if (this.profileBranch) {
      try {
        this.allSummaries = await API.request('/roadmaps?view=summary');
      } catch {
        this.allSummaries = [...this.roadmaps];
      }
    } else {
      this.allSummaries = [...this.roadmaps];
    }
  },

  async fetchRoadmaps(query = '?view=summary') {
    try {
      this.roadmaps = await API.request('/roadmaps' + query);
      if (this.roadmaps.length) {
        if (!this.selectedRoadmap || !this.roadmaps.some(r => r.slug === this.selectedRoadmap.slug)) {
          this.selectedRoadmap = this.roadmaps[0];
        }
      } else {
        this.selectedRoadmap = null;
      }
    } catch {
      this.roadmaps = [];
      this.selectedRoadmap = null;
    }
  },

  renderRoadmapCards() {
    if (!this.roadmaps.length) {
      return `
        <div style="grid-column: 1 / -1; background-color: var(--bg-card); border: 1px dashed var(--border-color); border-radius: var(--radius-lg); padding: 3rem; text-align: center;">
          <i class="fa-solid fa-compass-drafting" style="font-size: 2.5rem; color: var(--text-subtle); margin-bottom: 1rem;"></i>
          <h3 style="margin-bottom: 0.5rem;">No career paths found</h3>
          <p style="color: var(--text-muted); font-size: 0.95rem;">Try changing your branch filter, category, or search query.</p>
        </div>
      `;
    }

    return this.roadmaps.map(r => {
      const branchesList = (r.branches || []).map(b => escapeHtml(b)).join(' • ');
      const topicCount = r.topicCount ?? (r.levels || []).reduce((count, lvl) => count + (lvl.topics || []).length, 0);
      const levelCount = r.levelCount ?? (r.levels?.length || 0);
      const estimatedHours = r.totalHours ?? (r.levels || []).flatMap(l => l.topics || []).reduce((s, t) => s + (t.estimatedHours || 0), 0);
      const recReasons = this.recommendedMap.get(r.slug);
      const safeSlug = escapeHtml(r.slug);

      return `
        <div class="feature-card" style="display: flex; flex-direction: column; position: relative;">
          ${recReasons ? `
            <div style="margin-bottom: 0.6rem;">
              <span class="badge badge-success" title="${escapeHtml(recReasons.join(' • '))}">
                <i class="fa-solid fa-star"></i> Recommended for you
              </span>
            </div>
          ` : ''}
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem; gap: 0.5rem;">
            <span class="badge badge-primary">${escapeHtml(r.category)}</span>
            <span style="font-size: 0.8rem; color: var(--text-muted);"><i class="fa-solid fa-list-check"></i> ${topicCount} topics</span>
          </div>
          <h3 style="font-size: 1.2rem; margin-bottom: 0.4rem;">${escapeHtml(r.title)}</h3>
          
          <div style="font-size: 0.8rem; color: #a5b4fc; font-weight: 500; margin-bottom: 0.75rem;">
            <i class="fa-solid fa-graduation-cap"></i> Suitable: ${branchesList}
          </div>

          <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 1rem; flex: 1; height: 55px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical;">${escapeHtml(r.description)}</p>
          
          <div style="display: flex; flex-wrap: wrap; gap: 0.35rem; margin-bottom: 0.9rem;">
            ${(r.requiredSkills || []).slice(0, 4).map(sk => `<span class="badge">${escapeHtml(sk)}</span>`).join('')}
            ${(r.tags || []).slice(0, 2).map(tg => `<span class="badge" style="opacity: 0.8;">#${escapeHtml(tg)}</span>`).join('')}
          </div>
          <div style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 1rem;">
            <i class="fa-solid fa-signal"></i> ${levelCount} stages &nbsp; <i class="fa-regular fa-clock"></i> ~${estimatedHours} hours
          </div>

          <div style="display: grid; grid-template-columns: 1fr auto; gap: 0.5rem;">
            <button class="btn btn-primary btn-sm" data-roadmap-slug="${safeSlug}" onclick="app.navigate('roadmap-detail', { slug: this.dataset.roadmapSlug })">
              <i class="fa-solid fa-route"></i> View Details
            </button>
            <button class="btn btn-outline btn-sm" title="Personalized Learning Plan" data-roadmap-slug="${safeSlug}" onclick="RoadmapsView.openPersonalizationModal(this.dataset.roadmapSlug)">
              <i class="fa-solid fa-wand-magic-sparkles"></i>
            </button>
          </div>
        </div>
      `;
    }).join('');
  },

  handleSearchInput() {
    clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.applyFilters();
    }, 280);
  },

  async applyFilters() {
    const branch = document.getElementById('filter-branch')?.value || 'Any';
    const category = document.getElementById('filter-category')?.value || 'All';
    const q = document.getElementById('filter-q')?.value || '';
    const sort = document.getElementById('filter-sort')?.value || '';

    const params = new URLSearchParams({ view: 'summary' });
    if (branch && branch !== 'Any') params.set('branch', branch);
    if (category && category !== 'All') params.set('category', category);
    if (q.trim()) params.set('q', q.trim());
    if (sort) params.set('sort', sort);

    await this.fetchRoadmaps('?' + params.toString());
    const grid = document.getElementById('roadmaps-cards-grid');
    if (grid) grid.innerHTML = this.renderRoadmapCards();
  },

  /**
   * Opens Personalization Modal with duration, daily hours, and editable Known Skills chips
   */
  openPersonalizationModal(slug) {
    const r = this.roadmaps.find(item => item.slug === slug) ||
              this.allSummaries.find(item => item.slug === slug) ||
              this.selectedRoadmap;
    if (!r) return;

    this.modalKnownSkills = [...(this.profileSkills || [])];
    const modal = document.getElementById('modal-root');
    const body = document.getElementById('modal-body');

    body.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.9rem;">
        <div>
          <span class="badge badge-primary" style="margin-bottom: 0.3rem;">Personalized Learning</span>
          <h3>${escapeHtml(r.title)}</h3>
        </div>
        <button class="btn btn-outline btn-sm" onclick="app.closeModal()"><i class="fa-solid fa-xmark"></i></button>
      </div>

      <p style="font-size: 0.92rem; color: var(--text-muted); margin-bottom: 1.25rem;">
        Pathfolio schedules topics in topological prerequisite order within your exact weekly hours budget, and trims topics you already know to 25% review time.
      </p>

      <form id="personalize-form" data-roadmap-slug="${escapeHtml(r.slug)}">
        <!-- 1. Learning Duration -->
        <div class="form-group">
          <label class="form-label"><i class="fa-solid fa-calendar-days"></i> How much time do you have to learn?</label>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 0.6rem; margin-top: 0.5rem;">
            <label class="time-option-label"><input type="radio" name="time-duration" value="2-weeks" data-weeks="2" data-label="2 Weeks (Crash Path)"><span>2 Weeks</span></label>
            <label class="time-option-label"><input type="radio" name="time-duration" value="1-month" data-weeks="4" data-label="1 Month"><span>1 Month</span></label>
            <label class="time-option-label"><input type="radio" name="time-duration" value="2-months" data-weeks="8" data-label="2 Months"><span>2 Months</span></label>
            <label class="time-option-label"><input type="radio" name="time-duration" value="3-months" data-weeks="12" data-label="3 Months" checked><span>3 Months</span></label>
            <label class="time-option-label"><input type="radio" name="time-duration" value="6-months" data-weeks="24" data-label="6 Months"><span>6 Months</span></label>
            <label class="time-option-label"><input type="radio" name="time-duration" value="1-year" data-weeks="52" data-label="1 Year"><span>1 Year</span></label>
          </div>
        </div>

        <!-- 2. Daily Study Hours -->
        <div class="form-group" style="margin-top: 1.25rem;">
          <label class="form-label"><i class="fa-solid fa-clock"></i> How much time can you study per day?</label>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 0.6rem; margin-top: 0.5rem;">
            <label class="time-option-label"><input type="radio" name="daily-hours" value="0.5" data-hpw="3.5" data-label="30 min/day"><span>30 min/day</span></label>
            <label class="time-option-label"><input type="radio" name="daily-hours" value="1" data-hpw="7" data-label="1 hour/day"><span>1 hour/day</span></label>
            <label class="time-option-label"><input type="radio" name="daily-hours" value="2" data-hpw="14" data-label="2 hours/day" checked><span>2 hours/day</span></label>
            <label class="time-option-label"><input type="radio" name="daily-hours" value="3" data-hpw="21" data-label="3+ hours/day"><span>3+ hours/day</span></label>
          </div>
        </div>

        <!-- 3. Known Skills Chips -->
        <div class="form-group" style="margin-top: 1.25rem;">
          <label class="form-label"><i class="fa-solid fa-check-double"></i> Skills You Already Know (marked as 25% review)</label>
          <div style="display: flex; gap: 0.5rem; margin-top: 0.4rem;">
            <input type="text" id="known-skill-input" class="form-control" placeholder="Add skill (e.g. HTML5, Python, SQL)">
            <button type="button" class="btn btn-outline btn-sm" onclick="RoadmapsView.addKnownSkillChip()">Add</button>
          </div>
          <div id="known-skills-chips" style="display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.6rem;">
            ${this.renderKnownSkillChips()}
          </div>
        </div>

        <style>
          .time-option-label {
            display: flex; align-items: center; justify-content: center;
            padding: 0.7rem 0.5rem; background-color: var(--bg-input);
            border: 1px solid var(--border-color); border-radius: var(--radius-md);
            cursor: pointer; font-size: 0.88rem; font-weight: 500; transition: var(--transition);
          }
          .time-option-label input { margin-right: 0.4rem; accent-color: var(--primary); }
          .time-option-label:hover { border-color: var(--primary); }
        </style>

        <button type="submit" class="btn btn-primary btn-block btn-lg" style="margin-top: 1.5rem;" id="gen-path-btn">
          <i class="fa-solid fa-wand-magic-sparkles"></i> Create My Learning Path
        </button>
      </form>
    `;

    const form = document.getElementById('personalize-form');
    if (form) {
      form.addEventListener('submit', (ev) => this.handlePersonalizationSubmit(ev, form.dataset.roadmapSlug));
    }

    const chipInput = document.getElementById('known-skill-input');
    if (chipInput) {
      chipInput.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          this.addKnownSkillChip();
        }
      });
    }

    if (window.paperTransitions && typeof paperTransitions.openComponent === 'function') {
      paperTransitions.openComponent(body);
    }
    modal.classList.add('active');
  },

  renderKnownSkillChips() {
    if (!this.modalKnownSkills.length) {
      return '<span style="font-size: 0.8rem; color: var(--text-muted);">No prefilled skills. Add any you already know to shorten their schedule time.</span>';
    }
    return this.modalKnownSkills.map((sk, i) => `
      <span class="badge badge-primary" style="display: inline-flex; align-items: center; gap: 0.35rem;">
        ${escapeHtml(sk)}
        <button type="button" style="background: none; border: none; color: inherit; cursor: pointer; padding: 0; font-size: 0.85rem;" onclick="RoadmapsView.removeKnownSkillChip(${i})" aria-label="Remove">&times;</button>
      </span>
    `).join('');
  },

  addKnownSkillChip() {
    const inp = document.getElementById('known-skill-input');
    if (!inp) return;
    const val = inp.value.trim();
    if (val && !this.modalKnownSkills.some(s => s.toLowerCase() === val.toLowerCase())) {
      this.modalKnownSkills.push(val);
      const wrap = document.getElementById('known-skills-chips');
      if (wrap) wrap.innerHTML = this.renderKnownSkillChips();
    }
    inp.value = '';
  },

  removeKnownSkillChip(index) {
    this.modalKnownSkills.splice(index, 1);
    const wrap = document.getElementById('known-skills-chips');
    if (wrap) wrap.innerHTML = this.renderKnownSkillChips();
  },

  async handlePersonalizationSubmit(e, roadmapSlug) {
    e.preventDefault();
    const btn = document.getElementById('gen-path-btn');
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Calculating Priority Schedule...';

    const selectedDurationRadio = document.querySelector('input[name="time-duration"]:checked');
    const selectedHoursRadio = document.querySelector('input[name="daily-hours"]:checked');

    const durationWeeks = Number(selectedDurationRadio.getAttribute('data-weeks')) || 12;
    const durationLabel = selectedDurationRadio.getAttribute('data-label') || '3 Months';
    const hoursPerWeek = Number(selectedHoursRadio.getAttribute('data-hpw')) || 14;
    const dailyHoursLabel = selectedHoursRadio.getAttribute('data-label') || '2 hours/day';

    try {
      const res = await API.request('/learning-plan/generate', {
        method: 'POST',
        body: JSON.stringify({
          roadmapSlug,
          durationLabel,
          durationWeeks,
          dailyHoursLabel,
          hoursPerWeek,
          knownSkills: this.modalKnownSkills
        })
      });

      await API.request('/profile', {
        method: 'PUT',
        body: JSON.stringify({ activeRoadmapId: roadmapSlug })
      });

      app.closeModal();
      API.showToast(res.message);
      app.navigate('learning');
    } catch {
      btn.disabled = false;
      btn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Create My Learning Path';
    }
  },

  /**
   * 8-Question Career Finder Modal -> Rule-based scoring against roadmap tags & branches
   */
  openCareerFinder() {
    const modal = document.getElementById('modal-root');
    const body = document.getElementById('modal-body');

    const branchOptions = (this.meta?.branches || ['CSE', 'IT', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Chemical', 'Biomedical', 'Aerospace'])
      .map(b => `<option value="${escapeHtml(b)}" ${this.profileBranch === b ? 'selected' : ''}>${escapeHtml(b)}</option>`).join('');

    body.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.85rem;">
        <div>
          <span class="badge badge-primary" style="margin-bottom: 0.3rem;">Interactive Counsellor</span>
          <h3>Engineering Career Finder</h3>
        </div>
        <button class="btn btn-outline btn-sm" onclick="app.closeModal()"><i class="fa-solid fa-xmark"></i></button>
      </div>

      <form id="career-finder-form">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.9rem;">
          <div class="form-group">
            <label class="form-label">1. Your Engineering Branch</label>
            <select id="cf-branch" class="form-control">${branchOptions}</select>
          </div>
          <div class="form-group">
            <label class="form-label">2. Primary Domain Preference</label>
            <select id="cf-domain" class="form-control">
              <option value="software">Pure Software / Apps / Cloud</option>
              <option value="hardware">Hardware, Circuits, Machines or Physical Systems</option>
              <option value="hybrid">Hybrid (Embedded, Robotics, EV, IoT)</option>
              <option value="career-prep">Placements / GATE / Higher Studies Prep</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">3. Work Environment</label>
            <select id="cf-env" class="form-control">
              <option value="desk">Desk / Lab / Simulation</option>
              <option value="field-work">Site / Factory / Field &amp; Plant Operations</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">4. Math, Physics &amp; Theory Comfort</label>
            <select id="cf-math" class="form-control">
              <option value="high">High — love equations, modeling &amp; algorithms</option>
              <option value="medium">Moderate — prefer applied engineering tools</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">5. Creative UI vs Deep Systems</label>
            <select id="cf-style" class="form-control">
              <option value="systems">Systems, Architecture &amp; Reliability</option>
              <option value="creative">Visual UI, CAD Design &amp; Product Craft</option>
              <option value="data">Data, Analytics &amp; Experimentation</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">6. Interest in Management &amp; Planning</label>
            <select id="cf-mgmt" class="form-control">
              <option value="no">Prefer hands-on technical building</option>
              <option value="yes">Enjoy schedules, quality systems &amp; leadership</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">7. Safety-Critical / Regulated Industries?</label>
            <select id="cf-safety" class="form-control">
              <option value="neutral">No strong preference</option>
              <option value="yes">Yes (Aerospace, Medical, Power, Automotive, Security)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">8. Target Goal</label>
            <select id="cf-goal" class="form-control">
              <option value="industry">Direct Industry Job / Startup</option>
              <option value="research">R&amp;D, MS/M.Tech or PSU Exams</option>
            </select>
          </div>
        </div>

        <button type="submit" class="btn btn-primary btn-block" style="margin-top: 1.25rem;">
          <i class="fa-solid fa-wand-magic-sparkles"></i> Find My Top 3 Career Roadmaps
        </button>
      </form>

      <div id="career-finder-results" style="margin-top: 1.5rem;"></div>
    `;

    document.getElementById('career-finder-form').addEventListener('submit', (ev) => {
      ev.preventDefault();
      this.runCareerFinderScoring();
    });

    if (window.paperTransitions && typeof paperTransitions.openComponent === 'function') {
      paperTransitions.openComponent(body);
    }
    modal.classList.add('active');
  },

  async runCareerFinderScoring() {
    const branch = document.getElementById('cf-branch').value;
    const domain = document.getElementById('cf-domain').value;
    const env = document.getElementById('cf-env').value;
    const math = document.getElementById('cf-math').value;
    const style = document.getElementById('cf-style').value;
    const mgmt = document.getElementById('cf-mgmt').value;
    const safety = document.getElementById('cf-safety').value;
    const goal = document.getElementById('cf-goal').value;

    const pool = this.allSummaries.length ? this.allSummaries : this.roadmaps;
    const scored = pool.map(r => {
      let score = 0;
      const reasons = [];
      const tags = new Set((r.tags || []).map(t => t.toLowerCase()));
      const branches = r.branches || [];

      if (branches.includes(branch)) {
        score += 30;
        reasons.push(`Open to ${branch}`);
      }
      if (domain === 'career-prep' && tags.has('career-prep')) {
        score += 40;
        reasons.push('Focused on placements/exams');
      } else if (domain === 'software' && tags.has('software') && !tags.has('hardware')) {
        score += 25;
        reasons.push('Pure software track');
      } else if (domain === 'hardware' && tags.has('hardware')) {
        score += 25;
        reasons.push('Hardware / core engineering');
      } else if (domain === 'hybrid' && (tags.has('embedded') || tags.has('robotics') || tags.has('automotive') || tags.has('iot'))) {
        score += 30;
        reasons.push('Hardware + software integration');
      }

      if (env === 'field-work' && tags.has('field-work')) {
        score += 20;
        reasons.push('Includes field/plant operations');
      }
      if (math === 'high' && tags.has('math-heavy')) {
        score += 18;
        reasons.push('Strong math/modeling focus');
      }
      if (style === 'creative' && (tags.has('creative') || tags.has('design') || tags.has('ui') || tags.has('cad'))) {
        score += 18;
        reasons.push('Matches design/creative interest');
      } else if (style === 'data' && (tags.has('data') || tags.has('analytics'))) {
        score += 20;
        reasons.push('Data & analytics oriented');
      } else if (style === 'systems' && (tags.has('architecture') || tags.has('infrastructure') || tags.has('security') || tags.has('simulation'))) {
        score += 16;
        reasons.push('Systems/architecture focus');
      }

      if (mgmt === 'yes' && tags.has('management')) {
        score += 20;
        reasons.push('Includes planning/management');
      }
      if (safety === 'yes' && tags.has('safety-critical')) {
        score += 18;
        reasons.push('Safety-critical domain');
      }
      if (goal === 'research' && (tags.has('research') || tags.has('exams'))) {
        score += 18;
        reasons.push('Aligns with R&D / higher studies');
      }

      return { ...r, matchScore: score, reasons };
    }).sort((a, b) => b.matchScore - a.matchScore || a.title.localeCompare(b.title));

    const top3 = scored.slice(0, 3);
    const container = document.getElementById('career-finder-results');
    container.innerHTML = `
      <h4 style="margin-bottom: 0.75rem;"><i class="fa-solid fa-trophy" style="color: var(--primary);"></i> Top 3 Matched Roadmaps</h4>
      <div style="display: flex; flex-direction: column; gap: 0.75rem;">
        ${top3.map((r, idx) => `
          <div style="background: var(--bg-input); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 0.9rem; display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap;">
            <div style="flex: 1; min-width: 220px;">
              <div style="display: flex; gap: 0.4rem; align-items: center; margin-bottom: 0.25rem;">
                <span class="badge badge-primary">#${idx + 1} Match</span>
                <span class="badge">${escapeHtml(r.category)}</span>
              </div>
              <strong>${escapeHtml(r.title)}</strong>
              <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.2rem;">
                ${r.reasons.map(rs => escapeHtml(rs)).join(' • ')}
              </div>
            </div>
            <div style="display: flex; gap: 0.4rem;">
              <button type="button" class="btn btn-primary btn-sm" data-roadmap-slug="${escapeHtml(r.slug)}" onclick="app.closeModal(); app.navigate('roadmap-detail', { slug: this.dataset.roadmapSlug });">Explore</button>
              <button type="button" class="btn btn-outline btn-sm" data-roadmap-slug="${escapeHtml(r.slug)}" onclick="RoadmapsView.openPersonalizationModal(this.dataset.roadmapSlug)">Plan</button>
            </div>
          </div>
        `).join('')}
      </div>
      <div id="cf-ai-insight" style="margin-top: 1rem; font-size: 0.85rem; color: var(--text-muted);"></div>
    `;

    // Optional AI Counsellor summary (gracefully uses mock provider if no API key, or skips if unauthenticated)
    const token = localStorage.getItem('pathfolio_token') || localStorage.getItem('token');
    if (token && top3.length) {
      const aiBox = document.getElementById('cf-ai-insight');
      aiBox.innerHTML = '<i class="fa-solid fa-sparkles"></i> Fetching counsellor note...';
      try {
        const prompt = `A ${branch} engineering student interested in ${domain} (${style}, ${env} environment, goal: ${goal}) matched with ${top3.map(x => x.title).join(', ')}. Give a concise 2-sentence career counsellor tip.`;
        const aiRes = await API.request('/ai/chat', {
          method: 'POST',
          body: JSON.stringify({ prompt })
        });
        if (aiRes?.reply) {
          aiBox.innerHTML = `<div style="background: rgba(99,102,241,0.08); border-left: 3px solid var(--primary); padding: 0.75rem; border-radius: var(--radius-sm);"><strong><i class="fa-solid fa-robot"></i> Counsellor Note:</strong> ${escapeHtml(aiRes.reply)}</div>`;
        } else {
          aiBox.innerHTML = '';
        }
      } catch {
        aiBox.innerHTML = '';
      }
    }
  }
};
