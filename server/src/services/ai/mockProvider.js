/**
 * Fallback Intelligent Mock AI Provider
 * Provides high-quality career advice and safe structured JSON design configurations out-of-the-box.
 */

const generateCareerChatResponse = (userPrompt, userContext) => {
  const promptLower = userPrompt.toLowerCase();
  const name = userContext?.fullName || 'friend';
  const role = userContext?.activeRoadmapTitle || 'Software Engineer';
  const skills = userContext?.skills?.length ? userContext.skills.join(', ') : 'JavaScript, HTML, CSS';

  if (promptLower.includes('next') || promptLower.includes('learn') || promptLower.includes('what should i')) {
    return `Hi ${name}! Based on your current roadmap (**${role}**) and your skills in **${skills}**, here is your personalized next step:

1. **Master Core Fundamentals**: Strengthen your depth in asynchronous programming and REST APIs.
2. **Build a Key Project**: Check your **Project Recommendations** tab for a project like an Authentication System or Full-Stack Dashboard.
3. **Practice DSA**: Solve 2-3 array and string manipulation problems daily to prepare for technical interviews.
4. **Update Portfolio**: Keep your latest projects updated in your **Portfolio Builder**!`;
  }

  if (promptLower.includes('resume') || promptLower.includes('cv')) {
    return `To make your **${role}** resume stand out:
- Quantify your achievements in projects (e.g., "Improved response time by 40%").
- Highlight key technologies (**${skills}**) in a dedicated Skills section.
- Use our **Resume Builder** to export a clean, ATS-optimized software developer resume!`;
  }

  if (promptLower.includes('interview') || promptLower.includes('prepare')) {
    return `For technical interviews in **${role}**:
1. Focus on core concepts: Data Structures, System Architecture, and Object-Oriented Principles.
2. Be prepared to explain your project architecture and trade-offs.
3. Check the **Learning Planner** for dedicated Interview Preparation checklists!`;
  }

  return `Great question! As you progress along the **${role}** path with skills like **${skills}**, keep focusing on hands-on project building and structured learning. Let me know if you need specific guidance on roadmaps, resume building, or project ideas!`;
};

const generatePortfolioConfig = (description) => {
  const desc = description.toLowerCase();
  const theme = desc.includes('light') ? 'light' : desc.includes('minimal') ? 'minimal' : 'dark';
  const layout = desc.includes('grid') ? 'grid' : desc.includes('sidebar') ? 'sidebar' : 'modern';
  const accentColor = desc.includes('purple') ? '#8b5cf6' : desc.includes('green') ? '#10b981' : desc.includes('blue') ? '#3b82f6' : '#6366f1';

  return {
    theme: theme,
    layout: layout,
    accentColor: accentColor,
    typography: 'Outfit, Inter, sans-serif',
    showHeroSection: true,
    showSkillsSection: true,
    showProjectsSection: true,
    showExperienceSection: !desc.includes('simple'),
    showEducationSection: true,
    showContactSection: true,
    customHeroHeadline: `Passionate Developer building high-impact web applications.`,
    customBioSnippet: `Creating scalable web experiences with clean code and modern architecture.`
  };
};

const generateResumeConfig = (description) => {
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

  return {
    templateId,
    focusArea: isBackend ? 'Backend & Cloud Engineering' : desc.includes('frontend') ? 'Frontend Engineering' : 'Software Engineering',
    fontFamily: desc.includes('serif') || desc.includes('classic') ? 'Merriweather, Georgia, serif' : 'Inter, sans-serif',
    accentColor,
    sectionSpacing: isAts || desc.includes('one-page') || desc.includes('one page') ? 'compact' : 'normal',
    layoutPreference: desc.includes('one-page') || desc.includes('one page') ? 'one-page' : 'auto',
    sectionOrder,
    explanation: `Selected "${templateId}" (${isTwoCol ? '2-column' : '1-column ATS-safe'}) with ${isProjectsFirst ? 'projects prioritized' : 'experience prioritized'} and ${isAts ? 'compact ATS-friendly spacing' : 'balanced spacing'}.`
  };
};

module.exports = {
  chat: async (userPrompt, userContext) => generateCareerChatResponse(userPrompt, userContext),
  generatePortfolioConfig: async (description) => generatePortfolioConfig(description),
  generateResumeConfig: async (description) => generateResumeConfig(description)
};
