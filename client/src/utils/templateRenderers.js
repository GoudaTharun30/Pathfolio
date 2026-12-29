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
    const headline = escapeHtml(customConfig.customHeroHeadline || basic.aboutMe || 'Full Stack Software Engineer & Solution Architect');
    const theme = customConfig.theme || 'dark';
    const accent = safeColor(customConfig.accentColor, '#6366f1');
    
    const skills = Array.isArray(profileData.skills) ? profileData.skills : ['JavaScript', 'React', 'Node.js', 'Express', 'MongoDB'];
    const projects = Array.isArray(profileData.projects) ? profileData.projects : [];
    const links = profileData.links || {};
    const emailHref = safeEmail(basic.email);

    const bgColor = theme === 'dark' ? '#0f172a' : theme === 'minimal' ? '#fafafa' : '#ffffff';
    const textColor = theme === 'dark' ? '#f8fafc' : '#1e293b';
    const cardBg = theme === 'dark' ? '#1e293b' : '#ffffff';

    return `
      <div class="portfolio-doc" style="background-color: ${bgColor}; color: ${textColor}; padding: 2rem; border-radius: 12px; font-family: Outfit, sans-serif;">
        <header style="text-align: center; padding: 2.5rem 1rem; background: linear-gradient(135deg, ${accent}22, transparent); border-radius: 12px; margin-bottom: 2rem;">
          <h1 style="font-size: 2.5rem; color: ${textColor}; margin-bottom: 0.5rem;">${name}</h1>
          <p style="font-size: 1.15rem; color: ${accent}; font-weight: 600; max-width: 650px; margin: 0 auto 1.5rem;">${headline}</p>
          <div style="display: flex; justify-content: center; gap: 1rem;">
            ${links.github ? `<a href="${escapeHtml(safeUrl(links.github))}" target="_blank" rel="noopener noreferrer" style="color: ${accent}; font-size: 1.25rem;"><i class="fa-brands fa-github"></i></a>` : ''}
            ${links.linkedin ? `<a href="${escapeHtml(safeUrl(links.linkedin))}" target="_blank" rel="noopener noreferrer" style="color: ${accent}; font-size: 1.25rem;"><i class="fa-brands fa-linkedin"></i></a>` : ''}
            ${emailHref ? `<a href="mailto:${escapeHtml(emailHref)}" style="color: ${accent}; font-size: 1.25rem;"><i class="fa-solid fa-envelope"></i></a>` : ''}
          </div>
        </header>

        ${customConfig.showSkillsSection !== false ? `
          <section style="margin-bottom: 2.5rem;">
            <h2 style="font-size: 1.5rem; color: ${textColor}; border-left: 4px solid ${accent}; padding-left: 0.75rem; margin-bottom: 1rem;">Technical Toolkit</h2>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
              ${skills.map(sk => `
                <span style="background: ${cardBg}; border: 1px solid ${accent}44; padding: 0.4rem 0.85rem; border-radius: 20px; font-size: 0.875rem; color: ${textColor}; font-weight: 500;">
                  ${escapeHtml(sk)}
                </span>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${customConfig.showProjectsSection !== false ? `
          <section style="margin-bottom: 2.5rem;">
            <h2 style="font-size: 1.5rem; color: ${textColor}; border-left: 4px solid ${accent}; padding-left: 0.75rem; margin-bottom: 1rem;">Featured Projects</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.25rem;">
              ${projects.length ? projects.map(p => `
                <div style="background: ${cardBg}; border: 1px solid ${accent}33; border-radius: 10px; padding: 1.25rem; display: flex; flex-direction: column;">
                  <h3 style="font-size: 1.15rem; color: ${textColor}; margin-bottom: 0.5rem;">${escapeHtml(p.name || '')}</h3>
                  <p style="font-size: 0.875rem; color: ${theme === 'dark' ? '#94a3b8' : '#64748b'}; margin-bottom: 1rem; flex: 1;">${escapeHtml(p.description || '')}</p>
                  <div style="display: flex; gap: 0.4rem; flex-wrap: wrap; margin-bottom: 1rem;">
                    ${(p.technologies || []).map(t => `<span style="font-size: 0.75rem; background: ${accent}15; color: ${accent}; padding: 0.15rem 0.5rem; border-radius: 4px;">${escapeHtml(t)}</span>`).join('')}
                  </div>
                  <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
                    ${p.githubUrl ? `<a href="${escapeHtml(safeUrl(p.githubUrl))}" target="_blank" rel="noopener noreferrer" style="color: ${accent}; font-size: 0.85rem; font-weight: 600;"><i class="fa-brands fa-github"></i> View Code</a>` : ''}
                    ${p.liveUrl ? `<a href="${escapeHtml(safeUrl(p.liveUrl))}" target="_blank" rel="noopener noreferrer" style="color: ${accent}; font-size: 0.85rem; font-weight: 600;"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>` : ''}
                  </div>
                </div>
              `).join('') : `
                <div style="color: ${theme === 'dark' ? '#94a3b8' : '#64748b'}; font-style: italic;">No projects added to profile yet. Mark recommended projects completed to feature them here!</div>
              `}
            </div>
          </section>
        ` : ''}
      </div>
    `;
  }
};
