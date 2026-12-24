import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { themeManager } from '../utils/themeManager';
import RubberSegment from './RubberSegment';

export default function CustomizeThemeDrawer() {
  const {
    config,
    savedThemes,
    isCustomizeOpen,
    closeCustomizeTheme,
    updateConfig,
    setThemeStyle,
    resetToDefault,
    saveCustomTheme,
    deleteCustomTheme,
    applySavedTheme
  } = useTheme();
  const { showToast } = useToast();

  const isPaper = config.themeStyle === 'paper';
  const isDark = config.mode === 'dark';

  const palette = isPaper
    ? (isDark
      ? { trackColor: '#1E222A', thumbColor: '#F4F1EA', textColor: '#F4F1EA', activeTextColor: '#181A1E' }
      : { trackColor: '#EFE9DC', thumbColor: '#171717', textColor: '#171717', activeTextColor: '#FDFAF4' })
    : (isDark
      ? { trackColor: '#27272a', thumbColor: '#fafafa', textColor: '#fafafa', activeTextColor: '#18181b' }
      : { trackColor: '#E2E8F0', thumbColor: '#0F172A', textColor: '#0F172A', activeTextColor: '#FFFFFF' });

  const handleImageSelected = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      showToast('Unsupported file format. Please upload JPG, PNG, or WEBP image.', 'error');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      showToast('Image file is too large. Please select an image under 8MB.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      updateConfig({ bgType: 'image', bgImage: ev.target.result });
      showToast('Background image applied.');
    };
    reader.readAsDataURL(file);
  };

  const handleVideoSelected = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validTypes = ['video/mp4', 'video/webm'];
    if (!validTypes.includes(file.type)) {
      showToast('Unsupported format. Please upload an MP4 or WebM video file.', 'error');
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      showToast('Video file is too large. Please upload a lightweight video under 20MB.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      updateConfig({ bgType: 'wallpaper', liveWallpaper: ev.target.result, liveWallpaperEnabled: true });
      showToast('Live video wallpaper applied.');
    };
    reader.readAsDataURL(file);
  };

  const promptSaveTheme = () => {
    const name = window.prompt('Enter a name for your custom theme:', 'My Theme ' + (savedThemes.length + 1));
    if (name) saveCustomTheme(name);
  };

  return (
    <div id="customize-drawer-container">
      <div id="customize-theme-drawer" className={`customize-drawer${isCustomizeOpen ? ' active' : ''}`}>
        <div className="customize-drawer-header">
          <div className="drawer-title-group">
            <i className="fa-solid fa-palette" style={{ color: 'var(--primary)', fontSize: '1.25rem' }} />
            <div>
              <h3>Customize Pathfolio</h3>
              <p className="drawer-subtitle">Personalize your workspace aesthetics in real-time</p>
            </div>
          </div>
          <button className="drawer-close-btn" onClick={closeCustomizeTheme} title="Close drawer">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <div className="customize-drawer-body">
          {/* 0. Theme Style Experience */}
          <div className="customize-section" style={{ background: 'rgba(185, 221, 240, 0.2)', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
            <label className="customize-label" style={{ fontWeight: 700 }}><i className="fa-solid fa-wand-magic-sparkles" /> Experience Mode</label>
            <RubberSegment
              {...palette}
              size="md"
              items={[
                { value: 'paper', label: '📜 Paper World' },
                { value: 'original', label: '💻 Normal Theme' }
              ]}
              value={isPaper ? 'paper' : 'original'}
              ariaLabel="Experience Mode"
              onChange={(val) => setThemeStyle(val)}
            />
            <p id="experience-mode-hint" style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.5rem', marginBottom: 0 }}>
              {isPaper ? '✨ Interactive hand-drawn sketchbook theme with 3D paper depth.' : 'Modern clean developer dashboard.'}
            </p>
          </div>

          {/* 1. Appearance */}
          <div className="customize-section">
            <label className="customize-label"><i className="fa-solid fa-sun-moon" /> Appearance</label>
            <RubberSegment
              {...palette}
              size="md"
              items={[
                { value: 'light', label: 'Light', iconClass: 'fa-solid fa-sun' },
                { value: 'dark', label: 'Dark', iconClass: 'fa-solid fa-moon' }
              ]}
              value={isDark ? 'dark' : 'light'}
              ariaLabel="Appearance Mode"
              onChange={(val) => updateConfig({ mode: val })}
            />
          </div>

          {/* 2. Background */}
          <div className="customize-section">
            <label className="customize-label"><i className="fa-solid fa-image" /> Background</label>
            <div className="mb-2">
              <RubberSegment
                {...palette}
                size="md"
                items={[
                  { value: 'default', label: 'Default' },
                  { value: 'image', label: 'Image' },
                  { value: 'wallpaper', label: 'Live Wallpaper' }
                ]}
                value={config.bgType || 'default'}
                ariaLabel="Background Mode"
                onChange={(val) => updateConfig({ bgType: val })}
              />
            </div>

            <div id="bg-media-upload-area">
              {config.bgType === 'image' && (
                <div className="media-upload-box">
                  {config.bgImage ? (
                    <>
                      <div className="media-preview-container">
                        <img src={config.bgImage} className="media-preview-img" alt="Background preview" />
                        <button className="btn btn-secondary btn-sm" onClick={() => { updateConfig({ bgImage: null, bgType: 'default' }); showToast('Background image removed.'); }}>
                          <i className="fa-solid fa-trash" /> Remove
                        </button>
                      </div>
                      <div className="form-group mt-2">
                        <label className="form-label" style={{ fontSize: '0.8rem' }}>Background Fit</label>
                        <RubberSegment
                          {...palette}
                          size="sm"
                          radius={8}
                          items={[
                            { value: 'cover', label: 'Cover' },
                            { value: 'contain', label: 'Contain' },
                            { value: 'center', label: 'Center' }
                          ]}
                          value={config.bgPosition || 'cover'}
                          ariaLabel="Background Fit"
                          onChange={(val) => updateConfig({ bgPosition: val })}
                        />
                      </div>
                    </>
                  ) : (
                    <label className="upload-dropzone">
                      <i className="fa-solid fa-cloud-arrow-up" style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '0.4rem' }} />
                      <strong style={{ fontSize: '0.9rem' }}>+ Add Background</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Supports JPG, PNG, WEBP (Max 8MB)</span>
                      <input type="file" accept="image/jpeg,image/png,image/webp" style={{ display: 'none' }} onChange={handleImageSelected} />
                    </label>
                  )}
                </div>
              )}

              {config.bgType === 'wallpaper' && (
                <div className="media-upload-box">
                  {config.liveWallpaper ? (
                    <div className="media-preview-container">
                      <video src={config.liveWallpaper} className="media-preview-img" muted loop autoPlay />
                      <div style={{ display: 'flex', gap: '0.5rem', width: '100%', marginTop: '0.5rem' }}>
                        <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => { updateConfig({ liveWallpaper: null, bgType: 'default' }); showToast('Live wallpaper removed.'); }}>
                          <i className="fa-solid fa-trash" /> Remove Video
                        </button>
                        <button
                          className={`btn ${config.liveWallpaperEnabled ? 'btn-outline' : 'btn-primary'} btn-sm`}
                          style={{ flex: 1 }}
                          onClick={() => updateConfig({ liveWallpaperEnabled: !config.liveWallpaperEnabled })}
                        >
                          {config.liveWallpaperEnabled ? 'Disable Live' : 'Enable Live'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <label className="upload-dropzone">
                      <i className="fa-solid fa-film" style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '0.4rem' }} />
                      <strong style={{ fontSize: '0.9rem' }}>+ Add Live Wallpaper</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Supports MP4, WebM (Max 20MB)</span>
                      <input type="file" accept="video/mp4,video/webm" style={{ display: 'none' }} onChange={handleVideoSelected} />
                    </label>
                  )}
                </div>
              )}
            </div>

            <div className="form-group mt-3 mb-1">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
                <span>Background Overlay</span>
                <strong id="overlay-val-text" style={{ color: 'var(--primary)' }}>{Math.round((config.overlayDarkness ?? 0.4) * 100)}%</strong>
              </div>
              <input
                type="range"
                className="theme-slider"
                min="0"
                max="0.9"
                step="0.05"
                value={config.overlayDarkness ?? 0.4}
                onChange={(e) => updateConfig({ overlayDarkness: parseFloat(e.target.value) })}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-subtle)', marginTop: '0.2rem' }}>
                <span>Light</span>
                <span>Dark</span>
              </div>
            </div>
          </div>

          {/* 3. Accent Color */}
          <div className="customize-section">
            <label className="customize-label"><i className="fa-solid fa-droplet" /> Accent Color</label>
            <div className="color-swatches-grid">
              {themeManager.presetAccentColors.map(c => (
                <button
                  key={c.hex}
                  className={`color-swatch${config.accentColor === c.hex ? ' active' : ''}`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                  onClick={() => updateConfig({ accentColor: c.hex })}
                >
                  {config.accentColor === c.hex && <i className="fa-solid fa-check" />}
                </button>
              ))}
              <label className="color-picker-wrapper" title="Custom Color Picker">
                <input type="color" value={config.accentColor} onChange={(e) => updateConfig({ accentColor: e.target.value })} />
                <i className="fa-solid fa-eye-dropper" style={{ fontSize: '0.85rem', color: 'var(--text-main)' }} />
              </label>
            </div>
          </div>

          {/* 4. Card Style */}
          <div className="customize-section">
            <label className="customize-label"><i className="fa-solid fa-layer-group" /> Card Style</label>
            <RubberSegment
              {...palette}
              size="sm"
              items={[
                { value: 'clean', label: 'Clean' },
                { value: 'elevated', label: 'Elevated' },
                { value: 'glass', label: 'Glass' },
                { value: 'transparent', label: 'Transparent' }
              ]}
              value={config.cardStyle || 'clean'}
              ariaLabel="Card Style"
              onChange={(val) => updateConfig({ cardStyle: val })}
            />
          </div>

          {/* Component Transparency */}
          <div className="customize-section">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="customize-label" style={{ marginBottom: 0 }}><i className="fa-solid fa-sliders" /> Component Transparency</label>
              <strong id="transparency-val-text" style={{ color: 'var(--primary)', fontSize: '0.85rem' }}>
                {Math.round((1 - (config.cardTransparency ?? 0.6)) * 100)}%
              </strong>
            </div>
            <input
              type="range"
              className="theme-slider"
              min="0.05"
              max="1.0"
              step="0.05"
              value={config.cardTransparency ?? 0.6}
              onChange={(e) => updateConfig({ cardTransparency: parseFloat(e.target.value) })}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-subtle)', marginTop: '0.1rem' }}>
              <span>100% Transparent</span>
              <span>Solid Opaque</span>
            </div>
          </div>

          {/* 5. Border Radius */}
          <div className="customize-section">
            <label className="customize-label"><i className="fa-solid fa-border-all" /> Border Radius</label>
            <RubberSegment
              {...palette}
              size="md"
              items={[
                { value: 'small', label: 'Small' },
                { value: 'medium', label: 'Medium' },
                { value: 'large', label: 'Large' }
              ]}
              value={config.borderRadius || 'medium'}
              ariaLabel="Border Radius"
              onChange={(val) => updateConfig({ borderRadius: val })}
            />
          </div>

          {/* 6. Animations */}
          <div className="customize-section">
            <label className="customize-label"><i className="fa-solid fa-wand-magic" /> Animations</label>
            <RubberSegment
              {...palette}
              size="md"
              items={[
                { value: 'off', label: 'Off' },
                { value: 'subtle', label: 'Subtle' },
                { value: 'smooth', label: 'Smooth' }
              ]}
              value={config.animations || 'subtle'}
              ariaLabel="Animations"
              onChange={(val) => updateConfig({ animations: val })}
            />
          </div>

          {/* 7. My Themes */}
          <div className="customize-section">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <label className="customize-label" style={{ marginBottom: 0 }}><i className="fa-solid fa-bookmark" /> My Themes</label>
              <button className="btn btn-outline btn-sm" onClick={promptSaveTheme}>
                <i className="fa-solid fa-plus" /> Save Current
              </button>
            </div>

            <div className="saved-themes-grid">
              {savedThemes.map(t => (
                <div key={t.id} className="saved-theme-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="theme-color-dot" style={{ backgroundColor: t.config.accentColor || '#6366f1' }} />
                    <strong style={{ fontSize: '0.85rem', textTransform: 'capitalize' }}>{t.name}</strong>
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', margin: '0.3rem 0' }}>
                    {t.config.mode} • {t.config.cardStyle}
                  </div>
                  <div style={{ display: 'flex', gap: '0.3rem', marginTop: '0.4rem' }}>
                    <button className="btn btn-primary btn-sm" style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem', flex: 1 }} onClick={() => applySavedTheme(t.id)}>
                      Apply
                    </button>
                    {!t.id.startsWith('theme-galaxy') && !t.id.startsWith('theme-emerald') && !t.id.startsWith('theme-sunset') && (
                      <button className="btn btn-secondary btn-sm" style={{ padding: '0.2rem 0.4rem', fontSize: '0.75rem' }} onClick={() => deleteCustomTheme(t.id)}>
                        <i className="fa-solid fa-trash" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="customize-drawer-footer">
          <button className="btn btn-secondary btn-block" onClick={resetToDefault}>
            <i className="fa-solid fa-rotate-left" /> Reset to Default
          </button>
          <button className="btn btn-primary btn-block" onClick={closeCustomizeTheme}>
            <i className="fa-solid fa-check" /> Done
          </button>
        </div>
      </div>
      <div id="customize-backdrop" className={`customize-backdrop${isCustomizeOpen ? ' active' : ''}`} onClick={closeCustomizeTheme} />
    </div>
  );
}
