/**
 * Mock AI Provider (used ONLY when AI_PROVIDER=mock)
 */

const generateCareerChatResponse = (userPrompt, userContext) => {
  const promptLower = (userPrompt || '').toLowerCase();
  const name = userContext?.fullName || 'friend';
  const role = userContext?.activeRoadmapTitle || 'Software Engineer';
  const hasSkills = Array.isArray(userContext?.skills) && userContext.skills.length > 0;
  const skillsText = hasSkills
    ? `**${userContext.skills.join(', ')}**`
    : 'no skills listed on your profile yet (add your skills in **Profile** for more tailored advice)';

  if (promptLower.includes('next') || promptLower.includes('learn') || promptLower.includes('what should i')) {
    return `Hi ${name}! Based on your current roadmap (**${role}**) and ${skillsText}, here is your next step:

1. **Master Core Fundamentals**: Strengthen your depth in asynchronous programming and REST APIs.
2. **Build a Key Project**: Check your **Project Recommendations** tab for a hands-on project.
3. **Practice DSA**: Solve 2-3 array and string manipulation problems daily to prepare for technical interviews.
4. **Update Portfolio**: Keep your latest projects updated in your **Portfolio Builder**!`;
  }

  if (promptLower.includes('resume') || promptLower.includes('cv')) {
    return `To make your **${role}** resume stand out:
- Highlight concrete outcomes in your existing projects and experience.
- Surface your key technologies (${skillsText}) in a dedicated Skills section.
- Use the **Resume Builder** ATS assistant to refine phrasing without inventing facts.`;
  }

  if (promptLower.includes('interview') || promptLower.includes('prepare')) {
    return `For technical interviews in **${role}**:
1. Focus on core concepts: Data Structures, System Architecture, and Object-Oriented Principles.
2. Be prepared to explain your project architecture and trade-offs.
3. Check the **Learning Planner** for dedicated Interview Preparation checklists!`;
  }

  return `Great question! As you progress along the **${role}** path (${skillsText}), keep focusing on hands-on project building and structured learning.`;
};

const generatePortfolioConfig = (description = '', currentConfig = {}) => {
  const desc = description.toLowerCase();
  const updates = {};
  const changes = [];
  const unsupported = [];

  if (desc.includes('light')) {
    updates.theme = 'light';
    changes.push('Switched portfolio theme to light');
  } else if (desc.includes('minimal')) {
    updates.theme = 'minimal';
    changes.push('Switched portfolio theme to minimal');
  } else if (desc.includes('dark')) {
    updates.theme = 'dark';
    changes.push('Switched portfolio theme to dark');
  }

  if (desc.includes('grid')) {
    updates.layout = 'grid';
    changes.push('Changed layout to grid');
  } else if (desc.includes('sidebar')) {
    updates.layout = 'sidebar';
    changes.push('Changed layout to sidebar');
  }

  if (desc.includes('green') || desc.includes('emerald')) {
    updates.accentColor = '#10b981';
    changes.push('Set accent color to green (#10b981)');
  } else if (desc.includes('purple') || desc.includes('violet')) {
    updates.accentColor = '#8b5cf6';
    changes.push('Set accent color to purple (#8b5cf6)');
  } else if (desc.includes('blue')) {
    updates.accentColor = '#3b82f6';
    changes.push('Set accent color to blue (#3b82f6)');
  } else if (desc.includes('red') || desc.includes('rose')) {
    updates.accentColor = '#ef4444';
    changes.push('Set accent color to red (#ef4444)');
  }

  if (desc.includes('serif')) {
    updates.typography = 'Merriweather, Georgia, serif';
    changes.push('Updated typography to serif');
  } else if (desc.includes('mono')) {
    updates.typography = 'JetBrains Mono, monospace';
    changes.push('Updated typography to monospace');
  }

  if (desc.includes('hide education')) {
    updates.showEducationSection = false;
    changes.push('Hid Education section');
  }
  if (desc.includes('hide experience')) {
    updates.showExperienceSection = false;
    changes.push('Hid Experience section');
  }
  if (desc.includes('hide skills')) {
    updates.showSkillsSection = false;
    changes.push('Hid Skills section');
  }
  if (desc.includes('hide projects')) {
    updates.showProjectsSection = false;
    changes.push('Hid Projects section');
  }
  if (desc.includes('hide contact')) {
    updates.showContactSection = false;
    changes.push('Hid Contact section');
  }

  if (desc.includes('projects first')) {
    updates.sectionOrder = ['hero', 'projects', 'about', 'skills', 'experience', 'education', 'contact'];
    changes.push('Reordered sections to show Projects first');
  }

  if (desc.includes('video') || desc.includes('animation') || desc.includes('3d')) {
    unsupported.push('Custom video embeds or 3D/JS animations are not supported in portfolio config.');
  }

  return JSON.stringify({ updates, changes, unsupported });
};

const generateResumeConfig = (description = '') => {
  const desc = description.toLowerCase();
  const isAts = desc.includes('ats') || desc.includes('fresher') || desc.includes('clean') || desc.includes('one-page') || desc.includes('one page');
  const isBackend = desc.includes('backend') || desc.includes('database') || desc.includes('cloud') || desc.includes('devops');
  const isProjectsFirst = desc.includes('project') || desc.includes('fresher') || desc.includes('academic');
  const isTwoCol = desc.includes('two column') || desc.includes('sidebar') || desc.includes('creative') || desc.includes('modern');

  let templateId = 'onyx';
  if (isTwoCol) {
    templateId = desc.includes('creative') ? 'azurill' : desc.includes('dark') || desc.includes('bold') ? 'gengar' : 'ditto';
  } else if (isAts) {
    templateId = desc.includes('classic') || desc.includes('executive') ? 'persian' : desc.includes('minimal') ? 'bronzor' : 'onyx';
  } else if (desc.includes('card') || desc.includes('boxed')) {
    templateId = 'lapras';
  } else if (desc.includes('editorial')) {
    templateId = 'smeargle';
  }

  const sectionOrder = isProjectsFirst
    ? ['summary', 'projects', 'skills', 'experience', 'education', 'certifications', 'achievements']
    : ['summary', 'experience', 'projects', 'skills', 'education', 'certifications', 'achievements'];

  const accentColor = desc.includes('green') || desc.includes('emerald')
    ? '#059669'
    : desc.includes('purple') || desc.includes('indigo')
      ? '#4f46e5'
      : desc.includes('slate') || desc.includes('black') || isAts
        ? '#1e293b'
        : '#2563eb';

  return JSON.stringify({
    templateId,
    focusArea: isBackend ? 'Backend & Cloud Engineering' : desc.includes('frontend') ? 'Frontend Engineering' : 'Software Engineering',
    fontFamily: desc.includes('serif') || desc.includes('classic') ? 'Merriweather, Georgia, serif' : 'Inter, sans-serif',
    accentColor,
    sectionSpacing: isAts || desc.includes('one-page') || desc.includes('one page') ? 'compact' : 'normal',
    layoutPreference: desc.includes('one-page') || desc.includes('one page') ? 'one-page' : 'auto',
    sectionOrder,
    explanation: `Selected "${templateId}" (${isTwoCol ? '2-column' : '1-column ATS-safe'}) with ${isProjectsFirst ? 'projects prioritized' : 'experience prioritized'}.`
  });
};

const generateAtsOptimization = (resumeData = {}) => {
  const suggestions = [];
  const summary = resumeData?.basicInfo?.aboutMe || '';
  if (summary.trim()) {
    suggestions.push({
      section: 'summary',
      itemIndex: null,
      field: 'summary',
      originalText: summary,
      newText: `Software engineer focused on ${summary.trim()}`,
      reason: 'Strengthens opening summary phrasing for ATS readability without adding unverified facts.'
    });
  }
  return JSON.stringify({
    suggestions,
    recommendAtsSafeTemplate: true,
    summaryNote: 'Mock ATS review complete using only existing resume content.'
  });
};

module.exports = {
  chat: async (userPrompt, userContext) => generateCareerChatResponse(userPrompt, userContext),
  generatePortfolioConfig: async (description, currentConfig, profileSummary) => generatePortfolioConfig(description, currentConfig, profileSummary),
  generateResumeConfig: async (description) => generateResumeConfig(description),
  generateAtsOptimization: async (resumeData, jobDescription) => generateAtsOptimization(resumeData, jobDescription)
};
