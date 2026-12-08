/**
 * Pathfolio Resume Builder View
 * Upgraded with 18 Reactive Resume templates, live A4 preview,
 * profile synchronization, section/design customization, AI style assistant,
 * persistence, and A4 PDF export.
 */

const ResumeBuilderView = {
  profileData: null,
  savedSnapshot: null,
  resumeData: null,
  activeTemplate: 'onyx',
  customConfig: {},
  sectionOrder: ['summary', 'experience', 'projects', 'education', 'skills', 'certifications', 'achievements'],
  hiddenSections: [],

  filterCategory: 'all',
  searchQuery: '',
  isGalleryOpen: true,
  activeTab: 'content', // 'content' | 'sections' | 'design' | 'ai'
  previewZoom: 0.78,
  pendingAiSuggestion: null,
  isDirty: false,

  SECTION_LABELS: {
    summary: 'Professional Summary',
    experience: 'Work & Internship Experience',
    projects: 'Projects',
    education: 'Education',
    skills: 'Technical Skills',
    certifications: 'Certifications',
    achievements: 'Achievements'
  },

  FONT_OPTIONS: [
    { label: 'Inter (Modern Sans)', value: 'Inter, -apple-system, sans-serif' },
    { label: 'Roboto (Clean Sans)', value: 'Roboto, sans-serif' },
    { label: 'Outfit (Geometric)', value: 'Outfit, sans-serif' },
    { label: 'Merriweather (Editorial Serif)', value: 'Merriweather, Georgia, serif' },
    { label: 'Georgia (Classic Serif)', value: 'Georgia, serif' },
    { label: 'JetBrains Mono (Technical)', value: '"JetBrains Mono", monospace' }
  ],

  ACCENT_SWATCHES: [
    '#1e293b', '#2563eb', '#4f46e5', '#0d9488',
    '#16a34a', '#d97706', '#dc2626', '#7c3aed'
  ],

  async render() {
    try {
      const data = await API.request('/resumes');
      const cfg = data.resumeConfig || {};
      this.profileData = data.profileData || {};
      this.activeTemplate = ResumeTemplateRegistry.normalizeId(cfg.templateId);
      this.customConfig = {
        fontFamily: 'Inter, -apple-system, sans-serif',
        fontSize: 11.5,
        headingFontSize: 13.5,
        accentColor: ResumeTemplateRegistry.getById(this.activeTemplate).defaultAccent,
        sectionSpacing: 'normal',
        pageMargin: 'standard',
        layoutPreference: 'auto',
        ...(cfg.customConfig || {})
      };
      this.sectionOrder = Array.isArray(cfg.sectionOrder) && cfg.sectionOrder.length
        ? [...cfg.sectionOrder]
        : [...ResumeDataMapper.DEFAULT_SECTION_ORDER];
      this.hiddenSections = Array.isArray(cfg.hiddenSections) ? [...cfg.hiddenSections] : [];
      this.resumeData = ResumeDataMapper.hydrate(cfg.resumeData, this.profileData);
      this.savedSnapshot = JSON.stringify({
        templateId: this.activeTemplate,
        customConfig: this.customConfig,
        sectionOrder: this.sectionOrder,
        hiddenSections: this.hiddenSections,
        resumeData: this.resumeData
      });
      this.isDirty = false;
      this.pendingAiSuggestion = null;
    } catch (e) {
      this.profileData = this.profileData || {};
      this.resumeData = this.resumeData || ResumeDataMapper.mapFromProfile({});
    }

    return this.buildViewHTML();
  },

  buildViewHTML() {
    const activeMeta = ResumeTemplateRegistry.getById(this.activeTemplate);
    return `
      <div class="rb-page" id="resume-builder-root">
        <!-- Top Action Bar -->
        <div class="rb-header-bar">
          <div class="rb-header-title">
            <h2>Resume Builder</h2>
            <p>Auto-populated from your Profile. Select from 18 templates, customize sections, and export an A4 PDF.</p>
          </div>
          <div class="rb-header-actions">
            <button class="btn btn-outline btn-sm" onclick="ResumeBuilderView.syncFromProfile()" title="Fetch latest updates from your Profile">
              <i class="fa-solid fa-arrows-rotate"></i> Sync Profile
            </button>
            <button class="btn btn-outline btn-sm" onclick="ResumeBuilderView.restoreSaved()" title="Restore last saved resume design">
              <i class="fa-solid fa-clock-rotate-left"></i> Restore Saved
            </button>
            <button class="btn btn-secondary btn-sm" id="rb-save-btn" onclick="ResumeBuilderView.saveDesign()">
              <i class="fa-solid fa-floppy-disk"></i> Save Design
            </button>
            <button class="btn btn-primary btn-sm" onclick="ResumeBuilderView.downloadPDF()">
              <i class="fa-solid fa-file-pdf"></i> Export PDF
            </button>
          </div>
        </div>

        <!-- Template Gallery -->
        <section class="rb-gallery-panel ${this.isGalleryOpen ? '' : 'collapsed'}" id="rb-gallery-panel" aria-label="Resume Template Gallery">
          <div class="rb-gallery-header-row">
            <div style="display: flex; align-items: center; gap: 0.65rem; flex-wrap: wrap;">
              <strong style="font-size: 1rem; color: var(--text-main);">Resume Templates (18)</strong>
              <span class="rb-mini-badge">Selected: ${activeMeta.name}</span>
            </div>
            <button
              type="button"
              class="btn btn-outline btn-sm"
              id="rb-toggle-gallery-btn"
              onclick="ResumeBuilderView.toggleGallery()"
              aria-expanded="${this.isGalleryOpen}"
            >
              <i class="fa-solid ${this.isGalleryOpen ? 'fa-chevron-up' : 'fa-chevron-down'}"></i>
              <span>${this.isGalleryOpen ? 'Close Templates' : 'Open Templates'}</span>
            </button>
          </div>
          <div class="rb-gallery-body" id="rb-gallery-body" style="${this.isGalleryOpen ? '' : 'display: none;'}">
            <div class="rb-gallery-toolbar">
              <div class="rb-filter-pills" id="rb-filter-pills">
                ${this.renderFilterPillsHTML()}
              </div>
              <div class="rb-search-wrap">
                <i class="fa-solid fa-magnifying-glass"></i>
                <input
                  type="text"
                  id="rb-template-search"
                  class="rb-search-input"
                  placeholder="Search templates by name..."
                  value="${this.escapeAttr(this.searchQuery)}"
                  oninput="ResumeBuilderView.handleSearch(this.value)"
                />
              </div>
            </div>
            <div class="rb-gallery-grid" id="rb-gallery-grid">
              ${this.renderGalleryCardsHTML()}
            </div>
          </div>
        </section>

        <!-- Split Workspace: Editor + Live A4 Preview -->
        <section class="rb-workspace">
          <!-- Left Panel: Tabbed Editor -->
          <div class="rb-editor-panel">
            <div class="rb-tabs" role="tablist">
              <button class="rb-tab-btn ${this.activeTab === 'content' ? 'active' : ''}" onclick="ResumeBuilderView.switchTab('content')">
                <i class="fa-solid fa-pen-to-square"></i><span>Content</span>
              </button>
              <button class="rb-tab-btn ${this.activeTab === 'sections' ? 'active' : ''}" onclick="ResumeBuilderView.switchTab('sections')">
                <i class="fa-solid fa-layer-group"></i><span>Sections</span>
              </button>
              <button class="rb-tab-btn ${this.activeTab === 'design' ? 'active' : ''}" onclick="ResumeBuilderView.switchTab('design')">
                <i class="fa-solid fa-palette"></i><span>Design</span>
              </button>
              <button class="rb-tab-btn ${this.activeTab === 'ai' ? 'active' : ''}" onclick="ResumeBuilderView.switchTab('ai')">
                <i class="fa-solid fa-wand-magic-sparkles"></i><span>AI Style</span>
              </button>
            </div>
            <div class="rb-tab-body" id="rb-tab-body">
              ${this.renderActiveTabHTML()}
            </div>
          </div>

          <!-- Right Panel: Live A4 Preview -->
          <div class="rb-preview-panel">
            <div class="rb-preview-toolbar">
              <div style="display: flex; align-items: center; gap: 0.6rem; flex-wrap: wrap;">
                <strong style="color: var(--text-main); font-size: 0.98rem;">Live A4 Preview</strong>
                <span class="rb-mini-badge" id="rb-active-tpl-badge">${activeMeta.name} · ${activeMeta.columns === 1 ? '1-Col' : '2-Col'}</span>
                ${activeMeta.atsSafe ? '<span class="rb-mini-badge ats" id="rb-active-ats-badge">ATS-Safe</span>' : '<span class="rb-mini-badge" id="rb-active-ats-badge" style="display:none;"></span>'}
              </div>
              <div class="rb-zoom-controls">
                ${[0.55, 0.78, 0.95, 1.0].map(z => `
                  <button class="rb-zoom-btn ${Math.abs(this.previewZoom - z) < 0.02 ? 'active' : ''}" onclick="ResumeBuilderView.setZoom(${z})">${Math.round(z * 100)}%</button>
                `).join('')}
              </div>
            </div>
            <div class="rb-preview-scroll">
              <div class="rb-preview-stage" id="resume-preview-viewport" style="transform: scale(${this.previewZoom}); margin-bottom: -${Math.round((1 - this.previewZoom) * 297)}mm;">
                ${this.renderCurrentResumeHTML()}
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  },

  escapeAttr(val) {
    return ResumeTemplateRenderer.escapeHtml(val || '');
  },

  renderFilterPillsHTML() {
    const counts = ResumeTemplateRegistry.getCategoryCounts();
    const pills = [
      { id: 'all', label: 'All Templates', count: counts.all },
      { id: 'one-column', label: 'One Column', count: counts.oneColumn },
      { id: 'two-column', label: 'Two Columns', count: counts.twoColumn },
      { id: 'ats-safe', label: 'ATS-Safe', count: counts.atsSafe }
    ];
    return pills.map(p => `
      <button
        class="rb-filter-pill ${this.filterCategory === p.id ? 'active' : ''}"
        onclick="ResumeBuilderView.setFilter('${p.id}')"
      >
        <span>${p.label}</span>
        <span class="rb-filter-count">${p.count}</span>
      </button>
    `).join('');
  },

  renderGalleryCardsHTML() {
    const filtered = ResumeTemplateRegistry.filter({
      category: this.filterCategory,
      search: this.searchQuery
    });

    if (!filtered.length) {
      return `<div style="grid-column: 1 / -1; text-align: center; padding: 2rem; color: var(--text-muted);">No templates match "${this.escapeAttr(this.searchQuery)}".</div>`;
    }

    const thumbData = ResumeDataMapper.getThumbnailFallback(this.resumeData);

    return filtered.map(tpl => {
      const isSelected = tpl.id === this.activeTemplate;
      const thumbHtml = ResumeTemplateRenderer.render(
        tpl.id,
        thumbData,
        {
          ...this.customConfig,
          accentColor: tpl.defaultAccent,
          sectionOrder: this.sectionOrder,
          hiddenSections: this.hiddenSections
        }
      );

      return `
        <div
          class="rb-template-card ${isSelected ? 'selected' : ''}"
          data-template-id="${tpl.id}"
          onclick="ResumeBuilderView.selectTemplate('${tpl.id}')"
          role="button"
          tabindex="0"
          aria-pressed="${isSelected}"
          onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();ResumeBuilderView.selectTemplate('${tpl.id}');}"
        >
          ${isSelected ? '<div class="rb-selected-check" title="Selected"><i class="fa-solid fa-check"></i></div>' : ''}
          <div class="rb-thumb-frame">
            <div class="rb-thumb-scaler">${thumbHtml}</div>
          </div>
          <div class="rb-card-meta">
            <div class="rb-card-title-row">
              <span class="rb-card-name">${tpl.name}</span>
              <span class="rb-mini-badge">${tpl.columns === 1 ? '1-Col' : '2-Col'}</span>
            </div>
            <div class="rb-card-badges">
              ${tpl.atsSafe ? '<span class="rb-mini-badge ats"><i class="fa-solid fa-shield-check"></i> ATS-Safe</span>' : `<span class="rb-mini-badge">${tpl.styleTag}</span>`}
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  toggleGallery() {
    this.isGalleryOpen = !this.isGalleryOpen;
    const panel = document.getElementById('rb-gallery-panel');
    const body = document.getElementById('rb-gallery-body');
    const btn = document.getElementById('rb-toggle-gallery-btn');
    if (panel) panel.classList.toggle('collapsed', !this.isGalleryOpen);
    if (body) body.style.display = this.isGalleryOpen ? '' : 'none';
    if (btn) {
      btn.setAttribute('aria-expanded', String(this.isGalleryOpen));
      btn.innerHTML = `<i class="fa-solid ${this.isGalleryOpen ? 'fa-chevron-up' : 'fa-chevron-down'}"></i><span>${this.isGalleryOpen ? 'Close Templates' : 'Open Templates'}</span>`;
    }
  },

  setFilter(category) {
    this.filterCategory = category;
    const pills = document.getElementById('rb-filter-pills');
    const grid = document.getElementById('rb-gallery-grid');
    if (pills) pills.innerHTML = this.renderFilterPillsHTML();
    if (grid) grid.innerHTML = this.renderGalleryCardsHTML();
  },

  handleSearch(query) {
    this.searchQuery = query;
    const grid = document.getElementById('rb-gallery-grid');
    if (grid) grid.innerHTML = this.renderGalleryCardsHTML();
  },

  selectTemplate(templateId) {
    this.activeTemplate = ResumeTemplateRegistry.normalizeId(templateId);
    this.isDirty = true;

    document.querySelectorAll('.rb-template-card').forEach(card => {
      const isMatch = card.getAttribute('data-template-id') === this.activeTemplate;
      card.classList.toggle('selected', isMatch);
      card.setAttribute('aria-pressed', String(isMatch));
      const existingCheck = card.querySelector('.rb-selected-check');
      if (isMatch && !existingCheck) {
        const badge = document.createElement('div');
        badge.className = 'rb-selected-check';
        badge.innerHTML = '<i class="fa-solid fa-check"></i>';
        card.prepend(badge);
      } else if (!isMatch && existingCheck) {
        existingCheck.remove();
      }
    });

    const meta = ResumeTemplateRegistry.getById(this.activeTemplate);
    const badge = document.getElementById('rb-active-tpl-badge');
    const atsBadge = document.getElementById('rb-active-ats-badge');
    if (badge) badge.textContent = `${meta.name} · ${meta.columns === 1 ? '1-Col' : '2-Col'}`;
    if (atsBadge) {
      atsBadge.style.display = meta.atsSafe ? 'inline-block' : 'none';
      if (meta.atsSafe) atsBadge.textContent = 'ATS-Safe';
    }

    this.refreshPreview();
  },

  switchTab(tab) {
    this.activeTab = tab;
    document.querySelectorAll('.rb-tab-btn').forEach((btn, idx) => {
      const tabs = ['content', 'sections', 'design', 'ai'];
      btn.classList.toggle('active', tabs[idx] === tab);
    });
    const body = document.getElementById('rb-tab-body');
    if (body) body.innerHTML = this.renderActiveTabHTML();
  },

  renderActiveTabHTML() {
    if (this.activeTab === 'sections') return this.renderSectionsTabHTML();
    if (this.activeTab === 'design') return this.renderDesignTabHTML();
    if (this.activeTab === 'ai') return this.renderAiTabHTML();
    return this.renderContentTabHTML();
  },

  renderContentTabHTML() {
    const b = this.resumeData.basicInfo || {};
    const skills = this.resumeData.skills || [];
    const exp = this.resumeData.experience || [];
    const proj = this.resumeData.projects || [];
    const edu = this.resumeData.education || [];
    const certs = this.resumeData.certifications || [];
    const achs = this.resumeData.achievements || [];

    return `
      <!-- Personal Details -->
      <div class="rb-editor-group">
        <div class="rb-editor-group-header"><span>Personal Details</span></div>
        <div class="rb-field-grid">
          <div class="rb-field">
            <label>Full Name</label>
            <input class="rb-input" value="${this.escapeAttr(b.fullName)}" oninput="ResumeBuilderView.updateBasic('fullName', this.value)">
          </div>
          <div class="rb-field">
            <label>Headline / Role</label>
            <input class="rb-input" value="${this.escapeAttr(b.headline)}" oninput="ResumeBuilderView.updateBasic('headline', this.value)">
          </div>
          <div class="rb-field">
            <label>Email</label>
            <input class="rb-input" value="${this.escapeAttr(b.email)}" oninput="ResumeBuilderView.updateBasic('email', this.value)">
          </div>
          <div class="rb-field">
            <label>Phone</label>
            <input class="rb-input" value="${this.escapeAttr(b.phone)}" oninput="ResumeBuilderView.updateBasic('phone', this.value)">
          </div>
          <div class="rb-field">
            <label>Location</label>
            <input class="rb-input" value="${this.escapeAttr(b.location)}" oninput="ResumeBuilderView.updateBasic('location', this.value)">
          </div>
          <div class="rb-field">
            <label>GitHub</label>
            <input class="rb-input" value="${this.escapeAttr(b.github)}" oninput="ResumeBuilderView.updateBasic('github', this.value)">
          </div>
          <div class="rb-field">
            <label>LinkedIn</label>
            <input class="rb-input" value="${this.escapeAttr(b.linkedin)}" oninput="ResumeBuilderView.updateBasic('linkedin', this.value)">
          </div>
          <div class="rb-field">
            <label>Website / Portfolio</label>
            <input class="rb-input" value="${this.escapeAttr(b.website)}" oninput="ResumeBuilderView.updateBasic('website', this.value)">
          </div>
          <div class="rb-field full">
            <label>Professional Summary</label>
            <textarea class="rb-textarea" oninput="ResumeBuilderView.updateBasic('summary', this.value)">${this.escapeAttr(b.summary)}</textarea>
          </div>
        </div>
      </div>

      <!-- Skills -->
      <div class="rb-editor-group">
        <div class="rb-editor-group-header">
          <span>Technical Skills (${skills.length})</span>
        </div>
        <div class="rb-field full">
          <label>Comma-separated skills</label>
          <input class="rb-input" value="${this.escapeAttr(skills.join(', '))}" oninput="ResumeBuilderView.updateSkills(this.value)" placeholder="JavaScript, React, Node.js, SQL">
        </div>
      </div>

      <!-- Experience -->
      <div class="rb-editor-group">
        <div class="rb-editor-group-header">
          <span>Experience (${exp.length})</span>
          <button class="rb-icon-btn" onclick="ResumeBuilderView.addItem('experience')"><i class="fa-solid fa-plus"></i> Add</button>
        </div>
        ${exp.map((item, i) => `
          <div class="rb-item-card">
            <div class="rb-item-card-top">
              <span>${this.escapeAttr(item.role || item.company || `Experience #${i + 1}`)}</span>
              <button class="rb-icon-btn danger" onclick="ResumeBuilderView.removeItem('experience', ${i})"><i class="fa-solid fa-trash"></i></button>
            </div>
            <div class="rb-field-grid">
              <div class="rb-field"><label>Role</label><input class="rb-input" value="${this.escapeAttr(item.role)}" oninput="ResumeBuilderView.updateItem('experience', ${i}, 'role', this.value)"></div>
              <div class="rb-field"><label>Company</label><input class="rb-input" value="${this.escapeAttr(item.company)}" oninput="ResumeBuilderView.updateItem('experience', ${i}, 'company', this.value)"></div>
              <div class="rb-field"><label>Start</label><input class="rb-input" value="${this.escapeAttr(item.startDate)}" oninput="ResumeBuilderView.updateItem('experience', ${i}, 'startDate', this.value)"></div>
              <div class="rb-field"><label>End</label><input class="rb-input" value="${this.escapeAttr(item.endDate)}" oninput="ResumeBuilderView.updateItem('experience', ${i}, 'endDate', this.value)"></div>
              <div class="rb-field full"><label>Description</label><textarea class="rb-textarea" oninput="ResumeBuilderView.updateItem('experience', ${i}, 'description', this.value)">${this.escapeAttr(item.description)}</textarea></div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Projects -->
      <div class="rb-editor-group">
        <div class="rb-editor-group-header">
          <span>Projects (${proj.length})</span>
          <button class="rb-icon-btn" onclick="ResumeBuilderView.addItem('projects')"><i class="fa-solid fa-plus"></i> Add</button>
        </div>
        ${proj.map((item, i) => `
          <div class="rb-item-card">
            <div class="rb-item-card-top">
              <span>${this.escapeAttr(item.name || `Project #${i + 1}`)}</span>
              <button class="rb-icon-btn danger" onclick="ResumeBuilderView.removeItem('projects', ${i})"><i class="fa-solid fa-trash"></i></button>
            </div>
            <div class="rb-field-grid">
              <div class="rb-field"><label>Project Name</label><input class="rb-input" value="${this.escapeAttr(item.name)}" oninput="ResumeBuilderView.updateItem('projects', ${i}, 'name', this.value)"></div>
              <div class="rb-field"><label>Role</label><input class="rb-input" value="${this.escapeAttr(item.role)}" oninput="ResumeBuilderView.updateItem('projects', ${i}, 'role', this.value)"></div>
              <div class="rb-field full"><label>Technologies (comma-separated)</label><input class="rb-input" value="${this.escapeAttr((item.technologies || []).join(', '))}" oninput="ResumeBuilderView.updateProjectTech(${i}, this.value)"></div>
              <div class="rb-field"><label>GitHub URL</label><input class="rb-input" value="${this.escapeAttr(item.githubUrl)}" oninput="ResumeBuilderView.updateItem('projects', ${i}, 'githubUrl', this.value)"></div>
              <div class="rb-field"><label>Live URL</label><input class="rb-input" value="${this.escapeAttr(item.liveUrl)}" oninput="ResumeBuilderView.updateItem('projects', ${i}, 'liveUrl', this.value)"></div>
              <div class="rb-field full"><label>Description</label><textarea class="rb-textarea" oninput="ResumeBuilderView.updateItem('projects', ${i}, 'description', this.value)">${this.escapeAttr(item.description)}</textarea></div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Education -->
      <div class="rb-editor-group">
        <div class="rb-editor-group-header">
          <span>Education (${edu.length})</span>
          <button class="rb-icon-btn" onclick="ResumeBuilderView.addItem('education')"><i class="fa-solid fa-plus"></i> Add</button>
        </div>
        ${edu.map((item, i) => `
          <div class="rb-item-card">
            <div class="rb-item-card-top">
              <span>${this.escapeAttr(item.institution || `Education #${i + 1}`)}</span>
              <button class="rb-icon-btn danger" onclick="ResumeBuilderView.removeItem('education', ${i})"><i class="fa-solid fa-trash"></i></button>
            </div>
            <div class="rb-field-grid">
              <div class="rb-field full"><label>Institution</label><input class="rb-input" value="${this.escapeAttr(item.institution)}" oninput="ResumeBuilderView.updateItem('education', ${i}, 'institution', this.value)"></div>
              <div class="rb-field"><label>Degree</label><input class="rb-input" value="${this.escapeAttr(item.degree)}" oninput="ResumeBuilderView.updateItem('education', ${i}, 'degree', this.value)"></div>
              <div class="rb-field"><label>Branch / Major</label><input class="rb-input" value="${this.escapeAttr(item.branch)}" oninput="ResumeBuilderView.updateItem('education', ${i}, 'branch', this.value)"></div>
              <div class="rb-field"><label>Start Year</label><input class="rb-input" value="${this.escapeAttr(item.startYear)}" oninput="ResumeBuilderView.updateItem('education', ${i}, 'startYear', this.value)"></div>
              <div class="rb-field"><label>End Year</label><input class="rb-input" value="${this.escapeAttr(item.endYear)}" oninput="ResumeBuilderView.updateItem('education', ${i}, 'endYear', this.value)"></div>
              <div class="rb-field"><label>CGPA / Score</label><input class="rb-input" value="${this.escapeAttr(item.cgpa)}" oninput="ResumeBuilderView.updateItem('education', ${i}, 'cgpa', this.value)"></div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Certifications -->
      <div class="rb-editor-group">
        <div class="rb-editor-group-header">
          <span>Certifications (${certs.length})</span>
          <button class="rb-icon-btn" onclick="ResumeBuilderView.addItem('certifications')"><i class="fa-solid fa-plus"></i> Add</button>
        </div>
        ${certs.map((item, i) => `
          <div class="rb-item-card">
            <div class="rb-item-card-top">
              <span>${this.escapeAttr(item.name || `Certification #${i + 1}`)}</span>
              <button class="rb-icon-btn danger" onclick="ResumeBuilderView.removeItem('certifications', ${i})"><i class="fa-solid fa-trash"></i></button>
            </div>
            <div class="rb-field-grid">
              <div class="rb-field"><label>Name</label><input class="rb-input" value="${this.escapeAttr(item.name)}" oninput="ResumeBuilderView.updateItem('certifications', ${i}, 'name', this.value)"></div>
              <div class="rb-field"><label>Organization</label><input class="rb-input" value="${this.escapeAttr(item.issuingOrganization)}" oninput="ResumeBuilderView.updateItem('certifications', ${i}, 'issuingOrganization', this.value)"></div>
              <div class="rb-field"><label>Date</label><input class="rb-input" value="${this.escapeAttr(item.date)}" oninput="ResumeBuilderView.updateItem('certifications', ${i}, 'date', this.value)"></div>
              <div class="rb-field"><label>Credential URL</label><input class="rb-input" value="${this.escapeAttr(item.credentialUrl)}" oninput="ResumeBuilderView.updateItem('certifications', ${i}, 'credentialUrl', this.value)"></div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Achievements -->
      <div class="rb-editor-group">
        <div class="rb-editor-group-header">
          <span>Achievements (${achs.length})</span>
          <button class="rb-icon-btn" onclick="ResumeBuilderView.addItem('achievements')"><i class="fa-solid fa-plus"></i> Add</button>
        </div>
        ${achs.map((item, i) => `
          <div class="rb-item-card">
            <div class="rb-item-card-top">
              <span>${this.escapeAttr(item.title || `Achievement #${i + 1}`)}</span>
              <button class="rb-icon-btn danger" onclick="ResumeBuilderView.removeItem('achievements', ${i})"><i class="fa-solid fa-trash"></i></button>
            </div>
            <div class="rb-field-grid">
              <div class="rb-field"><label>Title</label><input class="rb-input" value="${this.escapeAttr(item.title)}" oninput="ResumeBuilderView.updateItem('achievements', ${i}, 'title', this.value)"></div>
              <div class="rb-field"><label>Date</label><input class="rb-input" value="${this.escapeAttr(item.date)}" oninput="ResumeBuilderView.updateItem('achievements', ${i}, 'date', this.value)"></div>
              <div class="rb-field full"><label>Description</label><input class="rb-input" value="${this.escapeAttr(item.description)}" oninput="ResumeBuilderView.updateItem('achievements', ${i}, 'description', this.value)"></div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  renderSectionsTabHTML() {
    const hidden = new Set(this.hiddenSections);
    return `
      <div class="rb-editor-group">
        <div class="rb-editor-group-header"><span>Reorder & Toggle Sections</span></div>
        <p style="margin: 0; font-size: 0.8rem; color: var(--text-muted);">Move sections up or down, or hide optional sections from your resume.</p>
        ${this.sectionOrder.map((key, idx) => {
          const isVisible = !hidden.has(key);
          return `
            <div class="rb-section-order-item">
              <span style="font-size: 0.86rem; font-weight: 500; ${isVisible ? '' : 'opacity:0.5; text-decoration: line-through;'}">
                ${this.SECTION_LABELS[key] || key}
              </span>
              <div style="display: flex; gap: 0.3rem;">
                <button class="rb-icon-btn" onclick="ResumeBuilderView.moveSection(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} title="Move Up"><i class="fa-solid fa-arrow-up"></i></button>
                <button class="rb-icon-btn" onclick="ResumeBuilderView.moveSection(${idx}, 1)" ${idx === this.sectionOrder.length - 1 ? 'disabled' : ''} title="Move Down"><i class="fa-solid fa-arrow-down"></i></button>
                <button class="rb-icon-btn" onclick="ResumeBuilderView.toggleSection('${key}')" title="${isVisible ? 'Hide' : 'Show'}">
                  <i class="fa-solid ${isVisible ? 'fa-eye' : 'fa-eye-slash'}"></i>
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  },

  renderDesignTabHTML() {
    const c = this.customConfig;
    return `
      <div class="rb-editor-group">
        <div class="rb-editor-group-header"><span>Typography & Color</span></div>
        <div class="rb-field">
          <label>Font Family</label>
          <select class="rb-select" onchange="ResumeBuilderView.updateConfig('fontFamily', this.value)">
            ${this.FONT_OPTIONS.map(f => `<option value='${this.escapeAttr(f.value)}' ${c.fontFamily === f.value ? 'selected' : ''}>${f.label}</option>`).join('')}
          </select>
        </div>
        <div class="rb-field">
          <label>Heading Font Size (${c.headingFontSize || 13.5}px)</label>
          <input type="range" id="rb-heading-size-slider" min="11" max="18" step="0.5" value="${c.headingFontSize || 13.5}" oninput="ResumeBuilderView.updateConfig('headingFontSize', parseFloat(this.value)); this.previousElementSibling.textContent='Heading Font Size ('+this.value+'px)'">
        </div>
        <div class="rb-field">
          <label>Content / Body Font Size (${c.fontSize || 11.5}px)</label>
          <input type="range" id="rb-body-size-slider" min="9.5" max="15" step="0.5" value="${c.fontSize || 11.5}" oninput="ResumeBuilderView.updateConfig('fontSize', parseFloat(this.value)); this.previousElementSibling.textContent='Content / Body Font Size ('+this.value+'px)'">
        </div>
        <div class="rb-field">
          <label>Primary Accent Color</label>
          <div class="rb-swatches">
            ${this.ACCENT_SWATCHES.map(hex => `
              <button class="rb-swatch ${c.accentColor === hex ? 'active' : ''}" style="background:${hex};" onclick="ResumeBuilderView.updateConfig('accentColor', '${hex}'); ResumeBuilderView.switchTab('design');" title="${hex}"></button>
            `).join('')}
            <input type="color" value="${c.accentColor || '#2563eb'}" onchange="ResumeBuilderView.updateConfig('accentColor', this.value)" style="width:28px;height:28px;border:none;background:none;cursor:pointer;">
          </div>
        </div>
      </div>

      <div class="rb-editor-group">
        <div class="rb-editor-group-header"><span>Layout & Spacing</span></div>
        <div class="rb-field">
          <label>Section Spacing</label>
          <select class="rb-select" onchange="ResumeBuilderView.updateConfig('sectionSpacing', this.value)">
            <option value="compact" ${c.sectionSpacing === 'compact' ? 'selected' : ''}>Compact</option>
            <option value="normal" ${c.sectionSpacing === 'normal' ? 'selected' : ''}>Normal</option>
            <option value="relaxed" ${c.sectionSpacing === 'relaxed' ? 'selected' : ''}>Relaxed</option>
          </select>
        </div>
        <div class="rb-field">
          <label>Page Margins</label>
          <select class="rb-select" onchange="ResumeBuilderView.updateConfig('pageMargin', this.value)">
            <option value="narrow" ${c.pageMargin === 'narrow' ? 'selected' : ''}>Narrow</option>
            <option value="standard" ${c.pageMargin === 'standard' ? 'selected' : ''}>Standard</option>
            <option value="wide" ${c.pageMargin === 'wide' ? 'selected' : ''}>Wide</option>
          </select>
        </div>
        <div class="rb-field">
          <label>Page Length Preference</label>
          <select class="rb-select" onchange="ResumeBuilderView.updateConfig('layoutPreference', this.value)">
            <option value="auto" ${c.layoutPreference === 'auto' ? 'selected' : ''}>Auto (Single or Multi-Page)</option>
            <option value="one-page" ${c.layoutPreference === 'one-page' ? 'selected' : ''}>One-Page Compact</option>
          </select>
        </div>
      </div>
    `;
  },

  renderAiTabHTML() {
    const presets = [
      'Create a clean one-page software developer resume',
      'Focus on backend development and database skills',
      'Create an ATS-friendly resume for a fresher',
      'Highlight my academic projects and internship experience',
      'Make the resume suitable for a Cloud Operations role'
    ];
    const sug = this.pendingAiSuggestion;

    return `
      <div class="rb-editor-group">
        <div class="rb-editor-group-header"><span><i class="fa-solid fa-robot" style="color:var(--primary);"></i> AI Resume Style Assistant</span></div>
        <p style="margin:0; font-size:0.8rem; color:var(--text-muted);">Describe your target role or layout preference. AI will suggest template, spacing, and section order without altering your profile or inventing experience.</p>
        <div style="display:flex; gap:0.5rem;">
          <input type="text" id="ai-resume-prompt" class="rb-input" placeholder="e.g., Clean ATS-safe backend resume..." onkeypress="if(event.key==='Enter') ResumeBuilderView.handleAiStyleSubmit()">
          <button class="btn btn-primary btn-sm" id="ai-resume-btn" onclick="ResumeBuilderView.handleAiStyleSubmit()">Suggest</button>
        </div>
        <div class="rb-ai-chips">
          ${presets.map(p => `<button class="rb-ai-chip" onclick="document.getElementById('ai-resume-prompt').value='${this.escapeAttr(p)}'; ResumeBuilderView.handleAiStyleSubmit();">${p}</button>`).join('')}
        </div>

        ${sug ? `
          <div class="rb-ai-suggestion-box">
            <strong>AI Recommendation</strong>
            <div>${this.escapeAttr(sug.explanation || `Template: ${sug.templateId}, Spacing: ${sug.sectionSpacing || 'normal'}`)}</div>
            <div style="font-size:0.78rem; color:var(--text-muted);">
              Template: <b>${sug.templateId}</b> · Spacing: <b>${sug.sectionSpacing || 'normal'}</b>
              ${Array.isArray(sug.sectionOrder) ? `· Order: ${sug.sectionOrder.slice(0, 4).join(' → ')}...` : ''}
            </div>
            <div style="display:flex; gap:0.5rem; margin-top:0.25rem;">
              <button class="btn btn-primary btn-sm" onclick="ResumeBuilderView.applyAiSuggestion()">Apply Changes</button>
              <button class="btn btn-outline btn-sm" onclick="ResumeBuilderView.dismissAiSuggestion()">Dismiss</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  },

  updateBasic(field, val) {
    this.resumeData.basicInfo[field] = val;
    this.isDirty = true;
    this.refreshPreview();
  },

  updateSkills(val) {
    this.resumeData.skills = val.split(',').map(s => s.trim()).filter(Boolean);
    this.isDirty = true;
    this.refreshPreview();
  },

  updateItem(section, index, field, val) {
    if (!this.resumeData[section]?.[index]) return;
    this.resumeData[section][index][field] = val;
    this.isDirty = true;
    this.refreshPreview();
  },

  updateProjectTech(index, val) {
    if (!this.resumeData.projects?.[index]) return;
    this.resumeData.projects[index].technologies = val.split(',').map(s => s.trim()).filter(Boolean);
    this.isDirty = true;
    this.refreshPreview();
  },

  addItem(section) {
    const templates = {
      experience: { role: '', company: '', location: '', startDate: '', endDate: '', description: '' },
      projects: { name: '', role: '', technologies: [], githubUrl: '', liveUrl: '', description: '' },
      education: { institution: '', degree: '', branch: '', startYear: '', endYear: '', cgpa: '' },
      certifications: { name: '', issuingOrganization: '', date: '', credentialUrl: '' },
      achievements: { title: '', date: '', description: '' }
    };
    this.resumeData[section] = this.resumeData[section] || [];
    this.resumeData[section].push({ ...(templates[section] || {}) });
    this.isDirty = true;
    this.switchTab('content');
    this.refreshPreview();
  },

  removeItem(section, index) {
    if (!Array.isArray(this.resumeData[section])) return;
    this.resumeData[section].splice(index, 1);
    this.isDirty = true;
    this.switchTab('content');
    this.refreshPreview();
  },

  moveSection(idx, dir) {
    const target = idx + dir;
    if (target < 0 || target >= this.sectionOrder.length) return;
    const copy = [...this.sectionOrder];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    this.sectionOrder = copy;
    this.isDirty = true;
    this.switchTab('sections');
    this.refreshPreview();
  },

  toggleSection(key) {
    const idx = this.hiddenSections.indexOf(key);
    if (idx >= 0) {
      this.hiddenSections.splice(idx, 1);
    } else {
      this.hiddenSections.push(key);
    }
    this.isDirty = true;
    this.switchTab('sections');
    this.refreshPreview();
  },

  updateConfig(key, val) {
    this.customConfig[key] = val;
    this.isDirty = true;
    this.refreshPreview();
  },

  setZoom(zoom) {
    this.previewZoom = zoom;
    const stage = document.getElementById('resume-preview-viewport');
    if (stage) {
      stage.style.transform = `scale(${zoom})`;
      stage.style.marginBottom = `-${Math.round((1 - zoom) * 297)}mm`;
    }
    document.querySelectorAll('.rb-zoom-btn').forEach(btn => {
      btn.classList.toggle('active', btn.textContent === `${Math.round(zoom * 100)}%`);
    });
  },

  renderCurrentResumeHTML() {
    return ResumeTemplateRenderer.render(
      this.activeTemplate,
      this.resumeData,
      this.customConfig,
      {
        sectionOrder: this.sectionOrder,
        hiddenSections: this.hiddenSections
      }
    );
  },

  refreshPreview() {
    const stage = document.getElementById('resume-preview-viewport');
    if (stage) {
      stage.innerHTML = this.renderCurrentResumeHTML();
    }
  },

  async syncFromProfile() {
    try {
      const data = await API.request('/resumes');
      this.profileData = data.profileData || {};
      let overwriteAll = true;
      if (this.isDirty) {
        overwriteAll = window.confirm(
          'You have manual edits in your resume. Click OK to replace with your latest Profile data, or Cancel to only fill empty fields without overwriting edits.'
        );
      }
      this.resumeData = ResumeDataMapper.syncFromProfile(this.resumeData, this.profileData, overwriteAll);
      this.isDirty = true;
      this.switchTab(this.activeTab);
      this.refreshPreview();
      API.showToast(overwriteAll ? 'Synced latest data from Profile!' : 'Merged missing Profile fields without overwriting edits.');
    } catch (e) {
      // Handled by API.request
    }
  },

  async restoreSaved() {
    if (this.isDirty && !window.confirm('Discard unsaved edits and restore your last saved resume design?')) {
      return;
    }
    const html = await this.render();
    const mainContent = document.getElementById('main-content');
    if (mainContent) mainContent.innerHTML = html;
    API.showToast('Restored last saved resume design.');
  },

  async saveDesign() {
    const btn = document.getElementById('rb-save-btn');
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Saving...';
    }
    try {
      await API.request('/resumes/save', {
        method: 'POST',
        body: JSON.stringify({
          templateId: this.activeTemplate,
          customConfig: this.customConfig,
          resumeData: this.resumeData,
          sectionOrder: this.sectionOrder,
          hiddenSections: this.hiddenSections
        })
      });
      this.isDirty = false;
      API.showToast('Resume design & content saved!');
    } catch (e) {
      // Handled
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Save Design';
      }
    }
  },

  async handleAiStyleSubmit() {
    const input = document.getElementById('ai-resume-prompt');
    const prompt = input?.value?.trim();
    if (!prompt) return;

    const btn = document.getElementById('ai-resume-btn');
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
    }

    try {
      const res = await API.request('/resumes/ai-customize', {
        method: 'POST',
        body: JSON.stringify({ prompt })
      });
      if (res.aiConfig) {
        this.pendingAiSuggestion = res.aiConfig;
        this.switchTab('ai');
      }
    } catch (e) {
      // Handled
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = 'Suggest';
      }
    }
  },

  applyAiSuggestion() {
    const sug = this.pendingAiSuggestion;
    if (!sug) return;
    if (sug.templateId) {
      this.selectTemplate(ResumeTemplateRegistry.normalizeId(sug.templateId));
    }
    if (sug.fontFamily) this.customConfig.fontFamily = sug.fontFamily;
    if (sug.accentColor) this.customConfig.accentColor = sug.accentColor;
    if (sug.sectionSpacing) this.customConfig.sectionSpacing = sug.sectionSpacing;
    if (sug.layoutPreference) this.customConfig.layoutPreference = sug.layoutPreference;
    if (Array.isArray(sug.sectionOrder) && sug.sectionOrder.length) {
      this.sectionOrder = [...sug.sectionOrder];
    }
    this.pendingAiSuggestion = null;
    this.isDirty = true;
    this.switchTab('ai');
    this.refreshPreview();
    API.showToast('AI style recommendations applied!');
  },

  dismissAiSuggestion() {
    this.pendingAiSuggestion = null;
    this.switchTab('ai');
  },

  downloadPDF() {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      API.showToast('Please allow pop-ups to export your PDF.', 'error');
      return;
    }

    const content = this.renderCurrentResumeHTML();
    const fullName = this.resumeData?.basicInfo?.fullName || 'Pathfolio';
    const origin = window.location.origin;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Resume - ${ResumeTemplateRenderer.escapeHtml(fullName)}</title>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&family=Merriweather:wght@400;700&family=Outfit:wght@500;600;700&family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">
        <link rel="stylesheet" href="${origin}/css/resume-templates.css">
      </head>
      <body>
        ${content}
        <script>
          window.onload = function() {
            setTimeout(function() {
              window.focus();
              window.print();
            }, 350);
          };
        <\/script>
      </body>
      </html>
    `);
    printWindow.document.close();
  }
};
