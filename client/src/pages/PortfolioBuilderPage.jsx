import React, { useEffect, useState } from 'react';
import { API } from '../services/api';
import { useToast } from '../context/ToastContext';
import { TemplateRenderers } from '../utils/templateRenderers';
import { escapeHtml } from '../utils/escapeHtml';

const TEMPLATES = [
  { id: 'developer', name: 'Developer', badge: 'Dark Tech Theme', badgeClass: 'badge-primary', icon: 'fa-code', color: 'var(--primary)' },
  { id: 'modern', name: 'Modern', badge: 'Sleek Grid', badgeClass: 'badge-success', icon: 'fa-layer-group', color: 'var(--secondary)' },
  { id: 'minimal', name: 'Minimal', badge: 'Clean Light', badgeClass: '', icon: 'fa-feather', color: 'var(--warning)' },
  { id: 'classic', name: 'Classic', badge: 'Standard', badgeClass: '', icon: 'fa-cube', color: '#a855f7' },
  { id: 'professional', name: 'Professional', badge: 'Executive', badgeClass: '', icon: 'fa-gem', color: '#ec4899' }
];

export default function PortfolioBuilderPage() {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [profileData, setProfileData] = useState({});
  const [activeTemplate, setActiveTemplate] = useState('developer');
  const [customConfig, setCustomConfig] = useState({});
  const [previewMode, setPreviewMode] = useState('desktop');
  const [aiPrompt, setAiPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await API.request('/portfolios');
      const cfg = data.portfolioConfig || {};
      setProfileData(data.profileData || {});
      setActiveTemplate(cfg.templateId || 'developer');
      setCustomConfig(cfg.customConfig || {});
      setLoading(false);
    } catch (err) {
      setError(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAiPromptSubmit = async () => {
    if (!aiPrompt.trim() || generating) return;
    setGenerating(true);
    try {
      const res = await API.request('/portfolios/ai-customize', {
        method: 'POST',
        body: JSON.stringify({ prompt: aiPrompt })
      });
      if (res.aiConfig) {
        setCustomConfig(prev => ({ ...prev, ...res.aiConfig }));
        showToast('AI Portfolio design applied safely!');
      }
    } catch {
      // Handled by API.request
    } finally {
      setGenerating(false);
    }
  };

  const saveConfig = async () => {
    setSaving(true);
    try {
      await API.request('/portfolios/save', {
        method: 'POST',
        body: JSON.stringify({ templateId: activeTemplate, customConfig })
      });
      showToast('Portfolio configuration saved!');
    } catch {
      // Handled
    } finally {
      setSaving(false);
    }
  };

  const exportHTML = () => {
    const content = TemplateRenderers.renderPortfolioHTML(activeTemplate, profileData, customConfig);
    const fullHTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(profileData.basicInfo?.fullName || 'Portfolio')} — Personal Showcase</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap">
  <style>
    body { margin: 0; padding: 0; font-family: 'Outfit', sans-serif; background: #0f172a; }
  </style>
</head>
<body>
  ${content}
</body>
</html>`;

    const blob = new Blob([fullHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfolio_${activeTemplate}.html`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Portfolio HTML exported successfully!');
  };

  if (loading) {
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
        <button type="button" className="btn btn-primary" onClick={loadData}>
          <i className="fa-solid fa-rotate-right" /> Retry
        </button>
      </div>
    );
  }

  const previewHtml = TemplateRenderers.renderPortfolioHTML(activeTemplate, profileData, customConfig);

  return (
    <>
      <div style={{ marginBottom: '2rem' }}>
        <h2>Portfolio Builder</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Build a personal portfolio website powered by your profile skills and completed projects.</p>
      </div>

      <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>1. Select Portfolio Template</h3>
      <div className="templates-grid">
        {TEMPLATES.map(tpl => (
          <div
            key={tpl.id}
            className={`template-card${activeTemplate === tpl.id ? ' active' : ''}`}
            onClick={() => setActiveTemplate(tpl.id)}
          >
            <i className={`fa-solid ${tpl.icon}`} style={{ fontSize: '1.5rem', color: tpl.color }} />
            <h4 style={{ marginTop: '0.5rem' }}>{tpl.name}</h4>
            <span className={`badge ${tpl.badgeClass}`}>{tpl.badge}</span>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>
          <i className="fa-solid fa-robot" style={{ color: 'var(--primary)' }} /> Custom Portfolio AI Design Request
        </h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          Describe the portfolio layout, theme, or color scheme you want (e.g. &quot;Create a dark minimalistic developer portfolio with a purple accent color and animated project cards&quot;).
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', maxWidth: '750px' }}>
          <input
            type="text"
            id="ai-portfolio-prompt"
            className="form-control"
            placeholder="Describe the portfolio you want..."
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleAiPromptSubmit(); }}
          />
          <button className="btn btn-primary btn-sm" id="ai-portfolio-btn" onClick={handleAiPromptSubmit} disabled={generating}>
            {generating ? (
              <><i className="fa-solid fa-spinner fa-spin" /> Generating...</>
            ) : (
              <><i className="fa-solid fa-wand-magic-sparkles" /> Generate Design</>
            )}
          </button>
        </div>
      </div>

      <div className="preview-container">
        <div className="preview-toolbar">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
            <strong style={{ color: 'var(--text-main)', fontSize: '1.05rem' }}>Live Preview</strong>
            <div className="device-toggle">
              <button className={`device-btn${previewMode === 'desktop' ? ' active' : ''}`} onClick={() => setPreviewMode('desktop')}>
                <i className="fa-solid fa-desktop" /> Desktop
              </button>
              <button className={`device-btn${previewMode === 'tablet' ? ' active' : ''}`} onClick={() => setPreviewMode('tablet')}>
                <i className="fa-solid fa-tablet-screen-button" /> Tablet
              </button>
              <button className={`device-btn${previewMode === 'mobile' ? ' active' : ''}`} onClick={() => setPreviewMode('mobile')}>
                <i className="fa-solid fa-mobile-screen-button" /> Mobile
              </button>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <button className="btn btn-secondary btn-sm" id="portfolio-save-btn" onClick={saveConfig} disabled={saving}>
              {saving ? (
                <><i className="fa-solid fa-spinner fa-spin" /> Saving...</>
              ) : (
                <><i className="fa-solid fa-floppy-disk" /> Save Design</>
              )}
            </button>
            <button className="btn btn-primary btn-sm" onClick={exportHTML}>
              <i className="fa-solid fa-file-code" /> Download Portfolio HTML
            </button>
          </div>
        </div>

        <div
          className={`preview-viewport ${previewMode}`}
          id="portfolio-preview-viewport"
          dangerouslySetInnerHTML={{ __html: previewHtml }}
        />
      </div>
    </>
  );
}
