import { ResumeTemplateRegistry } from './templateRegistry';
import { ResumeDataMapper } from './resumeDataMapper';

/**
 * Pathfolio Resume Template Renderers (All 18 Reactive Resume Layouts)
 *
 * Adapted from Reactive Resume (https://github.com/reactive-resume/reactive-resume)
 * MIT License — Copyright (c) 2026 Amruth Pillai
 *
 * Used identically by:
 * 1. Gallery miniature thumbnail previews
 * 2. Live A4 resume preview workspace
 * 3. Professional A4 PDF export
 */

export const ResumeTemplateRenderer = {
  SIDEBAR_SECTION_KEYS: new Set(['skills', 'education', 'certifications', 'achievements']),

  escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  formatHref(url, type = 'web') {
    if (!url) return '';
    const clean = String(url).trim();
    if (!clean) return '';
    if (type === 'email') return `mailto:${clean}`;
    if (type === 'phone') return `tel:${clean.replace(/[^+\d]/g, '')}`;
    if (/^https?:\/\//i.test(clean)) return clean;
    return `https://${clean}`;
  },

  displayUrl(url) {
    return String(url || '').replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
  },

  hexToRgba(hex, alpha = 0.1) {
    const clean = String(hex || '#2563eb').replace('#', '');
    const full = clean.length === 3
      ? clean.split('').map(c => c + c).join('')
      : clean.padEnd(6, '0').slice(0, 6);
    const num = parseInt(full, 16);
    if (Number.isNaN(num)) return `rgba(37, 99, 235, ${alpha})`;
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  },

  getInitials(name) {
    const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'PF';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  },

  getSpacingMetrics(customConfig = {}) {
    const spacing = customConfig.sectionSpacing || 'normal';
    const margin = customConfig.pageMargin || 'standard';
    const onePage = customConfig.layoutPreference === 'one-page';

    const sectionGap = spacing === 'compact' || onePage ? '10px' : spacing === 'relaxed' ? '20px' : '14px';
    const itemGap = spacing === 'compact' || onePage ? '6px' : spacing === 'relaxed' ? '12px' : '9px';
    const pad = margin === 'narrow' || onePage ? '10mm 11mm' : margin === 'wide' ? '18mm 18mm' : '14mm 15mm';

    return { sectionGap, itemGap, pad };
  },

  renderContactItems(basic = {}, options = {}) {
    const { separator = '', inverse = false } = options;
    const items = [];
    const e = this.escapeHtml.bind(this);

    if (basic.email) {
      items.push(`<a class="rr-contact-item" href="${e(this.formatHref(basic.email, 'email'))}"><i class="fa-solid fa-envelope"></i><span>${e(basic.email)}</span></a>`);
    }
    if (basic.phone) {
      items.push(`<a class="rr-contact-item" href="${e(this.formatHref(basic.phone, 'phone'))}"><i class="fa-solid fa-phone"></i><span>${e(basic.phone)}</span></a>`);
    }
    if (basic.location) {
      items.push(`<span class="rr-contact-item"><i class="fa-solid fa-location-dot"></i><span>${e(basic.location)}</span></span>`);
    }
    if (basic.github) {
      items.push(`<a class="rr-contact-item" href="${e(this.formatHref(basic.github))}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i><span>${e(this.displayUrl(basic.github))}</span></a>`);
    }
    if (basic.linkedin) {
      items.push(`<a class="rr-contact-item" href="${e(this.formatHref(basic.linkedin))}" target="_blank" rel="noopener"><i class="fa-brands fa-linkedin"></i><span>${e(this.displayUrl(basic.linkedin))}</span></a>`);
    }
    if (basic.website) {
      items.push(`<a class="rr-contact-item" href="${e(this.formatHref(basic.website))}" target="_blank" rel="noopener"><i class="fa-solid fa-globe"></i><span>${e(this.displayUrl(basic.website))}</span></a>`);
    }
    if (basic.leetcode) {
      items.push(`<a class="rr-contact-item" href="${e(this.formatHref(basic.leetcode))}" target="_blank" rel="noopener"><i class="fa-solid fa-code"></i><span>${e(this.displayUrl(basic.leetcode))}</span></a>`);
    }

    if (items.length === 0) return '';
    const sepHtml = separator ? `<span class="rr-contact-sep" style="${inverse ? 'opacity:0.65;' : ''}">${e(separator)}</span>` : '';
    return `<div class="rr-contact-list">${items.join(sepHtml)}</div>`;
  },

  renderSection(sectionKey, data, ctx) {
    const e = this.escapeHtml.bind(this);
    const basic = data.basicInfo || {};

    switch (sectionKey) {
      case 'summary': {
        if (!basic.summary) return '';
        return this.wrapSection('summary', 'Summary', `<p class="rr-summary-text">${e(basic.summary)}</p>`, ctx);
      }

      case 'experience': {
        const list = (data.experience || []).filter(exp => exp && (exp.role || exp.company || exp.description));
        if (!list.length) return '';
        const body = list.map(exp => {
          const dateStr = [exp.startDate, exp.endDate || (exp.startDate ? 'Present' : '')].filter(Boolean).join(' – ');
          return `
            <div class="rr-item">
              <div class="rr-item-row">
                <div class="rr-item-title">${e(exp.role)}${exp.company ? ` <span class="rr-item-org">— ${e(exp.company)}</span>` : ''}</div>
                ${dateStr ? `<div class="rr-item-date">${e(dateStr)}</div>` : ''}
              </div>
              ${exp.location ? `<div class="rr-item-meta">${e(exp.location)}</div>` : ''}
              ${exp.description ? `<div class="rr-item-desc">${e(exp.description)}</div>` : ''}
            </div>
          `;
        }).join('');
        return this.wrapSection('experience', 'Experience', body, ctx);
      }

      case 'projects': {
        const list = (data.projects || []).filter(proj => proj && (proj.name || proj.description));
        if (!list.length) return '';
        const body = list.map(proj => {
          const techs = (proj.technologies || []).filter(Boolean);
          const links = [];
          if (proj.githubUrl) {
            links.push(`<a class="rr-inline-link" href="${e(this.formatHref(proj.githubUrl))}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> Code</a>`);
          }
          if (proj.liveUrl) {
            links.push(`<a class="rr-inline-link" href="${e(this.formatHref(proj.liveUrl))}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live</a>`);
          }
          return `
            <div class="rr-item">
              <div class="rr-item-row">
                <div class="rr-item-title">${e(proj.name)}${proj.role ? ` <span class="rr-item-org">(${e(proj.role)})</span>` : ''}</div>
                ${links.length ? `<div class="rr-item-links">${links.join(' ')}</div>` : ''}
              </div>
              ${techs.length ? `<div class="rr-item-meta">${techs.map(t => e(t)).join(' · ')}</div>` : ''}
              ${proj.description ? `<div class="rr-item-desc">${e(proj.description)}</div>` : ''}
            </div>
          `;
        }).join('');
        return this.wrapSection('projects', 'Projects', body, ctx);
      }

      case 'education': {
        const list = (data.education || []).filter(edu => edu && (edu.institution || edu.degree || edu.branch));
        if (!list.length) return '';
        const body = list.map(edu => {
          const degreeLine = [edu.degree, edu.branch ? `in ${edu.branch}` : ''].filter(Boolean).join(' ');
          const dateStr = [edu.startYear, edu.endYear].filter(Boolean).join(' – ');
          return `
            <div class="rr-item">
              <div class="rr-item-row">
                <div class="rr-item-title">${e(edu.institution || degreeLine)}</div>
                ${dateStr ? `<div class="rr-item-date">${e(dateStr)}</div>` : ''}
              </div>
              ${edu.institution && degreeLine ? `<div class="rr-item-meta">${e(degreeLine)}${edu.cgpa ? ` · CGPA: ${e(edu.cgpa)}` : ''}</div>` : (edu.cgpa ? `<div class="rr-item-meta">CGPA: ${e(edu.cgpa)}</div>` : '')}
              ${edu.coursework ? `<div class="rr-item-desc">Coursework: ${e(edu.coursework)}</div>` : ''}
            </div>
          `;
        }).join('');
        return this.wrapSection('education', 'Education', body, ctx);
      }

      case 'skills': {
        const list = (data.skills || []).filter(Boolean);
        if (!list.length) return '';
        const isPill = ctx.skillStyle === 'pills';
        const body = isPill
          ? `<div class="rr-skills-pills">${list.map(sk => `<span class="rr-skill-pill">${e(sk)}</span>`).join('')}</div>`
          : `<div class="rr-skills-list">${list.map(sk => `<span class="rr-skill-item">${e(sk)}</span>`).join('')}</div>`;
        return this.wrapSection('skills', 'Skills', body, ctx);
      }

      case 'certifications': {
        const list = (data.certifications || []).filter(cert => cert && (cert.name || cert.issuingOrganization));
        if (!list.length) return '';
        const body = list.map(cert => `
          <div class="rr-item">
            <div class="rr-item-row">
              <div class="rr-item-title">${cert.credentialUrl ? `<a class="rr-inline-link" href="${e(this.formatHref(cert.credentialUrl))}" target="_blank" rel="noopener">${e(cert.name)}</a>` : e(cert.name)}</div>
              ${cert.date ? `<div class="rr-item-date">${e(cert.date)}</div>` : ''}
            </div>
            ${cert.issuingOrganization ? `<div class="rr-item-meta">${e(cert.issuingOrganization)}</div>` : ''}
          </div>
        `).join('');
        return this.wrapSection('certifications', 'Certifications', body, ctx);
      }

      case 'achievements': {
        const list = (data.achievements || []).filter(ach => ach && (ach.title || ach.description));
        if (!list.length) return '';
        const body = list.map(ach => `
          <div class="rr-item">
            <div class="rr-item-row">
              <div class="rr-item-title">${e(ach.title)}</div>
              ${ach.date ? `<div class="rr-item-date">${e(ach.date)}</div>` : ''}
            </div>
            ${ach.description ? `<div class="rr-item-desc">${e(ach.description)}</div>` : ''}
          </div>
        `).join('');
        return this.wrapSection('achievements', 'Achievements', body, ctx);
      }

      default:
        return '';
    }
  },

  wrapSection(key, title, bodyHtml, ctx) {
    return `
      <section class="rr-section rr-section-${key}" data-section="${key}">
        <h2 class="rr-section-heading">${this.escapeHtml(title)}</h2>
        <div class="rr-section-body">${bodyHtml}</div>
      </section>
    `;
  },

  renderHeaderBlock(basic = {}, options = {}) {
    const e = this.escapeHtml.bind(this);
    const {
      showMonogram = false,
      kickerFirst = false,
      contactSeparator = '',
      inverse = false,
      nameRule = false
    } = options;

    const nameHtml = basic.fullName ? `<h1 class="rr-name">${e(basic.fullName)}</h1>` : '';
    const headlineHtml = basic.headline ? `<div class="rr-headline">${e(basic.headline)}</div>` : '';
    const contactsHtml = this.renderContactItems(basic, { separator: contactSeparator, inverse });

    if (showMonogram) {
      return `
        <header class="rr-header rr-header-with-monogram">
          <div class="rr-header-identity">
            ${nameHtml}
            ${headlineHtml}
            ${contactsHtml}
          </div>
          <div class="rr-monogram">${e(this.getInitials(basic.fullName))}</div>
        </header>
      `;
    }

    if (kickerFirst) {
      return `
        <header class="rr-header">
          <div class="rr-header-identity">
            ${headlineHtml}
            ${nameHtml}
          </div>
          ${contactsHtml}
        </header>
      `;
    }

    return `
      <header class="rr-header">
        <div class="rr-header-identity">
          ${nameHtml}
          ${nameRule ? '<div class="rr-name-rule"></div>' : ''}
          ${headlineHtml}
        </div>
        ${contactsHtml}
      </header>
    `;
  },

  render(templateId, resumeData = {}, customConfig = {}, options = {}) {
    const meta = typeof ResumeTemplateRegistry !== 'undefined'
      ? ResumeTemplateRegistry.getById(templateId)
      : { id: 'onyx', columns: 1, sidebarSide: null, headerPlacement: 'full-width', defaultAccent: '#1e293b' };

    const id = meta.id;
    const accent = customConfig.accentColor || meta.defaultAccent || '#2563eb';
    const fontFamily = customConfig.fontFamily || customConfig.fontStyle || 'Inter, sans-serif';
    const fontSize = Number(customConfig.fontSize) || 11.5;
    const headingFontSize = Number(customConfig.headingFontSize) || 13;
    const { sectionGap, itemGap, pad } = this.getSpacingMetrics(customConfig);

    const tintLight = this.hexToRgba(accent, 0.08);
    const tintDark = this.hexToRgba(accent, 0.16);

    const hidden = new Set(Array.isArray(customConfig.hiddenSections) ? customConfig.hiddenSections : (options.hiddenSections || []));
    const defaultOrder = ['summary', 'experience', 'projects', 'education', 'skills', 'certifications', 'achievements'];
    const order = Array.isArray(options.sectionOrder) && options.sectionOrder.length
      ? options.sectionOrder
      : (Array.isArray(customConfig.sectionOrder) && customConfig.sectionOrder.length ? customConfig.sectionOrder : defaultOrder);

    const visibleSections = order.filter(sec => !hidden.has(sec));
    const basic = resumeData.basicInfo || {};

    const ctx = {
      templateId: id,
      accent,
      skillStyle: id === 'onyx' || id === 'ditto' || id === 'rhyhorn' || id === 'azurill' ? 'pills' : 'list'
    };

    const inlineVars = [
      `--rr-accent: ${accent}`,
      `--rr-accent-light: ${tintLight}`,
      `--rr-accent-dark: ${tintDark}`,
      `--rr-font: ${fontFamily}`,
      `--rr-font-size: ${fontSize}px`,
      `--rr-heading-size: ${headingFontSize}px`,
      `--rr-section-gap: ${sectionGap}`,
      `--rr-item-gap: ${itemGap}`,
      `--rr-page-pad: ${pad}`
    ].join('; ');

    let innerHtml = '';

    if (meta.columns === 1) {
      const headerHtml = this.renderHeaderBlock(basic, {
        showMonogram: id === 'meowth',
        kickerFirst: id === 'smeargle',
        contactSeparator: id === 'rhyhorn' ? '•' : '',
        nameRule: id === 'scizor'
      });
      const sectionsHtml = visibleSections.map(sec => this.renderSection(sec, resumeData, ctx)).join('');
      innerHtml = `${headerHtml}<div class="rr-main-col">${sectionsHtml}</div>`;
    } else {
      const sidebarKeys = visibleSections.filter(sec => this.SIDEBAR_SECTION_KEYS.has(sec));
      const mainKeys = visibleSections.filter(sec => !this.SIDEBAR_SECTION_KEYS.has(sec));

      const sidebarSectionsHtml = sidebarKeys.map(sec => this.renderSection(sec, resumeData, ctx)).join('');
      const mainSectionsHtml = mainKeys.map(sec => this.renderSection(sec, resumeData, ctx)).join('');

      if (meta.headerPlacement === 'full-width') {
        if (id === 'leafish') {
          const e = this.escapeHtml.bind(this);
          const headerHtml = `
            <header class="rr-header rr-leafish-header">
              <div class="rr-leafish-intro">
                ${basic.fullName ? `<h1 class="rr-name">${e(basic.fullName)}</h1>` : ''}
                ${basic.headline ? `<div class="rr-headline">${e(basic.headline)}</div>` : ''}
              </div>
              <div class="rr-leafish-contact-band">
                ${this.renderContactItems(basic)}
              </div>
            </header>
          `;
          innerHtml = `
            ${headerHtml}
            <div class="rr-two-col rr-sidebar-right">
              <div class="rr-main-col">${mainSectionsHtml}</div>
              <aside class="rr-sidebar-col">${sidebarSectionsHtml}</aside>
            </div>
          `;
        } else {
          // azurill, ditto
          const headerHtml = this.renderHeaderBlock(basic, { inverse: id === 'ditto' });
          innerHtml = `
            ${headerHtml}
            <div class="rr-two-col rr-sidebar-left">
              <aside class="rr-sidebar-col">${sidebarSectionsHtml}</aside>
              <div class="rr-main-col">${mainSectionsHtml}</div>
            </div>
          `;
        }
      } else if (meta.headerPlacement === 'main-only') {
        if (id === 'chikorita') {
          const headerHtml = this.renderHeaderBlock(basic);
          innerHtml = `
            <div class="rr-two-col rr-sidebar-right">
              <div class="rr-main-col">
                ${headerHtml}
                ${mainSectionsHtml}
              </div>
              <aside class="rr-sidebar-col rr-sidebar-solid">${sidebarSectionsHtml}</aside>
            </div>
          `;
        } else {
          // pikachu
          const headerHtml = this.renderHeaderBlock(basic);
          const badgeHtml = `<div class="rr-pikachu-badge">${this.escapeHtml(this.getInitials(basic.fullName))}</div>`;
          innerHtml = `
            <div class="rr-two-col rr-sidebar-left">
              <aside class="rr-sidebar-col">
                ${badgeHtml}
                ${sidebarSectionsHtml}
              </aside>
              <div class="rr-main-col">
                ${headerHtml}
                ${mainSectionsHtml}
              </div>
            </div>
          `;
        }
      } else {
        // sidebar-only header: ditgar, gengar, glalie
        const isInverseHeader = id === 'ditgar' || id === 'gengar';
        const headerHtml = this.renderHeaderBlock(basic, { inverse: isInverseHeader });
        innerHtml = `
          <div class="rr-two-col rr-sidebar-left">
            <aside class="rr-sidebar-col">
              <div class="rr-sidebar-header-box">${headerHtml}</div>
              <div class="rr-sidebar-sections">${sidebarSectionsHtml}</div>
            </aside>
            <div class="rr-main-col">${mainSectionsHtml}</div>
          </div>
        `;
      }
    }

    return `<div class="rr-doc rr-tpl-${id}" style="${inlineVars}">${innerHtml}</div>`;
  }
};
