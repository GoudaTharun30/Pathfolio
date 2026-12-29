const KNOWN_TECH_KEYWORDS = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Go', 'Golang', 'Rust', 'Ruby', 'PHP', 'Swift', 'Kotlin', 'Scala',
  'HTML', 'HTML5', 'CSS', 'CSS3', 'Sass', 'Tailwind', 'Bootstrap',
  'React', 'Next.js', 'Vue', 'Nuxt', 'Angular', 'Svelte', 'Redux', 'Vite', 'Webpack',
  'Node.js', 'Express', 'NestJS', 'FastAPI', 'Django', 'Flask', 'Spring', 'Spring Boot', '.NET', 'ASP.NET', 'Laravel', 'Rails',
  'MongoDB', 'Mongoose', 'PostgreSQL', 'Postgres', 'MySQL', 'SQLite', 'Redis', 'Elasticsearch', 'DynamoDB', 'Firebase', 'Supabase', 'Prisma', 'SQL', 'NoSQL',
  'Docker', 'Kubernetes', 'Terraform', 'Ansible', 'Jenkins', 'GitHub Actions', 'CI/CD', 'Linux', 'Nginx', 'Apache',
  'AWS', 'Azure', 'GCP', 'Google Cloud', 'Cloudflare', 'Vercel', 'Netlify',
  'GraphQL', 'REST', 'RESTful', 'gRPC', 'WebSockets', 'Microservices', 'Serverless', 'OAuth', 'JWT',
  'Git', 'GitHub', 'GitLab', 'Jira', 'Agile', 'Scrum', 'TDD', 'Jest', 'Playwright', 'Cypress', 'Pytest', 'JUnit',
  'TensorFlow', 'PyTorch', 'Pandas', 'NumPy', 'Scikit-learn', 'LLM', 'RAG', 'OpenAI', 'Gemini', 'LangChain',
  'Figma', 'Three.js', 'WebGL', 'Kafka', 'RabbitMQ', 'Prometheus', 'Grafana'
];

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function containsKeyword(text, keyword) {
  if (!text || !keyword) return false;
  const pattern = new RegExp(`(^|[^a-zA-Z0-9])${escapeRegex(keyword)}([^a-zA-Z0-9]|$)`, 'i');
  return pattern.test(text);
}

function redactResumeData(resumeData = {}) {
  const safe = JSON.parse(JSON.stringify(resumeData || {}));
  if (safe.basicInfo && typeof safe.basicInfo === 'object') {
    delete safe.basicInfo.email;
    delete safe.basicInfo.phone;
    delete safe.basicInfo.dob;
    delete safe.basicInfo.dateOfBirth;
  }
  return safe;
}

function checkResumeCompleteness(resumeData = {}) {
  const summary = (resumeData?.basicInfo?.aboutMe || '').trim();
  const skills = Array.isArray(resumeData?.skills) ? resumeData.skills.filter(Boolean) : [];
  const experience = Array.isArray(resumeData?.experience) ? resumeData.experience.filter(e => e?.role || e?.company || e?.description) : [];
  const projects = Array.isArray(resumeData?.projects) ? resumeData.projects.filter(p => p?.name || p?.description) : [];

  const missingFields = [];
  if (!summary) missingFields.push('Professional Summary');
  if (skills.length === 0) missingFields.push('Skills');
  if (experience.length === 0 && projects.length === 0) missingFields.push('Experience or Projects');

  const populatedCount = (summary ? 1 : 0) + (skills.length > 0 ? 1 : 0) + (experience.length > 0 ? 1 : 0) + (projects.length > 0 ? 1 : 0);
  return {
    isNearlyEmpty: populatedCount === 0 || (summary === '' && experience.length === 0 && projects.length === 0),
    missingFields
  };
}

function collectOriginalText(resumeData = {}) {
  const parts = [];
  const b = resumeData.basicInfo || {};
  parts.push(b.fullName, b.location, b.aboutMe);
  if (Array.isArray(resumeData.skills)) parts.push(...resumeData.skills);
  for (const exp of resumeData.experience || []) {
    parts.push(exp.role, exp.company, exp.startDate, exp.endDate, exp.description);
  }
  for (const proj of resumeData.projects || []) {
    parts.push(proj.name, proj.role, proj.description, ...(proj.technologies || []));
  }
  for (const edu of resumeData.education || []) {
    parts.push(edu.institution, edu.degree, edu.branch, edu.startYear, edu.endYear, edu.cgpa);
  }
  for (const cert of resumeData.certifications || []) {
    parts.push(cert.name, cert.issuingOrganization, cert.date);
  }
  for (const ach of resumeData.achievements || []) {
    parts.push(ach.title, ach.date, ach.description);
  }
  return parts.filter(Boolean).join(' ');
}

function extractNumbers(text) {
  const matches = String(text || '').match(/\b\d+(?:[.,]\d+)?%?\b/g);
  return new Set(matches || []);
}

function filterHallucinatedSuggestions(suggestions = [], originalResumeData = {}) {
  const fullOriginalText = collectOriginalText(originalResumeData);
  const originalNumbers = extractNumbers(fullOriginalText);
  const originalSkillsLower = new Set(
    (Array.isArray(originalResumeData.skills) ? originalResumeData.skills : [])
      .map(s => String(s).trim().toLowerCase())
      .filter(Boolean)
  );
  const originalKeywords = new Set(
    KNOWN_TECH_KEYWORDS.filter(kw => containsKeyword(fullOriginalText, kw)).map(kw => kw.toLowerCase())
  );

  const accepted = [];
  const rejectedReasons = [];

  for (const sug of suggestions) {
    if (!sug || typeof sug.newText !== 'string' || !sug.newText.trim()) continue;
    if (sug.newText.trim() === (sug.originalText || '').trim()) continue;

    // 1. Reject any invented numbers
    const newNumbers = extractNumbers(sug.newText);
    let inventedNumber = null;
    for (const num of newNumbers) {
      if (!originalNumbers.has(num)) {
        inventedNumber = num;
        break;
      }
    }
    if (inventedNumber) {
      rejectedReasons.push(`Rejected suggestion in ${sug.section}: introduced unverified number "${inventedNumber}".`);
      continue;
    }

    // 2. For skills reordering, ensure no new skills were added
    if (sug.section === 'skills' || sug.field === 'skills') {
      const proposedSkills = sug.newText.split(',').map(s => s.trim()).filter(Boolean);
      const hasInventedSkill = proposedSkills.some(s => !originalSkillsLower.has(s.toLowerCase()));
      if (hasInventedSkill) {
        rejectedReasons.push('Rejected skills suggestion: attempted to add skills not present in resume.');
        continue;
      }
    }

    // 3. Reject any invented tech keyword not present in original resume
    let inventedKeyword = null;
    for (const kw of KNOWN_TECH_KEYWORDS) {
      if (containsKeyword(sug.newText, kw) && !originalKeywords.has(kw.toLowerCase())) {
        inventedKeyword = kw;
        break;
      }
    }
    if (inventedKeyword) {
      rejectedReasons.push(`Rejected suggestion in ${sug.section}: introduced unverified skill "${inventedKeyword}".`);
      continue;
    }

    accepted.push(sug);
  }

  return { accepted, rejectedCount: rejectedReasons.length, rejectedReasons };
}

function computeJdKeywordMatch(resumeData = {}, jobDescription = '') {
  if (!jobDescription || typeof jobDescription !== 'string' || !jobDescription.trim()) {
    return { matchedKeywords: [], missingKeywords: [] };
  }

  const fullResumeText = collectOriginalText(resumeData);
  const jdKeywords = KNOWN_TECH_KEYWORDS.filter(kw => containsKeyword(jobDescription, kw));

  const matchedKeywords = [];
  const missingKeywords = [];

  for (const kw of jdKeywords) {
    if (containsKeyword(fullResumeText, kw)) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  }

  return { matchedKeywords, missingKeywords };
}

module.exports = {
  redactResumeData,
  checkResumeCompleteness,
  filterHallucinatedSuggestions,
  computeJdKeywordMatch
};
