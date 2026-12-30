import React, { useEffect, useState } from 'react';
import { API } from '../services/api';
import { useToast } from '../context/ToastContext';
import { TemplateRenderers } from '../utils/templateRenderers';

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
  const [pendingAiPreview, setPendingAiPreview] = useState(null);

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
      const currentSnapshot = {
        templateId: activeTemplate,
        ...customConfig
      };
      const res = await API.request('/portfolios/ai-customize', {
        method: 'POST',
        body: JSON.stringify({ prompt: aiPrompt, currentConfig: currentSnapshot })
      });
      const updates = res.updates || {};
      const changes = Array.isArray(res.changes) ? res.changes : [];
      const unsupported = Array.isArray(res.unsupported) ? res.unsupported : [];
      const hasUpdates = Object.keys(updates).length > 0;

      if (!hasUpdates && changes.length === 0) {
        setPendingAiPreview({
          updates: {},
          changes: [],
          unsupported: unsupported.length ? unsupported : ['No supported design settings matched your prompt.'],
          previewTemplateId: activeTemplate,
          previewConfig: customConfig
        });
        showToast('No supported portfolio settings were changed.', 'warning');
        return;
      }

      const nextTemplateId = updates.templateId || activeTemplate;
      const nextConfig = { ...customConfig, ...updates };
      setPendingAiPreview({
        updates,
        changes,
        unsupported,
        previewTemplateId: nextTemplateId,
        previewConfig: nextConfig
      });
      showToast('AI preview ready — review and click Apply or Discard.');
    } catch {
      // Handled by API.request
    } finally {
      setGenerating(false);
    }
  };

  const applyAiPreview = () => {
    if (!pendingAiPreview) return;
    if (pendingAiPreview.updates?.templateId) {
      setActiveTemplate(pendingAiPreview.updates.templateId);
    }
    setCustomConfig(pendingAiPreview.previewConfig);
    setPendingAiPreview(null);
    showToast('AI Portfolio design applied!');
  };

  const discardAiPreview = () => {
    setPendingAiPreview(null);
    showToast('Discarded AI preview.', 'info');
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
    const effectiveTemplate = pendingAiPreview ? pendingAiPreview.previewTemplateId : activeTemplate;
    const effectiveConfig = pendingAiPreview ? pendingAiPreview.previewConfig : customConfig;
    const fullHTML = TemplateRenderers.renderPortfolioFullHTML(effectiveTemplate, profileData, effectiveConfig);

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

  const effectiveTemplate = pendingAiPreview ? pendingAiPreview.previewTemplateId : activeTemplate;
  const effectiveConfig = pendingAiPreview ? pendingAiPreview.previewConfig : customConfig;
  const previewFullHtml = TemplateRenderers.renderPortfolioFullHTML(effectiveTemplate, profileData, effectiveConfig);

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
            onClick={() => {
              setActiveTemplate(tpl.id);
              setCustomConfig(prev => {
                if (!prev.templateId) return prev;
                const copy = { ...prev };
                delete copy.templateId;
                return copy;
              });
            }}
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
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.45rem', marginBottom: 0 }}>
          Prompts and non-contact profile summary are processed by third-party AI services (phone, email, and date of birth are never sent).
        </p>

        {pendingAiPreview && (
          <div id="portfolio-ai-preview-banner" style={{ marginTop: '1rem', padding: '1rem', borderRadius: '10px', border: '1px solid var(--primary)', background: 'var(--bg-body)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <strong><i className="fa-solid fa-eye" style={{ color: 'var(--primary)' }} /> AI Design Preview</strong>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {Object.keys(pendingAiPreview.updates || {}).length > 0 && (
                  <button type="button" className="btn btn-primary btn-sm" id="portfolio-ai-apply-btn" onClick={applyAiPreview}>
                    <i className="fa-solid fa-check" /> Apply
                  </button>
                )}
                <button type="button" className="btn btn-secondary btn-sm" id="portfolio-ai-discard-btn" onClick={discardAiPreview}>
                  <i className="fa-solid fa-xmark" /> Discard
                </button>
              </div>
            </div>
            {pendingAiPreview.changes.length > 0 && (
              <div style={{ fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                <strong>Changed:</strong>
                <ul style={{ margin: '0.25rem 0 0 1.25rem', padding: 0 }}>
                  {pendingAiPreview.changes.map((c, idx) => <li key={idx}>{c}</li>)}
                </ul>
              </div>
            )}
            {pendingAiPreview.unsupported.length > 0 && (
              <div style={{ fontSize: '0.85rem', color: 'var(--warning)' }}>
                <strong>Could not apply:</strong>
                <ul style={{ margin: '0.25rem 0 0 1.25rem', padding: 0 }}>
                  {pendingAiPreview.unsupported.map((u, idx) => <li key={idx}>{u}</li>)}
                </ul>
              </div>
            )}
          </div>
        )}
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

        <div className={`preview-viewport ${previewMode}`} id="portfolio-preview-viewport">
          <iframe
            title="Portfolio Live Preview"
            sandbox="allow-popups allow-popups-to-escape-sandbox"
            srcDoc={previewFullHtml}
            style={{
              width: '100%',
              minHeight: '720px',
              border: 'none',
              borderRadius: '10px',
              background: 'transparent',
              display: 'block'
            }}
          />
        </div>
      </div>
    </>
  );
}
