/**
 * Pathfolio Profile-to-Resume Data Mapper & Synchronizer
 * Maps authenticated user's Profile into a clean, null-safe Resume Data Model
 * without duplicating profile storage or silently overwriting manual edits.
 */

export const ResumeDataMapper = {
  DEFAULT_SECTION_ORDER: [
    'summary',
    'experience',
    'projects',
    'education',
    'skills',
    'certifications',
    'achievements'
  ],

  cleanStr(val) {
    if (val === null || val === undefined) return '';
    const s = String(val).trim();
    if (s === 'null' || s === 'undefined') return '';
    return s;
  },

  cleanArray(arr) {
    return Array.isArray(arr) ? arr : [];
  },

  deriveHeadline(profile = {}) {
    const basic = profile.basicInfo || {};
    if (this.cleanStr(basic.headline)) return this.cleanStr(basic.headline);
    const roles = this.cleanArray(profile.careerPreferences?.interestedRoles);
    if (roles.length > 0 && this.cleanStr(roles[0])) {
      return this.cleanStr(roles[0]);
    }
    const exp = this.cleanArray(profile.experience);
    if (exp.length > 0 && this.cleanStr(exp[0]?.role)) {
      return this.cleanStr(exp[0].role);
    }
    const edu = this.cleanArray(profile.education);
    if (edu.length > 0 && this.cleanStr(edu[0]?.branch)) {
      return `${this.cleanStr(edu[0].degree) || 'Engineering'} (${this.cleanStr(edu[0].branch)})`;
    }
    return '';
  },

  mapFromProfile(profileData = {}) {
    const p = profileData || {};
    const basic = p.basicInfo || {};
    const links = p.links || {};

    return {
      basicInfo: {
        fullName: this.cleanStr(basic.fullName),
        headline: this.deriveHeadline(p),
        email: this.cleanStr(basic.email),
        phone: this.cleanStr(basic.phone),
        location: this.cleanStr(basic.location),
        summary: this.cleanStr(basic.aboutMe),
        github: this.cleanStr(links.github),
        linkedin: this.cleanStr(links.linkedin),
        website: this.cleanStr(links.website) || this.cleanStr(links.other),
        leetcode: this.cleanStr(links.leetcode)
      },
      skills: this.cleanArray(p.skills).map(s => this.cleanStr(s)).filter(Boolean),
      education: this.cleanArray(p.education).map(edu => ({
        institution: this.cleanStr(edu?.institution),
        degree: this.cleanStr(edu?.degree),
        branch: this.cleanStr(edu?.branch),
        startYear: this.cleanStr(edu?.startYear),
        endYear: this.cleanStr(edu?.endYear),
        cgpa: this.cleanStr(edu?.cgpa),
        coursework: this.cleanStr(edu?.coursework)
      })).filter(e => e.institution || e.degree || e.branch),
      experience: this.cleanArray(p.experience).map(exp => ({
        company: this.cleanStr(exp?.company),
        role: this.cleanStr(exp?.role),
        location: this.cleanStr(exp?.location),
        startDate: this.cleanStr(exp?.startDate),
        endDate: this.cleanStr(exp?.endDate),
        description: this.cleanStr(exp?.description)
      })).filter(e => e.company || e.role),
      projects: this.cleanArray(p.projects).map(proj => ({
        name: this.cleanStr(proj?.name),
        role: this.cleanStr(proj?.role),
        description: this.cleanStr(proj?.description),
        technologies: this.cleanArray(proj?.technologies).map(t => this.cleanStr(t)).filter(Boolean),
        githubUrl: this.cleanStr(proj?.githubUrl),
        liveUrl: this.cleanStr(proj?.liveUrl)
      })).filter(pr => pr.name || pr.description),
      certifications: this.cleanArray(p.certifications).map(cert => ({
        name: this.cleanStr(cert?.name),
        issuingOrganization: this.cleanStr(cert?.issuingOrganization),
        date: this.cleanStr(cert?.date),
        credentialUrl: this.cleanStr(cert?.credentialUrl)
      })).filter(c => c.name || c.issuingOrganization),
      achievements: this.cleanArray(p.achievements).map(ach => ({
        title: this.cleanStr(ach?.title),
        description: this.cleanStr(ach?.description),
        date: this.cleanStr(ach?.date)
      })).filter(a => a.title || a.description)
    };
  },

  /**
   * Builds initial working resume data from saved resumeData (if any) or profileData.
   * Ensures every section key exists and no undefined/null leaks.
   */
  hydrate(savedResumeData, profileData) {
    const fromProfile = this.mapFromProfile(profileData);
    if (!savedResumeData || typeof savedResumeData !== 'object') {
      return fromProfile;
    }

    const savedBasic = savedResumeData.basicInfo || {};
    return {
      basicInfo: {
        fullName: this.cleanStr(savedBasic.fullName) || fromProfile.basicInfo.fullName,
        headline: this.cleanStr(savedBasic.headline) || fromProfile.basicInfo.headline,
        email: this.cleanStr(savedBasic.email) || fromProfile.basicInfo.email,
        phone: this.cleanStr(savedBasic.phone) || fromProfile.basicInfo.phone,
        location: this.cleanStr(savedBasic.location) || fromProfile.basicInfo.location,
        summary: savedBasic.summary !== undefined ? this.cleanStr(savedBasic.summary) : fromProfile.basicInfo.summary,
        github: savedBasic.github !== undefined ? this.cleanStr(savedBasic.github) : fromProfile.basicInfo.github,
        linkedin: savedBasic.linkedin !== undefined ? this.cleanStr(savedBasic.linkedin) : fromProfile.basicInfo.linkedin,
        website: savedBasic.website !== undefined ? this.cleanStr(savedBasic.website) : fromProfile.basicInfo.website,
        leetcode: savedBasic.leetcode !== undefined ? this.cleanStr(savedBasic.leetcode) : fromProfile.basicInfo.leetcode
      },
      skills: Array.isArray(savedResumeData.skills) ? savedResumeData.skills : fromProfile.skills,
      education: Array.isArray(savedResumeData.education) ? savedResumeData.education : fromProfile.education,
      experience: Array.isArray(savedResumeData.experience) ? savedResumeData.experience : fromProfile.experience,
      projects: Array.isArray(savedResumeData.projects) ? savedResumeData.projects : fromProfile.projects,
      certifications: Array.isArray(savedResumeData.certifications) ? savedResumeData.certifications : fromProfile.certifications,
      achievements: Array.isArray(savedResumeData.achievements) ? savedResumeData.achievements : fromProfile.achievements
    };
  },

  /**
   * Non-destructive merge: fills empty fields from Profile, or full overwrite if confirmed.
   */
  syncFromProfile(currentResumeData, profileData, overwriteAll = false) {
    const fresh = this.mapFromProfile(profileData);
    if (overwriteAll || !currentResumeData) {
      return fresh;
    }

    const mergedBasic = { ...fresh.basicInfo };
    Object.keys(mergedBasic).forEach(key => {
      const existing = this.cleanStr(currentResumeData.basicInfo?.[key]);
      if (existing) mergedBasic[key] = existing;
    });

    const mergeListByKey = (currentList, freshList, keyFn) => {
      const base = this.cleanArray(currentList);
      const seen = new Set(base.map(keyFn));
      const additions = this.cleanArray(freshList).filter(item => !seen.has(keyFn(item)));
      return [...base, ...additions];
    };

    const existingSkills = this.cleanArray(currentResumeData.skills);
    const skillSet = new Set(existingSkills.map(s => s.toLowerCase()));
    const newSkills = fresh.skills.filter(s => !skillSet.has(s.toLowerCase()));

    return {
      basicInfo: mergedBasic,
      skills: [...existingSkills, ...newSkills],
      education: mergeListByKey(currentResumeData.education, fresh.education, e => `${e.institution}|${e.degree}`.toLowerCase()),
      experience: mergeListByKey(currentResumeData.experience, fresh.experience, e => `${e.company}|${e.role}`.toLowerCase()),
      projects: mergeListByKey(currentResumeData.projects, fresh.projects, p => (p.name || '').toLowerCase()),
      certifications: mergeListByKey(currentResumeData.certifications, fresh.certifications, c => (c.name || '').toLowerCase()),
      achievements: mergeListByKey(currentResumeData.achievements, fresh.achievements, a => (a.title || '').toLowerCase())
    };
  },

  /**
   * Returns a lightweight sample only for gallery thumbnails if the user's profile is completely blank.
   * Never used in the user's actual resume preview/export.
   */
  getThumbnailFallback(resumeData) {
    const b = resumeData?.basicInfo || {};
    const hasAnyContent = Boolean(
      b.fullName ||
      b.summary ||
      (resumeData?.skills && resumeData.skills.length) ||
      (resumeData?.experience && resumeData.experience.length) ||
      (resumeData?.projects && resumeData.projects.length) ||
      (resumeData?.education && resumeData.education.length)
    );
    if (hasAnyContent) return resumeData;

    return {
      basicInfo: {
        fullName: 'Alex Morgan',
        headline: 'Full-Stack Software Engineer',
        email: 'alex@example.com',
        phone: '+1 (555) 234-5678',
        location: 'San Francisco, CA',
        summary: 'Software engineer focused on scalable web applications, APIs, and clean user interfaces.',
        github: 'github.com/alexmorgan',
        linkedin: 'linkedin.com/in/alexmorgan',
        website: 'alexmorgan.dev'
      },
      skills: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'],
      experience: [
        {
          role: 'Software Engineer',
          company: 'Acme Cloud',
          location: 'Remote',
          startDate: '2023',
          endDate: 'Present',
          description: 'Built distributed API services and reduced p95 latency by 35%.'
        }
      ],
      projects: [
        {
          name: 'Pathfolio Engine',
          role: 'Lead Developer',
          technologies: ['Node.js', 'MongoDB', 'Express'],
          description: 'Full-stack career roadmap and portfolio builder platform.'
        }
      ],
      education: [
        {
          institution: 'State University',
          degree: 'B.Tech',
          branch: 'Computer Science',
          startYear: '2019',
          endYear: '2023',
          cgpa: '8.9'
        }
      ],
      certifications: [
        { name: 'AWS Certified Developer', issuingOrganization: 'Amazon', date: '2024' }
      ],
      achievements: [
        { title: 'Hackathon Winner', description: '1st place out of 80 teams', date: '2023' }
      ]
    };
  }
};
