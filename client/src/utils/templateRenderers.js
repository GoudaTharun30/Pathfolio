import { escapeHtml, safeUrl, safeColor, safeFontFamily, safeEmail } from './escapeHtml.js';

/**
 * Template Renderers for Resume and Portfolio Preview & Export
 */

export const TemplateRenderers = {
  renderResumeHTML(templateId = 'onyx', profileData = {}, customConfig = {}) {
    if (typeof ResumeTemplateRenderer !== 'undefined' && typeof ResumeDataMapper !== 'undefined') {
      const normalized = ResumeDataMapper.hydrate(profileData?.basicInfo ? profileData : null, profileData);
      return ResumeTemplateRenderer.render(templateId, normalized, customConfig);
    }
    const basic = profileData.basicInfo || {};
    const name = escapeHtml(basic.fullName || 'Your Full Name');
    const email = escapeHtml(basic.email || 'developer@example.com');
    const phone = escapeHtml(basic.phone || '+1 (555) 000-0000');
    const location = escapeHtml(basic.location || 'San Francisco, CA');
    const about = escapeHtml(basic.aboutMe || 'Passionate engineer dedicated to building scalable systems.');

    const education = Array.isArray(profileData.education) ? profileData.education : [];
    const skills = Array.isArray(profileData.skills) ? profileData.skills : ['JavaScript', 'HTML5', 'CSS3', 'Node.js', 'React'];
    const experience = Array.isArray(profileData.experience) ? profileData.experience : [];
    const projects = Array.isArray(profileData.projects) ? profileData.projects : [];
    const links = profileData.links || {};

    const fontStyle = safeFontFamily(customConfig.fontStyle, 'Inter, sans-serif');
    const accentColor = safeColor(customConfig.accentColor, '#1e293b');

    return `
      <div class="resume-doc" style="font-family: ${fontStyle}; color: #1e293b;">
        <header class="resume-header" style="border-bottom: 2px solid ${accentColor};">
          <h1 style="color: ${accentColor}; margin: 0;">${name}</h1>
          <div class="resume-contact-line" style="margin-top: 0.5rem;">
            <span><i class="fa-solid fa-envelope"></i> ${email}</span>
            ${basic.phone ? `<span><i class="fa-solid fa-phone"></i> ${phone}</span>` : ''}
            ${basic.location ? `<span><i class="fa-solid fa-location-dot"></i> ${location}</span>` : ''}
            ${links.github ? `<span><i class="fa-brands fa-github"></i> ${escapeHtml(links.github)}</span>` : ''}
            ${links.linkedin ? `<span><i class="fa-brands fa-linkedin"></i> ${escapeHtml(links.linkedin)}</span>` : ''}
          </div>
        </header>

        <section class="resume-section">
          <h2 class="resume-section-title" style="color: ${accentColor}; border-bottom-color: ${accentColor};">Professional Summary</h2>
          <p style="font-size: 0.95rem; color: #334155;">${about}</p>
        </section>

        <section class="resume-section">
          <h2 class="resume-section-title" style="color: ${accentColor}; border-bottom-color: ${accentColor};">Technical Skills</h2>
          <div class="skill-tags-flex">
            ${skills.map(sk => `<span class="skill-tag-item">${escapeHtml(sk)}</span>`).join('')}
          </div>
        </section>

        ${projects.length ? `
          <section class="resume-section">
            <h2 class="resume-section-title" style="color: ${accentColor}; border-bottom-color: ${accentColor};">Featured Projects</h2>
            ${projects.map(p => `
              <div class="resume-item">
                <div class="resume-item-header">
                  <span>${escapeHtml(p.name || '')} ${p.role ? `(${escapeHtml(p.role)})` : ''}</span>
                  <span style="font-size: 0.85rem; color: #64748b;">${(p.technologies || []).map(t => escapeHtml(t)).join(', ')}</span>
                </div>
                <div class="resume-item-sub">${escapeHtml(p.description || '')}</div>
                ${p.githubUrl ? `<div style="font-size: 0.8rem; color: #475569;">GitHub: ${escapeHtml(p.githubUrl)}</div>` : ''}
                ${p.liveUrl ? `<div style="font-size: 0.8rem; color: #475569;">Live: ${escapeHtml(p.liveUrl)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${experience.length ? `
          <section class="resume-section">
            <h2 class="resume-section-title" style="color: ${accentColor}; border-bottom-color: ${accentColor};">Work Experience</h2>
            ${experience.map(exp => `
              <div class="resume-item">
                <div class="resume-item-header">
                  <span>${escapeHtml(exp.role || '')} — ${escapeHtml(exp.company || '')}</span>
                  <span style="font-size: 0.85rem; color: #64748b;">${escapeHtml(exp.startDate || '')} - ${escapeHtml(exp.endDate || 'Present')}</span>
                </div>
                <div class="resume-item-sub">${escapeHtml(exp.description || '')}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${education.length ? `
          <section class="resume-section">
            <h2 class="resume-section-title" style="color: ${accentColor}; border-bottom-color: ${accentColor};">Education</h2>
            ${education.map(edu => `
              <div class="resume-item">
                <div class="resume-item-header">
                  <span>${escapeHtml(edu.degree || '')} ${edu.branch ? `in ${escapeHtml(edu.branch)}` : ''}</span>
                  <span style="font-size: 0.85rem; color: #64748b;">${escapeHtml(edu.startYear || '')} - ${escapeHtml(edu.endYear || '')}</span>
                </div>
                <div class="resume-item-sub">${escapeHtml(edu.institution || '')} ${edu.cgpa ? `| CGPA/Score: ${escapeHtml(edu.cgpa)}` : ''}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}
      </div>
    `;
  },

  renderPortfolioHTML(templateId = 'developer', profileData = {}, customConfig = {}) {
    const basic = profileData.basicInfo || {};
    const name = escapeHtml(basic.fullName || 'Alex Rivers');
    const headline = escapeHtml(
      customConfig.customHeroHeadline || basic.aboutMe || 'Full Stack Software Engineer & Solution Architect'
    );
    const bioSnippet = escapeHtml(
      customConfig.customBioSnippet || basic.aboutMe || 'Building reliable, user-focused software with clean architecture.'
    );

    const allowedTemplates = new Set(['developer', 'modern', 'minimal', 'classic', 'professional']);
    const effectiveTemplate = allowedTemplates.has(customConfig.templateId)
      ? customConfig.templateId
      : (allowedTemplates.has(templateId) ? templateId : 'developer');

    const defaultThemeByTemplate = {
      developer: 'dark',
      modern: 'dark',
      minimal: 'minimal',
      classic: 'light',
      professional: 'light'
    };
    const rawTheme = customConfig.theme || defaultThemeByTemplate[effectiveTemplate] || 'dark';
    const theme = ['dark', 'light', 'minimal'].includes(rawTheme) ? rawTheme : 'dark';

    const layout = ['modern', 'grid', 'sidebar'].includes(customConfig.layout) ? customConfig.layout : 'modern';
    const accent = safeColor(customConfig.accentColor, '#6366f1');
    const fontFamily = safeFontFamily(
      customConfig.typography,
      effectiveTemplate === 'classic'
        ? 'Merriweather, Georgia, serif'
        : effectiveTemplate === 'developer'
          ? 'JetBrains Mono, Inter, sans-serif'
          : 'Outfit, Inter, sans-serif'
    );

    const skills = Array.isArray(profileData.skills) ? profileData.skills : [];
    const projects = Array.isArray(profileData.projects) ? profileData.projects : [];
    const experience = Array.isArray(profileData.experience) ? profileData.experience : [];
    const education = Array.isArray(profileData.education) ? profileData.education : [];
    const links = profileData.links || {};
    const emailHref = safeEmail(basic.email);
    const locationText = escapeHtml(basic.location || '');

    const palette = theme === 'dark'
      ? {
          bg: '#0f172a',
          text: '#f8fafc',
          muted: '#94a3b8',
          cardBg: '#1e293b',
          border: 'rgba(148, 163, 184, 0.2)',
          shadow: '0 8px 24px rgba(0, 0, 0, 0.28)'
        }
      : theme === 'minimal'
        ? {
            bg: '#ffffff',
            text: '#18181b',
            muted: '#52525b',
            cardBg: 'transparent',
            border: '#e4e4e7',
            shadow: 'none'
          }
        : {
            bg: '#f8fafc',
            text: '#0f172a',
            muted: '#475569',
            cardBg: '#ffffff',
            border: '#e2e8f0',
            shadow: '0 4px 16px rgba(15, 23, 42, 0.06)'
          };

    const templateStyles = {
      developer: {
        radius: '6px',
        heroBg: theme === 'dark' ? '#020617' : palette.cardBg,
        heroBorder: `1px solid ${accent}66`,
        headingStyle: `border-left: 4px solid ${accent}; padding-left: 0.75rem; font-family: JetBrains Mono, monospace;`,
        badgeHtml: `<div style="display:inline-block; font-family: JetBrains Mono, monospace; font-size:0.75rem; color:${accent}; border:1px solid ${accent}55; padding:0.2rem 0.6rem; border-radius:4px; margin-bottom:0.75rem;">&gt;_ developer.portfolio()</div>`
      },
      modern: {
        radius: '16px',
        heroBg: `linear-gradient(135deg, ${accent}24, transparent)`,
        heroBorder: `1px solid ${accent}33`,
        headingStyle: `border-left: 4px solid ${accent}; padding-left: 0.75rem;`,
        badgeHtml: ''
      },
      minimal: {
        radius: '4px',
        heroBg: 'transparent',
        heroBorder: `none; border-bottom: 1px solid ${palette.border}`,
        headingStyle: `text-transform: uppercase; letter-spacing: 0.08em; font-size: 0.95rem; color: ${palette.muted}; border-bottom: 1px solid ${palette.border}; padding-bottom: 0.4rem;`,
        badgeHtml: ''
      },
      classic: {
        radius: '4px',
        heroBg: palette.cardBg,
        heroBorder: `2px double ${accent}66`,
        headingStyle: `text-align: center; border-bottom: 2px solid ${accent}; padding-bottom: 0.4rem;`,
        badgeHtml: ''
      },
      professional: {
        radius: '10px',
        heroBg: palette.cardBg,
        heroBorder: `1px solid ${palette.border}; border-top: 5px solid ${accent}`,
        headingStyle: `border-bottom: 1px solid ${palette.border}; padding-bottom: 0.4rem; color: ${accent};`,
        badgeHtml: `<div style="font-size:0.75rem; text-transform:uppercase; letter-spacing:0.1em; color:${accent}; font-weight:700; margin-bottom:0.5rem;">Executive Profile</div>`
      }
    }[effectiveTemplate];

    const defaultOrder = ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];
    const rawOrder = Array.isArray(customConfig.sectionOrder) && customConfig.sectionOrder.length
      ? customConfig.sectionOrder
      : defaultOrder;
    const sectionOrder = [...new Set([...rawOrder, ...defaultOrder])];

    const renderSection = (key) => {
      if (key === 'hero') {
        if (customConfig.showHeroSection === false) return '';
        const align = effectiveTemplate === 'developer' || effectiveTemplate === 'professional' ? 'left' : 'center';
        return `
          <header data-section="hero" style="text-align: ${align}; padding: 2.25rem 1.5rem; background: ${templateStyles.heroBg}; border: ${templateStyles.heroBorder}; border-radius: ${templateStyles.radius}; margin-bottom: 2rem; box-shadow: ${palette.shadow};">
            ${templateStyles.badgeHtml}
            <h1 style="font-size: 2.35rem; color: ${palette.text}; margin: 0 0 0.5rem;">${name}</h1>
            <p style="font-size: 1.1rem; color: ${accent}; font-weight: 600; max-width: 680px; margin: ${align === 'center' ? '0 auto 1.25rem' : '0 0 1.25rem'};">${headline}</p>
            ${locationText ? `<div style="font-size: 0.875rem; color: ${palette.muted}; margin-bottom: 1rem;"><i class="fa-solid fa-location-dot"></i> ${locationText}</div>` : ''}
            <div style="display: flex; justify-content: ${align === 'center' ? 'center' : 'flex-start'}; gap: 1rem;">
              ${links.github ? `<a href="${escapeHtml(safeUrl(links.github))}" target="_blank" rel="noopener noreferrer" style="color: ${accent}; font-size: 1.25rem;"><i class="fa-brands fa-github"></i></a>` : ''}
              ${links.linkedin ? `<a href="${escapeHtml(safeUrl(links.linkedin))}" target="_blank" rel="noopener noreferrer" style="color: ${accent}; font-size: 1.25rem;"><i class="fa-brands fa-linkedin"></i></a>` : ''}
              ${emailHref ? `<a href="mailto:${escapeHtml(emailHref)}" style="color: ${accent}; font-size: 1.25rem;"><i class="fa-solid fa-envelope"></i></a>` : ''}
            </div>
          </header>
        `;
      }

      if (key === 'about') {
        return `
          <section data-section="about" style="margin-bottom: 2rem;">
            <h2 style="font-size: 1.35rem; color: ${palette.text}; ${templateStyles.headingStyle} margin: 0 0 1rem;">About</h2>
            <div style="background: ${palette.cardBg}; border: 1px solid ${palette.border}; border-radius: ${templateStyles.radius}; padding: 1.25rem; box-shadow: ${palette.shadow}; color: ${palette.muted}; line-height: 1.65;">
              ${bioSnippet}
            </div>
          </section>
        `;
      }

      if (key === 'skills') {
        if (customConfig.showSkillsSection === false) return '';
        return `
          <section data-section="skills" style="margin-bottom: 2rem;">
            <h2 style="font-size: 1.35rem; color: ${palette.text}; ${templateStyles.headingStyle} margin: 0 0 1rem;">Technical Toolkit</h2>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
              ${skills.length ? skills.map(sk => `
                <span style="background: ${palette.cardBg}; border: 1px solid ${accent}44; padding: 0.4rem 0.85rem; border-radius: ${effectiveTemplate === 'minimal' ? '4px' : '20px'}; font-size: 0.875rem; color: ${palette.text}; font-weight: 500;">
                  ${escapeHtml(sk)}
                </span>
              `).join('') : `<span style="color: ${palette.muted}; font-style: italic;">No skills added yet.</span>`}
            </div>
          </section>
        `;
      }

      if (key === 'projects') {
        if (customConfig.showProjectsSection === false) return '';
        return `
          <section data-section="projects" style="margin-bottom: 2rem;">
            <h2 style="font-size: 1.35rem; color: ${palette.text}; ${templateStyles.headingStyle} margin: 0 0 1rem;">Featured Projects</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem;">
              ${projects.length ? projects.map(p => `
                <div style="background: ${palette.cardBg}; border: 1px solid ${palette.border}; border-radius: ${templateStyles.radius}; padding: 1.25rem; display: flex; flex-direction: column; box-shadow: ${palette.shadow};">
                  <h3 style="font-size: 1.1rem; color: ${palette.text}; margin: 0 0 0.5rem;">${escapeHtml(p.name || '')}</h3>
                  <p style="font-size: 0.875rem; color: ${palette.muted}; margin: 0 0 1rem; flex: 1; line-height: 1.5;">${escapeHtml(p.description || '')}</p>
                  <div style="display: flex; gap: 0.4rem; flex-wrap: wrap; margin-bottom: 1rem;">
                    ${(p.technologies || []).map(t => `<span style="font-size: 0.75rem; background: ${accent}15; color: ${accent}; padding: 0.15rem 0.5rem; border-radius: 4px;">${escapeHtml(t)}</span>`).join('')}
                  </div>
                  <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
                    ${p.githubUrl ? `<a href="${escapeHtml(safeUrl(p.githubUrl))}" target="_blank" rel="noopener noreferrer" style="color: ${accent}; font-size: 0.85rem; font-weight: 600; text-decoration: none;"><i class="fa-brands fa-github"></i> View Code</a>` : ''}
                    ${p.liveUrl ? `<a href="${escapeHtml(safeUrl(p.liveUrl))}" target="_blank" rel="noopener noreferrer" style="color: ${accent}; font-size: 0.85rem; font-weight: 600; text-decoration: none;"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>` : ''}
                  </div>
                </div>
              `).join('') : `
                <div style="color: ${palette.muted}; font-style: italic;">No projects added to profile yet. Mark recommended projects completed to feature them here!</div>
              `}
            </div>
          </section>
        `;
      }

      if (key === 'experience') {
        if (customConfig.showExperienceSection === false) return '';
        return `
          <section data-section="experience" style="margin-bottom: 2rem;">
            <h2 style="font-size: 1.35rem; color: ${palette.text}; ${templateStyles.headingStyle} margin: 0 0 1rem;">Experience</h2>
            <div style="display: flex; flex-direction: column; gap: 1rem;">
              ${experience.length ? experience.map(exp => `
                <div style="background: ${palette.cardBg}; border: 1px solid ${palette.border}; border-radius: ${templateStyles.radius}; padding: 1.15rem; box-shadow: ${palette.shadow};">
                  <div style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.4rem;">
                    <strong style="color: ${palette.text};">${escapeHtml(exp.role || '')}${exp.company ? ` — ${escapeHtml(exp.company)}` : ''}</strong>
                    <span style="font-size: 0.825rem; color: ${accent}; font-weight: 600;">${escapeHtml(exp.startDate || '')}${exp.startDate || exp.endDate ? ` – ${escapeHtml(exp.endDate || 'Present')}` : ''}</span>
                  </div>
                  ${exp.description ? `<p style="margin: 0; font-size: 0.875rem; color: ${palette.muted}; line-height: 1.55;">${escapeHtml(exp.description)}</p>` : ''}
                </div>
              `).join('') : `<div style="color: ${palette.muted}; font-style: italic;">No experience entries added yet.</div>`}
            </div>
          </section>
        `;
      }

      if (key === 'education') {
        if (customConfig.showEducationSection === false) return '';
        return `
          <section data-section="education" style="margin-bottom: 2rem;">
            <h2 style="font-size: 1.35rem; color: ${palette.text}; ${templateStyles.headingStyle} margin: 0 0 1rem;">Education</h2>
            <div style="display: flex; flex-direction: column; gap: 1rem;">
              ${education.length ? education.map(edu => `
                <div style="background: ${palette.cardBg}; border: 1px solid ${palette.border}; border-radius: ${templateStyles.radius}; padding: 1.15rem; box-shadow: ${palette.shadow};">
                  <div style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem;">
                    <strong style="color: ${palette.text};">${escapeHtml(edu.degree || '')}${edu.branch ? ` in ${escapeHtml(edu.branch)}` : ''}</strong>
                    <span style="font-size: 0.825rem; color: ${accent}; font-weight: 600;">${escapeHtml(edu.startYear || '')}${edu.startYear || edu.endYear ? ` – ${escapeHtml(edu.endYear || '')}` : ''}</span>
                  </div>
                  <div style="font-size: 0.875rem; color: ${palette.muted}; margin-top: 0.25rem;">
                    ${escapeHtml(edu.institution || '')}${edu.cgpa ? ` • CGPA/Score: ${escapeHtml(edu.cgpa)}` : ''}
                  </div>
                </div>
              `).join('') : `<div style="color: ${palette.muted}; font-style: italic;">No education entries added yet.</div>`}
            </div>
          </section>
        `;
      }

      if (key === 'contact') {
        if (customConfig.showContactSection === false) return '';
        return `
          <section data-section="contact" style="margin-bottom: 1rem;">
            <h2 style="font-size: 1.35rem; color: ${palette.text}; ${templateStyles.headingStyle} margin: 0 0 1rem;">Contact</h2>
            <div style="background: ${palette.cardBg}; border: 1px solid ${palette.border}; border-radius: ${templateStyles.radius}; padding: 1.25rem; display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; box-shadow: ${palette.shadow};">
              ${emailHref ? `<a href="mailto:${escapeHtml(emailHref)}" style="color: ${accent}; text-decoration: none; font-weight: 600;"><i class="fa-solid fa-envelope"></i> ${escapeHtml(emailHref)}</a>` : ''}
              ${links.github ? `<a href="${escapeHtml(safeUrl(links.github))}" target="_blank" rel="noopener noreferrer" style="color: ${accent}; text-decoration: none; font-weight: 600;"><i class="fa-brands fa-github"></i> GitHub</a>` : ''}
              ${links.linkedin ? `<a href="${escapeHtml(safeUrl(links.linkedin))}" target="_blank" rel="noopener noreferrer" style="color: ${accent}; text-decoration: none; font-weight: 600;"><i class="fa-brands fa-linkedin"></i> LinkedIn</a>` : ''}
              ${!emailHref && !links.github && !links.linkedin ? `<span style="color: ${palette.muted}; font-style: italic;">Add email or social links in your Profile to display contact options.</span>` : ''}
            </div>
          </section>
        `;
      }

      return '';
    };

    const renderedSections = sectionOrder.map(renderSection).filter(Boolean);
    let bodyHtml = '';

    if (layout === 'sidebar') {
      const sidebarKeys = new Set(['hero', 'about', 'skills', 'contact']);
      const sideHtml = sectionOrder.filter(k => sidebarKeys.has(k)).map(renderSection).filter(Boolean).join('');
      const mainHtml = sectionOrder.filter(k => !sidebarKeys.has(k)).map(renderSection).filter(Boolean).join('');
      bodyHtml = `
        <div style="display: grid; grid-template-columns: minmax(240px, 320px) 1fr; gap: 2rem; align-items: start;">
          <aside>${sideHtml}</aside>
          <main>${mainHtml}</main>
        </div>
      `;
    } else if (layout === 'grid') {
      const heroHtml = sectionOrder.includes('hero') ? renderSection('hero') : '';
      const restHtml = sectionOrder.filter(k => k !== 'hero').map(renderSection).filter(Boolean).join('');
      bodyHtml = `
        ${heroHtml}
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; align-items: start;">
          ${restHtml}
        </div>
      `;
    } else {
      bodyHtml = renderedSections.join('');
    }

    return `
      <div class="portfolio-doc" data-template="${escapeHtml(effectiveTemplate)}" data-theme="${escapeHtml(theme)}" data-layout="${escapeHtml(layout)}" style="background-color: ${palette.bg}; color: ${palette.text}; padding: 2rem; min-height: 100vh; box-sizing: border-box; font-family: ${fontFamily};">
        <div style="max-width: 1040px; margin: 0 auto;">
          ${bodyHtml}
        </div>
      </div>
    `;
  },

  renderPortfolioFullHTML(templateId = 'developer', profileData = {}, customConfig = {}) {
    const basic = profileData.basicInfo || {};
    const content = this.renderPortfolioHTML(templateId, profileData, customConfig);
    const rawTheme = customConfig.theme || (templateId === 'minimal' ? 'minimal' : templateId === 'classic' || templateId === 'professional' ? 'light' : 'dark');
    const bodyBg = rawTheme === 'dark' ? '#0f172a' : rawTheme === 'minimal' ? '#ffffff' : '#f8fafc';
    const fontFamily = safeFontFamily(customConfig.typography, 'Outfit, Inter, sans-serif');

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(basic.fullName || 'Portfolio')} — Personal Showcase</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&family=Merriweather:wght@400;700&family=Outfit:wght@400;600;700&family=Roboto:wght@400;500;700&display=swap">
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 0; font-family: ${fontFamily}; background: ${bodyBg}; }
  </style>
</head>
<body>
  ${content}
</body>
</html>`;
  }
};
