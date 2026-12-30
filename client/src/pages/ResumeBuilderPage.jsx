import React, { useCallback, useEffect, useState } from 'react';
import { API } from '../services/api';
import { useToast } from '../context/ToastContext';
import { ResumeTemplateRegistry } from '../resume/templateRegistry';
import { ResumeDataMapper } from '../resume/resumeDataMapper';
import { ResumeTemplateRenderer } from '../resume/templateRenderers';

const SECTION_LABELS = {
  summary: 'Professional Summary',
  experience: 'Work & Internship Experience',
  projects: 'Projects',
  education: 'Education',
  skills: 'Technical Skills',
  certifications: 'Certifications',
  achievements: 'Achievements'
};

const FONT_OPTIONS = [
  { label: 'Inter (Modern Sans)', value: 'Inter, -apple-system, sans-serif' },
  { label: 'Roboto (Clean Sans)', value: 'Roboto, sans-serif' },
  { label: 'Outfit (Geometric)', value: 'Outfit, sans-serif' },
  { label: 'Merriweather (Editorial Serif)', value: 'Merriweather, Georgia, serif' },
  { label: 'Georgia (Classic Serif)', value: 'Georgia, serif' },
  { label: 'JetBrains Mono (Technical)', value: '"JetBrains Mono", monospace' }
];

const ACCENT_SWATCHES = [
  '#1e293b', '#2563eb', '#4f46e5', '#0d9488',
  '#16a34a', '#d97706', '#dc2626', '#7c3aed'
];

const AI_PRESETS = [
  'Create a clean one-page software developer resume',
  'Focus on backend development and database skills',
  'Create an ATS-friendly resume for a fresher',
  'Highlight my academic projects and internship experience',
  'Make the resume suitable for a Cloud Operations role'
];

export default function ResumeBuilderPage() {
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [profileData, setProfileData] = useState({});
  const [resumeData, setResumeData] = useState(null);
  const [activeTemplate, setActiveTemplate] = useState('onyx');
  const [customConfig, setCustomConfig] = useState({});
  const [sectionOrder, setSectionOrder] = useState([...ResumeDataMapper.DEFAULT_SECTION_ORDER]);
  const [hiddenSections, setHiddenSections] = useState([]);

  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isGalleryOpen, setIsGalleryOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('content');
  const [previewZoom, setPreviewZoom] = useState(0.78);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [pendingAiSuggestion, setPendingAiSuggestion] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [atsLoading, setAtsLoading] = useState(false);
  const [atsResult, setAtsResult] = useState(null);
  const [atsEmptyNotice, setAtsEmptyNotice] = useState('');
  const [atsUndoStack, setAtsUndoStack] = useState([]);
  const [isDirty, setIsDirty] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadResume = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await API.request('/resumes');
      const cfg = data.resumeConfig || {};
      const prof = data.profileData || {};
      const normTpl = ResumeTemplateRegistry.normalizeId(cfg.templateId);
      setProfileData(prof);
      setActiveTemplate(normTpl);
      setCustomConfig({
        fontFamily: 'Inter, -apple-system, sans-serif',
        fontSize: 11.5,
        headingFontSize: 13.5,
        accentColor: ResumeTemplateRegistry.getById(normTpl).defaultAccent,
        sectionSpacing: 'normal',
        pageMargin: 'standard',
        layoutPreference: 'auto',
        ...(cfg.customConfig || {})
      });
      setSectionOrder(
        Array.isArray(cfg.sectionOrder) && cfg.sectionOrder.length
          ? [...cfg.sectionOrder]
          : [...ResumeDataMapper.DEFAULT_SECTION_ORDER]
      );
      setHiddenSections(Array.isArray(cfg.hiddenSections) ? [...cfg.hiddenSections] : []);
      setResumeData(ResumeDataMapper.hydrate(cfg.resumeData, prof));
      setIsDirty(false);
      setPendingAiSuggestion(null);
      setLoading(false);
    } catch (err) {
      setError(err);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadResume();
  }, [loadResume]);

  if (loading || !resumeData) {
    return (
      <div className="view-loader" role="status" aria-live="polite">
        <div className="view-loader-spinner" aria-hidden="true" />
        <span>Loading page...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card view-error-card">
        <i className="fa-solid fa-triangle-exclamation" style={{ fontSize: '2.5rem', color: 'var(--warning)', marginBottom: '0.75rem' }} />
        <h3 style={{ marginBottom: '0.5rem' }}>Something went wrong</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>{error.message || 'Failed to load this page.'}</p>
        <button type="button" className="btn btn-primary" onClick={loadResume}>
          <i className="fa-solid fa-rotate-right" /> Retry
        </button>
      </div>
    );
  }

  const activeMeta = ResumeTemplateRegistry.getById(activeTemplate);
  const counts = ResumeTemplateRegistry.getCategoryCounts();
  const filteredTemplates = ResumeTemplateRegistry.filter({ category: filterCategory, search: searchQuery });
  const thumbData = ResumeDataMapper.getThumbnailFallback(resumeData);
  const currentResumeHtml = ResumeTemplateRenderer.render(activeTemplate, resumeData, customConfig, {
    sectionOrder,
    hiddenSections
  });

  const updateBasic = (field, val) => {
    setResumeData(prev => ({ ...prev, basicInfo: { ...prev.basicInfo, [field]: val } }));
    setIsDirty(true);
  };

  const updateSkills = (val) => {
    setResumeData(prev => ({ ...prev, skills: val.split(',').map(s => s.trim()).filter(Boolean) }));
    setIsDirty(true);
  };

  const updateItem = (section, index, field, val) => {
    setResumeData(prev => ({
      ...prev,
      [section]: (prev[section] || []).map((it, i) => (i === index ? { ...it, [field]: val } : it))
    }));
    setIsDirty(true);
  };

  const updateProjectTech = (index, val) => {
    setResumeData(prev => ({
      ...prev,
      projects: (prev.projects || []).map((it, i) =>
        i === index ? { ...it, technologies: val.split(',').map(s => s.trim()).filter(Boolean) } : it
      )
    }));
    setIsDirty(true);
  };

  const addItem = (section) => {
    const templates = {
      experience: { role: '', company: '', location: '', startDate: '', endDate: '', description: '' },
      projects: { name: '', role: '', technologies: [], githubUrl: '', liveUrl: '', description: '' },
      education: { institution: '', degree: '', branch: '', startYear: '', endYear: '', cgpa: '' },
      certifications: { name: '', issuingOrganization: '', date: '', credentialUrl: '' },
      achievements: { title: '', date: '', description: '' }
    };
    setResumeData(prev => ({
      ...prev,
      [section]: [...(prev[section] || []), { ...(templates[section] || {}) }]
    }));
    setIsDirty(true);
  };

  const removeItem = (section, index) => {
    setResumeData(prev => ({
      ...prev,
      [section]: (prev[section] || []).filter((_, i) => i !== index)
    }));
    setIsDirty(true);
  };

  const moveSection = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= sectionOrder.length) return;
    const copy = [...sectionOrder];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setSectionOrder(copy);
    setIsDirty(true);
  };

  const toggleSection = (key) => {
    setHiddenSections(prev => (prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]));
    setIsDirty(true);
  };

  const updateConfig = (key, val) => {
    setCustomConfig(prev => ({ ...prev, [key]: val }));
    setIsDirty(true);
  };

  const syncFromProfile = async () => {
    try {
      const data = await API.request('/resumes');
      const prof = data.profileData || {};
      setProfileData(prof);
      let overwriteAll = true;
      if (isDirty) {
        overwriteAll = window.confirm(
          'You have manual edits in your resume. Click OK to replace with your latest Profile data, or Cancel to only fill empty fields without overwriting edits.'
        );
      }
      setResumeData(prev => ResumeDataMapper.syncFromProfile(prev, prof, overwriteAll));
      setIsDirty(true);
      showToast(overwriteAll ? 'Synced latest data from Profile!' : 'Merged missing Profile fields without overwriting edits.');
    } catch {
      // Handled by API.request
    }
  };

  const restoreSaved = async () => {
    if (isDirty && !window.confirm('Discard unsaved edits and restore your last saved resume design?')) {
      return;
    }
    await loadResume();
    showToast('Restored last saved resume design.');
  };

  const saveDesign = async () => {
    setSaving(true);
    try {
      await API.request('/resumes/save', {
        method: 'POST',
        body: JSON.stringify({
          templateId: activeTemplate,
          customConfig,
          resumeData,
          sectionOrder,
          hiddenSections
        })
      });
      setIsDirty(false);
      showToast('Resume design & content saved!');
    } catch {
      // Handled
    } finally {
      setSaving(false);
    }
  };

  const handleAiStyleSubmit = async (overridePrompt) => {
    const prompt = (overridePrompt !== undefined ? overridePrompt : aiPrompt).trim();
    if (!prompt || aiLoading) return;
    setAiLoading(true);
    try {
      const res = await API.request('/resumes/ai-customize', {
        method: 'POST',
        body: JSON.stringify({ prompt })
      });
      if (res.aiConfig) setPendingAiSuggestion(res.aiConfig);
    } catch {
      // Handled
    } finally {
      setAiLoading(false);
    }
  };

  const applyAiSuggestion = () => {
    const sug = pendingAiSuggestion;
    if (!sug) return;
    if (sug.templateId) setActiveTemplate(ResumeTemplateRegistry.normalizeId(sug.templateId));
    setCustomConfig(prev => ({
      ...prev,
      ...(sug.fontFamily ? { fontFamily: sug.fontFamily } : {}),
      ...(sug.accentColor ? { accentColor: sug.accentColor } : {}),
      ...(sug.sectionSpacing ? { sectionSpacing: sug.sectionSpacing } : {}),
      ...(sug.layoutPreference ? { layoutPreference: sug.layoutPreference } : {})
    }));
    if (Array.isArray(sug.sectionOrder) && sug.sectionOrder.length) {
      setSectionOrder([...sug.sectionOrder]);
    }
    setPendingAiSuggestion(null);
    setIsDirty(true);
    showToast('AI style recommendations applied!');
  };

  const applySingleSuggestionToData = (data, sug) => {
    const next = JSON.parse(JSON.stringify(data));
    if (sug.section === 'summary') {
      next.basicInfo = { ...(next.basicInfo || {}), aboutMe: sug.newText };
    } else if (sug.section === 'experience' && typeof sug.itemIndex === 'number' && next.experience?.[sug.itemIndex]) {
      next.experience[sug.itemIndex].description = sug.newText;
    } else if (sug.section === 'projects' && typeof sug.itemIndex === 'number' && next.projects?.[sug.itemIndex]) {
      next.projects[sug.itemIndex].description = sug.newText;
    } else if (sug.section === 'skills') {
      next.skills = sug.newText.split(',').map(s => s.trim()).filter(Boolean);
    }
    return next;
  };

  const handleAtsOptimize = async () => {
    if (!resumeData || atsLoading) return;
    setAtsEmptyNotice('');

    const hasSummary = Boolean((resumeData.basicInfo?.aboutMe || '').trim());
    const hasExp = Array.isArray(resumeData.experience) && resumeData.experience.some(e => e?.role || e?.company || e?.description);
    const hasProj = Array.isArray(resumeData.projects) && resumeData.projects.some(p => p?.name || p?.description);
    const hasSkills = Array.isArray(resumeData.skills) && resumeData.skills.filter(Boolean).length > 0;

    if (!hasSummary && !hasExp && !hasProj) {
      const missing = [];
      if (!hasSummary) missing.push('Professional Summary');
      if (!hasSkills) missing.push('Skills');
      missing.push('Experience or Projects');
      const msg = `Your resume is nearly empty. Please fill in your ${missing.join(', ')} in the Content tab (or Profile) before running ATS optimization.`;
      setAtsEmptyNotice(msg);
      showToast(msg, 'warning');
      return;
    }

    // Strip phone, email, and date of birth before sending to AI
    const redacted = JSON.parse(JSON.stringify(resumeData));
    if (redacted.basicInfo) {
      delete redacted.basicInfo.email;
      delete redacted.basicInfo.phone;
      delete redacted.basicInfo.dob;
      delete redacted.basicInfo.dateOfBirth;
    }

    setAtsLoading(true);
    try {
      const res = await API.request('/resumes/ats-optimize', {
        method: 'POST',
        body: JSON.stringify({
          resumeData: redacted,
          jobDescription: jobDescription.trim()
        })
      });
      setAtsResult({
        suggestions: Array.isArray(res.suggestions) ? res.suggestions : [],
        rejectedCount: res.rejectedCount || 0,
        matchedKeywords: Array.isArray(res.matchedKeywords) ? res.matchedKeywords : [],
        missingKeywords: Array.isArray(res.missingKeywords) ? res.missingKeywords : [],
        recommendAtsSafeTemplate: Boolean(res.recommendAtsSafeTemplate),
        summaryNote: res.summaryNote || ''
      });
      if (Array.isArray(res.suggestions) && res.suggestions.length > 0) {
        showToast(`ATS review ready: ${res.suggestions.length} suggestion(s).`);
      } else {
        showToast('ATS review complete.', 'info');
      }
    } catch {
      // Handled by API.request
    } finally {
      setAtsLoading(false);
    }
  };

  const acceptAtsSuggestion = (idx) => {
    if (!atsResult?.suggestions?.[idx]) return;
    const sug = atsResult.suggestions[idx];
    setAtsUndoStack(prev => [...prev, JSON.parse(JSON.stringify(resumeData))]);
    setResumeData(prev => applySingleSuggestionToData(prev, sug));
    setIsDirty(true);
    setAtsResult(prev => ({
      ...prev,
      suggestions: prev.suggestions.filter((_, i) => i !== idx)
    }));
  };

  const rejectAtsSuggestion = (idx) => {
    if (!atsResult?.suggestions?.[idx]) return;
    setAtsResult(prev => ({
      ...prev,
      suggestions: prev.suggestions.filter((_, i) => i !== idx)
    }));
  };

  const acceptAllAtsSuggestions = () => {
    if (!atsResult?.suggestions?.length) return;
    setAtsUndoStack(prev => [...prev, JSON.parse(JSON.stringify(resumeData))]);
    setResumeData(prev => {
      let updated = prev;
      for (const sug of atsResult.suggestions) {
        updated = applySingleSuggestionToData(updated, sug);
      }
      return updated;
    });
    setIsDirty(true);
    setAtsResult(prev => ({ ...prev, suggestions: [] }));
    showToast('Accepted all ATS rewrite suggestions. Click Save Design to persist.');
  };

  const undoLastAtsChange = () => {
    if (atsUndoStack.length === 0) return;
    const prevSnapshot = atsUndoStack[atsUndoStack.length - 1];
    setAtsUndoStack(prev => prev.slice(0, -1));
    setResumeData(prevSnapshot);
    setIsDirty(true);
    showToast('Undid last ATS change.', 'info');
  };

  const switchToAtsSafeTemplate = () => {
    setActiveTemplate('onyx');
    setIsDirty(true);
    showToast('Switched to ATS-safe template (Onyx).');
  };

  const downloadPDF = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      showToast('Please allow pop-ups to export your PDF.', 'error');
      return;
    }
    const fullName = resumeData?.basicInfo?.fullName || 'Pathfolio';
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
        ${currentResumeHtml}
        <script>
          window.onload = function() {
            setTimeout(function() {
              window.focus();
              window.print();
            }, 350);
          };
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  const b = resumeData.basicInfo || {};
  const skills = resumeData.skills || [];
  const exp = resumeData.experience || [];
  const proj = resumeData.projects || [];
  const edu = resumeData.education || [];
  const certs = resumeData.certifications || [];
  const achs = resumeData.achievements || [];
  const hiddenSet = new Set(hiddenSections);

  return (
    <div className="rb-page" id="resume-builder-root">
      {/* Top Action Bar */}
      <div className="rb-header-bar">
        <div className="rb-header-title">
          <h2>Resume Builder</h2>
          <p>Auto-populated from your Profile. Select from 18 templates, customize sections, and export an A4 PDF.</p>
        </div>
        <div className="rb-header-actions">
          <button className="btn btn-outline btn-sm" onClick={syncFromProfile} title="Fetch latest updates from your Profile">
            <i className="fa-solid fa-arrows-rotate" /> Sync Profile
          </button>
          <button className="btn btn-outline btn-sm" onClick={restoreSaved} title="Restore last saved resume design">
            <i className="fa-solid fa-clock-rotate-left" /> Restore Saved
          </button>
          <button className="btn btn-secondary btn-sm" id="rb-save-btn" onClick={saveDesign} disabled={saving}>
            {saving ? (
              <><i className="fa-solid fa-spinner fa-spin" /> Saving...</>
            ) : (
              <><i className="fa-solid fa-floppy-disk" /> Save Design</>
            )}
          </button>
          <button className="btn btn-primary btn-sm" onClick={downloadPDF}>
            <i className="fa-solid fa-file-pdf" /> Export PDF
          </button>
        </div>
      </div>

      {/* Template Gallery */}
      <section className={`rb-gallery-panel${isGalleryOpen ? '' : ' collapsed'}`} id="rb-gallery-panel" aria-label="Resume Template Gallery">
        <div className="rb-gallery-header-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
            <strong style={{ fontSize: '1rem', color: 'var(--text-main)' }}>Resume Templates (18)</strong>
            <span className="rb-mini-badge">Selected: {activeMeta.styleTag}</span>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            id="rb-toggle-gallery-btn"
            onClick={() => setIsGalleryOpen(v => !v)}
            aria-expanded={isGalleryOpen ? 'true' : 'false'}
          >
            <i className={`fa-solid ${isGalleryOpen ? 'fa-chevron-up' : 'fa-chevron-down'}`} />
            <span>{isGalleryOpen ? 'Close Templates' : 'Open Templates'}</span>
          </button>
        </div>

        <div className="rb-gallery-body" id="rb-gallery-body" style={{ display: isGalleryOpen ? '' : 'none' }}>
          <div className="rb-gallery-toolbar">
            <div className="rb-filter-pills" id="rb-filter-pills">
              {[
                { id: 'all', label: 'All Templates', count: counts.all },
                { id: 'one-column', label: 'One Column', count: counts.oneColumn },
                { id: 'two-column', label: 'Two Columns', count: counts.twoColumn },
                { id: 'ats-safe', label: 'ATS-Safe', count: counts.atsSafe }
              ].map(p => (
                <button key={p.id} className={`rb-filter-pill${filterCategory === p.id ? ' active' : ''}`} onClick={() => setFilterCategory(p.id)}>
                  <span>{p.label}</span>
                  <span className="rb-filter-count">{p.count}</span>
                </button>
              ))}
            </div>
            <div className="rb-search-wrap">
              <i className="fa-solid fa-magnifying-glass" />
              <input
                type="text"
                id="rb-template-search"
                className="rb-search-input"
                placeholder="Search templates by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="rb-gallery-grid" id="rb-gallery-grid">
            {!filteredTemplates.length ? (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                No templates match &quot;{searchQuery}&quot;.
              </div>
            ) : (
              filteredTemplates.map(tpl => {
                const isSelected = tpl.id === activeTemplate;
                const thumbHtml = ResumeTemplateRenderer.render(tpl.id, thumbData, {
                  ...customConfig,
                  accentColor: tpl.defaultAccent,
                  sectionOrder,
                  hiddenSections
                });
                return (
                  <div
                    key={tpl.id}
                    className={`rb-template-card${isSelected ? ' selected' : ''}`}
                    data-template-id={tpl.id}
                    onClick={() => { setActiveTemplate(tpl.id); setIsDirty(true); }}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected ? 'true' : 'false'}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveTemplate(tpl.id);
                        setIsDirty(true);
                      }
                    }}
                  >
                    {isSelected && <div className="rb-selected-check" title="Selected"><i className="fa-solid fa-check" /></div>}
                    <div className="rb-thumb-frame">
                      <div className="rb-thumb-scaler" dangerouslySetInnerHTML={{ __html: thumbHtml }} />
                    </div>
                    <div className="rb-card-meta">
                      <div className="rb-card-title-row">
                        <span className="rb-card-name">{tpl.styleTag}</span>
                        <span className="rb-mini-badge">{tpl.columns === 1 ? '1-Col' : '2-Col'}</span>
                      </div>
                      <div className="rb-card-badges">
                        {tpl.atsSafe && (
                          <span className="rb-mini-badge ats"><i className="fa-solid fa-shield-check" /> ATS-Safe</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Split Workspace */}
      <section className="rb-workspace">
        <div className="rb-editor-panel">
          <div className="rb-tabs" role="tablist">
            {[
              { id: 'content', icon: 'fa-pen-to-square', label: 'Content' },
              { id: 'sections', icon: 'fa-layer-group', label: 'Sections' },
              { id: 'design', icon: 'fa-palette', label: 'Design' },
              { id: 'ai', icon: 'fa-wand-magic-sparkles', label: 'AI Style' }
            ].map(t => (
              <button key={t.id} className={`rb-tab-btn${activeTab === t.id ? ' active' : ''}`} onClick={() => setActiveTab(t.id)}>
                <i className={`fa-solid ${t.icon}`} /><span>{t.label}</span>
              </button>
            ))}
          </div>

          <div className="rb-tab-body" id="rb-tab-body">
            {activeTab === 'content' && (
              <>
                <div className="rb-editor-group">
                  <div className="rb-editor-group-header"><span>Personal Details</span></div>
                  <div className="rb-field-grid">
                    <div className="rb-field"><label>Full Name</label><input className="rb-input" value={b.fullName || ''} onChange={e => updateBasic('fullName', e.target.value)} /></div>
                    <div className="rb-field"><label>Headline / Role</label><input className="rb-input" value={b.headline || ''} onChange={e => updateBasic('headline', e.target.value)} /></div>
                    <div className="rb-field"><label>Email</label><input className="rb-input" value={b.email || ''} onChange={e => updateBasic('email', e.target.value)} /></div>
                    <div className="rb-field"><label>Phone</label><input className="rb-input" value={b.phone || ''} onChange={e => updateBasic('phone', e.target.value)} /></div>
                    <div className="rb-field"><label>Location</label><input className="rb-input" value={b.location || ''} onChange={e => updateBasic('location', e.target.value)} /></div>
                    <div className="rb-field"><label>GitHub</label><input className="rb-input" value={b.github || ''} onChange={e => updateBasic('github', e.target.value)} /></div>
                    <div className="rb-field"><label>LinkedIn</label><input className="rb-input" value={b.linkedin || ''} onChange={e => updateBasic('linkedin', e.target.value)} /></div>
                    <div className="rb-field"><label>Website / Portfolio</label><input className="rb-input" value={b.website || ''} onChange={e => updateBasic('website', e.target.value)} /></div>
                    <div className="rb-field full"><label>Professional Summary</label><textarea className="rb-textarea" value={b.summary || ''} onChange={e => updateBasic('summary', e.target.value)} /></div>
                  </div>
                </div>

                <div className="rb-editor-group">
                  <div className="rb-editor-group-header"><span>Technical Skills ({skills.length})</span></div>
                  <div className="rb-field full">
                    <label>Comma-separated skills</label>
                    <input className="rb-input" value={skills.join(', ')} onChange={e => updateSkills(e.target.value)} placeholder="JavaScript, React, Node.js, SQL" />
                  </div>
                </div>

                <div className="rb-editor-group">
                  <div className="rb-editor-group-header">
                    <span>Experience ({exp.length})</span>
                    <button className="rb-icon-btn" onClick={() => addItem('experience')}><i className="fa-solid fa-plus" /> Add</button>
                  </div>
                  {exp.map((item, i) => (
                    <div key={i} className="rb-item-card">
                      <div className="rb-item-card-top">
                        <span>{item.role || item.company || `Experience #${i + 1}`}</span>
                        <button className="rb-icon-btn danger" onClick={() => removeItem('experience', i)}><i className="fa-solid fa-trash" /></button>
                      </div>
                      <div className="rb-field-grid">
                        <div className="rb-field"><label>Role</label><input className="rb-input" value={item.role || ''} onChange={e => updateItem('experience', i, 'role', e.target.value)} /></div>
                        <div className="rb-field"><label>Company</label><input className="rb-input" value={item.company || ''} onChange={e => updateItem('experience', i, 'company', e.target.value)} /></div>
                        <div className="rb-field"><label>Start</label><input className="rb-input" value={item.startDate || ''} onChange={e => updateItem('experience', i, 'startDate', e.target.value)} /></div>
                        <div className="rb-field"><label>End</label><input className="rb-input" value={item.endDate || ''} onChange={e => updateItem('experience', i, 'endDate', e.target.value)} /></div>
                        <div className="rb-field full"><label>Description</label><textarea className="rb-textarea" value={item.description || ''} onChange={e => updateItem('experience', i, 'description', e.target.value)} /></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rb-editor-group">
                  <div className="rb-editor-group-header">
                    <span>Projects ({proj.length})</span>
                    <button className="rb-icon-btn" onClick={() => addItem('projects')}><i className="fa-solid fa-plus" /> Add</button>
                  </div>
                  {proj.map((item, i) => (
                    <div key={i} className="rb-item-card">
                      <div className="rb-item-card-top">
                        <span>{item.name || `Project #${i + 1}`}</span>
                        <button className="rb-icon-btn danger" onClick={() => removeItem('projects', i)}><i className="fa-solid fa-trash" /></button>
                      </div>
                      <div className="rb-field-grid">
                        <div className="rb-field"><label>Project Name</label><input className="rb-input" value={item.name || ''} onChange={e => updateItem('projects', i, 'name', e.target.value)} /></div>
                        <div className="rb-field"><label>Role</label><input className="rb-input" value={item.role || ''} onChange={e => updateItem('projects', i, 'role', e.target.value)} /></div>
                        <div className="rb-field full"><label>Technologies (comma-separated)</label><input className="rb-input" value={(item.technologies || []).join(', ')} onChange={e => updateProjectTech(i, e.target.value)} /></div>
                        <div className="rb-field"><label>GitHub URL</label><input className="rb-input" value={item.githubUrl || ''} onChange={e => updateItem('projects', i, 'githubUrl', e.target.value)} /></div>
                        <div className="rb-field"><label>Live URL</label><input className="rb-input" value={item.liveUrl || ''} onChange={e => updateItem('projects', i, 'liveUrl', e.target.value)} /></div>
                        <div className="rb-field full"><label>Description</label><textarea className="rb-textarea" value={item.description || ''} onChange={e => updateItem('projects', i, 'description', e.target.value)} /></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rb-editor-group">
                  <div className="rb-editor-group-header">
                    <span>Education ({edu.length})</span>
                    <button className="rb-icon-btn" onClick={() => addItem('education')}><i className="fa-solid fa-plus" /> Add</button>
                  </div>
                  {edu.map((item, i) => (
                    <div key={i} className="rb-item-card">
                      <div className="rb-item-card-top">
                        <span>{item.institution || `Education #${i + 1}`}</span>
                        <button className="rb-icon-btn danger" onClick={() => removeItem('education', i)}><i className="fa-solid fa-trash" /></button>
                      </div>
                      <div className="rb-field-grid">
                        <div className="rb-field full"><label>Institution</label><input className="rb-input" value={item.institution || ''} onChange={e => updateItem('education', i, 'institution', e.target.value)} /></div>
                        <div className="rb-field"><label>Degree</label><input className="rb-input" value={item.degree || ''} onChange={e => updateItem('education', i, 'degree', e.target.value)} /></div>
                        <div className="rb-field"><label>Branch / Major</label><input className="rb-input" value={item.branch || ''} onChange={e => updateItem('education', i, 'branch', e.target.value)} /></div>
                        <div className="rb-field"><label>Start Year</label><input className="rb-input" value={item.startYear || ''} onChange={e => updateItem('education', i, 'startYear', e.target.value)} /></div>
                        <div className="rb-field"><label>End Year</label><input className="rb-input" value={item.endYear || ''} onChange={e => updateItem('education', i, 'endYear', e.target.value)} /></div>
                        <div className="rb-field"><label>CGPA / Score</label><input className="rb-input" value={item.cgpa || ''} onChange={e => updateItem('education', i, 'cgpa', e.target.value)} /></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rb-editor-group">
                  <div className="rb-editor-group-header">
                    <span>Certifications ({certs.length})</span>
                    <button className="rb-icon-btn" onClick={() => addItem('certifications')}><i className="fa-solid fa-plus" /> Add</button>
                  </div>
                  {certs.map((item, i) => (
                    <div key={i} className="rb-item-card">
                      <div className="rb-item-card-top">
                        <span>{item.name || `Certification #${i + 1}`}</span>
                        <button className="rb-icon-btn danger" onClick={() => removeItem('certifications', i)}><i className="fa-solid fa-trash" /></button>
                      </div>
                      <div className="rb-field-grid">
                        <div className="rb-field"><label>Name</label><input className="rb-input" value={item.name || ''} onChange={e => updateItem('certifications', i, 'name', e.target.value)} /></div>
                        <div className="rb-field"><label>Organization</label><input className="rb-input" value={item.issuingOrganization || ''} onChange={e => updateItem('certifications', i, 'issuingOrganization', e.target.value)} /></div>
                        <div className="rb-field"><label>Date</label><input className="rb-input" value={item.date || ''} onChange={e => updateItem('certifications', i, 'date', e.target.value)} /></div>
                        <div className="rb-field"><label>Credential URL</label><input className="rb-input" value={item.credentialUrl || ''} onChange={e => updateItem('certifications', i, 'credentialUrl', e.target.value)} /></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rb-editor-group">
                  <div className="rb-editor-group-header">
                    <span>Achievements ({achs.length})</span>
                    <button className="rb-icon-btn" onClick={() => addItem('achievements')}><i className="fa-solid fa-plus" /> Add</button>
                  </div>
                  {achs.map((item, i) => (
                    <div key={i} className="rb-item-card">
                      <div className="rb-item-card-top">
                        <span>{item.title || `Achievement #${i + 1}`}</span>
                        <button className="rb-icon-btn danger" onClick={() => removeItem('achievements', i)}><i className="fa-solid fa-trash" /></button>
                      </div>
                      <div className="rb-field-grid">
                        <div className="rb-field"><label>Title</label><input className="rb-input" value={item.title || ''} onChange={e => updateItem('achievements', i, 'title', e.target.value)} /></div>
                        <div className="rb-field"><label>Date</label><input className="rb-input" value={item.date || ''} onChange={e => updateItem('achievements', i, 'date', e.target.value)} /></div>
                        <div className="rb-field full"><label>Description</label><input className="rb-input" value={item.description || ''} onChange={e => updateItem('achievements', i, 'description', e.target.value)} /></div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'sections' && (
              <div className="rb-editor-group">
                <div className="rb-editor-group-header"><span>Reorder &amp; Toggle Sections</span></div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Move sections up or down, or hide optional sections from your resume.</p>
                {sectionOrder.map((key, idx) => {
                  const isVisible = !hiddenSet.has(key);
                  return (
                    <div key={key} className="rb-section-order-item">
                      <span style={{ fontSize: '0.86rem', fontWeight: 500, ...(isVisible ? {} : { opacity: 0.5, textDecoration: 'line-through' }) }}>
                        {SECTION_LABELS[key] || key}
                      </span>
                      <div style={{ display: 'flex', gap: '0.3rem' }}>
                        <button className="rb-icon-btn" onClick={() => moveSection(idx, -1)} disabled={idx === 0} title="Move Up"><i className="fa-solid fa-arrow-up" /></button>
                        <button className="rb-icon-btn" onClick={() => moveSection(idx, 1)} disabled={idx === sectionOrder.length - 1} title="Move Down"><i className="fa-solid fa-arrow-down" /></button>
                        <button className="rb-icon-btn" onClick={() => toggleSection(key)} title={isVisible ? 'Hide' : 'Show'}>
                          <i className={`fa-solid ${isVisible ? 'fa-eye' : 'fa-eye-slash'}`} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === 'design' && (
              <>
                <div className="rb-editor-group">
                  <div className="rb-editor-group-header"><span>Typography &amp; Color</span></div>
                  <div className="rb-field">
                    <label>Font Family</label>
                    <select className="rb-select" value={customConfig.fontFamily || FONT_OPTIONS[0].value} onChange={e => updateConfig('fontFamily', e.target.value)}>
                      {FONT_OPTIONS.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
                    </select>
                  </div>
                  <div className="rb-field">
                    <label>Heading Font Size ({customConfig.headingFontSize || 13.5}px)</label>
                    <input type="range" id="rb-heading-size-slider" min="11" max="18" step="0.5" value={customConfig.headingFontSize || 13.5} onChange={e => updateConfig('headingFontSize', parseFloat(e.target.value))} />
                  </div>
                  <div className="rb-field">
                    <label>Content / Body Font Size ({customConfig.fontSize || 11.5}px)</label>
                    <input type="range" id="rb-body-size-slider" min="9.5" max="15" step="0.5" value={customConfig.fontSize || 11.5} onChange={e => updateConfig('fontSize', parseFloat(e.target.value))} />
                  </div>
                  <div className="rb-field">
                    <label>Primary Accent Color</label>
                    <div className="rb-swatches">
                      {ACCENT_SWATCHES.map(hex => (
                        <button key={hex} className={`rb-swatch${customConfig.accentColor === hex ? ' active' : ''}`} style={{ background: hex }} onClick={() => updateConfig('accentColor', hex)} title={hex} />
                      ))}
                      <input type="color" value={customConfig.accentColor || '#2563eb'} onChange={e => updateConfig('accentColor', e.target.value)} style={{ width: '28px', height: '28px', border: 'none', background: 'none', cursor: 'pointer' }} />
                    </div>
                  </div>
                </div>

                <div className="rb-editor-group">
                  <div className="rb-editor-group-header"><span>Layout &amp; Spacing</span></div>
                  <div className="rb-field">
                    <label>Section Spacing</label>
                    <select className="rb-select" value={customConfig.sectionSpacing || 'normal'} onChange={e => updateConfig('sectionSpacing', e.target.value)}>
                      <option value="compact">Compact</option>
                      <option value="normal">Normal</option>
                      <option value="relaxed">Relaxed</option>
                    </select>
                  </div>
                  <div className="rb-field">
                    <label>Page Margins</label>
                    <select className="rb-select" value={customConfig.pageMargin || 'standard'} onChange={e => updateConfig('pageMargin', e.target.value)}>
                      <option value="narrow">Narrow</option>
                      <option value="standard">Standard</option>
                      <option value="wide">Wide</option>
                    </select>
                  </div>
                  <div className="rb-field">
                    <label>Page Length Preference</label>
                    <select className="rb-select" value={customConfig.layoutPreference || 'auto'} onChange={e => updateConfig('layoutPreference', e.target.value)}>
                      <option value="auto">Auto (Single or Multi-Page)</option>
                      <option value="one-page">One-Page Compact</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'ai' && (
              <div className="rb-editor-group">
                <div className="rb-editor-group-header"><span><i className="fa-solid fa-robot" style={{ color: 'var(--primary)' }} /> AI Resume Style Assistant</span></div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Describe your target role or layout preference. AI will suggest template, spacing, and section order without altering your profile or inventing experience.
                </p>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="text"
                    id="ai-resume-prompt"
                    className="rb-input"
                    placeholder="e.g., Clean ATS-safe backend resume..."
                    value={aiPrompt}
                    onChange={e => setAiPrompt(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') handleAiStyleSubmit(); }}
                  />
                  <button className="btn btn-primary btn-sm" id="ai-resume-btn" onClick={() => handleAiStyleSubmit()} disabled={aiLoading}>
                    {aiLoading ? <i className="fa-solid fa-spinner fa-spin" /> : 'Suggest'}
                  </button>
                </div>
                <div className="rb-ai-chips">
                  {AI_PRESETS.map(p => (
                    <button key={p} className="rb-ai-chip" onClick={() => { setAiPrompt(p); handleAiStyleSubmit(p); }}>
                      {p}
                    </button>
                  ))}
                </div>
                {pendingAiSuggestion && (
                  <div className="rb-ai-suggestion-box">
                    <strong>AI Recommendation</strong>
                    <div>{pendingAiSuggestion.explanation || `Template: ${pendingAiSuggestion.templateId}, Spacing: ${pendingAiSuggestion.sectionSpacing || 'normal'}`}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Template: <b>{pendingAiSuggestion.templateId}</b> · Spacing: <b>{pendingAiSuggestion.sectionSpacing || 'normal'}</b>
                      {Array.isArray(pendingAiSuggestion.sectionOrder) && ` · Order: ${pendingAiSuggestion.sectionOrder.slice(0, 4).join(' → ')}...`}
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.25rem' }}>
                      <button className="btn btn-primary btn-sm" onClick={applyAiSuggestion}>Apply Changes</button>
                      <button className="btn btn-outline btn-sm" onClick={() => setPendingAiSuggestion(null)}>Dismiss</button>
                    </div>
                  </div>
                )}

                <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '1rem 0' }} />

                <div className="rb-editor-group-header">
                  <span><i className="fa-solid fa-bullseye" style={{ color: 'var(--secondary)' }} /> ATS Content Rewrite</span>
                  {atsUndoStack.length > 0 && (
                    <button type="button" className="rb-icon-btn" id="ats-undo-btn" onClick={undoLastAtsChange}>
                      <i className="fa-solid fa-rotate-left" /> Undo
                    </button>
                  )}
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Rewrites your existing summary, experience, projects, and skill order for ATS clarity without inventing facts. Accepted changes only update this resume until you click Save Design.
                </p>
                <div className="rb-field" style={{ marginTop: '0.5rem' }}>
                  <label htmlFor="ats-job-description">Target Job Description (optional)</label>
                  <textarea
                    id="ats-job-description"
                    className="rb-textarea"
                    rows={3}
                    placeholder="Paste a job description to check keyword alignment..."
                    value={jobDescription}
                    onChange={e => setJobDescription(e.target.value)}
                  />
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                  <button
                    type="button"
                    id="ats-optimize-btn"
                    className="btn btn-primary btn-sm"
                    onClick={handleAtsOptimize}
                    disabled={atsLoading || aiLoading}
                  >
                    {atsLoading ? (
                      <><i className="fa-solid fa-spinner fa-spin" /> Optimizing...</>
                    ) : (
                      <><i className="fa-solid fa-wand-magic-sparkles" /> Make it ATS friendly</>
                    )}
                  </button>
                  {(!activeMeta.atsSafe || atsResult?.recommendAtsSafeTemplate) && !activeMeta.atsSafe && (
                    <button type="button" id="ats-switch-template-btn" className="btn btn-outline btn-sm" onClick={switchToAtsSafeTemplate}>
                      <i className="fa-solid fa-shield-halved" /> Switch to ATS-Safe Template (Onyx)
                    </button>
                  )}
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                  Resume content (excluding phone, email, and date of birth) is processed by third-party AI services.
                </div>

                {atsEmptyNotice && (
                  <div id="ats-empty-notice" style={{ marginTop: '0.65rem', padding: '0.65rem', borderRadius: '8px', border: '1px solid var(--warning)', fontSize: '0.8rem', color: 'var(--warning)' }}>
                    {atsEmptyNotice}
                  </div>
                )}

                {atsResult && (
                  <div id="ats-results-panel" style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    {atsResult.summaryNote && (
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{atsResult.summaryNote}</div>
                    )}

                    {(atsResult.matchedKeywords.length > 0 || atsResult.missingKeywords.length > 0) && (
                      <div className="rb-item-card" style={{ padding: '0.65rem' }}>
                        {atsResult.matchedKeywords.length > 0 && (
                          <div style={{ marginBottom: atsResult.missingKeywords.length ? '0.45rem' : 0 }}>
                            <strong style={{ fontSize: '0.78rem', color: 'var(--secondary)' }}>Matched JD Keywords:</strong>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginTop: '0.25rem' }}>
                              {atsResult.matchedKeywords.map(kw => (
                                <span key={kw} className="rb-mini-badge ats">{kw}</span>
                              ))}
                            </div>
                          </div>
                        )}
                        {atsResult.missingKeywords.length > 0 && (
                          <div>
                            <strong style={{ fontSize: '0.78rem', color: 'var(--warning)' }}>Missing JD Skills (advice only — not auto-added):</strong>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginTop: '0.25rem' }}>
                              {atsResult.missingKeywords.map(kw => (
                                <span key={kw} className="rb-mini-badge">{kw}</span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {atsResult.suggestions.length > 0 && (
                      <>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong style={{ fontSize: '0.82rem' }}>Suggested Rewrites ({atsResult.suggestions.length})</strong>
                          <button type="button" id="ats-accept-all-btn" className="btn btn-primary btn-sm" onClick={acceptAllAtsSuggestions}>
                            Accept all
                          </button>
                        </div>
                        {atsResult.suggestions.map((sug, idx) => (
                          <div key={idx} className="rb-item-card ats-suggestion-card" style={{ padding: '0.7rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                              <strong style={{ fontSize: '0.8rem', textTransform: 'capitalize' }}>
                                {sug.section}{typeof sug.itemIndex === 'number' ? ` #${sug.itemIndex + 1}` : ''}
                              </strong>
                              <div style={{ display: 'flex', gap: '0.35rem' }}>
                                <button type="button" className="btn btn-primary btn-sm" onClick={() => acceptAtsSuggestion(idx)}>Accept</button>
                                <button type="button" className="btn btn-outline btn-sm" onClick={() => rejectAtsSuggestion(idx)}>Reject</button>
                              </div>
                            </div>
                            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>{sug.reason}</div>
                            <div style={{ fontSize: '0.76rem', background: 'rgba(239, 68, 68, 0.08)', padding: '0.4rem', borderRadius: '6px', marginBottom: '0.3rem' }}>
                              <strong>Before:</strong> {sug.originalText}
                            </div>
                            <div style={{ fontSize: '0.76rem', background: 'rgba(16, 185, 129, 0.08)', padding: '0.4rem', borderRadius: '6px' }}>
                              <strong>After:</strong> {sug.newText}
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel: Live A4 Preview */}
        <div className="rb-preview-panel">
          <div className="rb-preview-toolbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <strong style={{ color: 'var(--text-main)', fontSize: '0.98rem' }}>Live A4 Preview</strong>
              <span className="rb-mini-badge" id="rb-active-tpl-badge">{activeMeta.styleTag} · {activeMeta.columns === 1 ? '1-Col' : '2-Col'}</span>
              {activeMeta.atsSafe && <span className="rb-mini-badge ats" id="rb-active-ats-badge">ATS-Safe</span>}
            </div>
            <div className="rb-zoom-controls">
              {[0.55, 0.78, 0.95, 1.0].map(z => (
                <button key={z} className={`rb-zoom-btn${Math.abs(previewZoom - z) < 0.02 ? ' active' : ''}`} onClick={() => setPreviewZoom(z)}>
                  {Math.round(z * 100)}%
                </button>
              ))}
            </div>
          </div>
          <div className="rb-preview-scroll">
            <div
              className="rb-preview-stage"
              id="resume-preview-viewport"
              style={{ transform: `scale(${previewZoom})`, marginBottom: `-${Math.round((1 - previewZoom) * 297)}mm` }}
              dangerouslySetInnerHTML={{ __html: currentResumeHtml }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
