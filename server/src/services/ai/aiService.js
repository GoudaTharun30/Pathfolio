const env = require('../../config/environment');
const geminiProvider = require('./geminiProvider');
const openaiProvider = require('./openaiProvider');
const mockProvider = require('./mockProvider');
const {
  AiServiceError,
  portfolioAiReplySchema,
  resumeConfigSchema,
  atsOptimizeSchema,
  truncateInput,
  parseJsonFromAi
} = require('./schemas');

const PER_ATTEMPT_TIMEOUT_MS = 25000;
const TOTAL_REQUEST_DEADLINE_MS = 60000;

function getProviderEntries(overrideProviders) {
  const names = Array.isArray(overrideProviders) ? overrideProviders : env.AI_PROVIDERS;
  if (names.length === 1 && names[0] === 'mock') {
    return [{ name: 'mock', driver: mockProvider, config: { name: 'mock' } }];
  }

  const entries = [];
  for (const name of names) {
    if (name === 'mock') continue;
    if (name === 'gemini') {
      if (!env.GEMINI_API_KEY) continue;
      entries.push({
        name: 'gemini',
        driver: geminiProvider,
        config: {
          name: 'gemini',
          apiKey: env.GEMINI_API_KEY,
          model: env.GEMINI_MODEL
        }
      });
    } else if (name === 'groq') {
      if (!env.GROQ_API_KEY) continue;
      entries.push({
        name: 'groq',
        driver: openaiProvider,
        config: {
          name: 'groq',
          apiKey: env.GROQ_API_KEY,
          model: env.GROQ_MODEL,
          baseUrl: env.GROQ_BASE_URL
        }
      });
    } else if (name === 'openrouter') {
      if (!env.OPENROUTER_API_KEY) continue;
      entries.push({
        name: 'openrouter',
        driver: openaiProvider,
        config: {
          name: 'openrouter',
          apiKey: env.OPENROUTER_API_KEY,
          model: env.OPENROUTER_MODEL,
          baseUrl: env.OPENROUTER_BASE_URL
        }
      });
    }
  }
  return entries;
}

async function runWithFallback(fnPerProvider, { jsonSchema = null, deadlineMs = Date.now() + TOTAL_REQUEST_DEADLINE_MS } = {}) {
  const entries = getProviderEntries();
  if (entries.length === 0) {
    throw new AiServiceError(
      'No AI provider API key is configured. Set GEMINI_API_KEY, GROQ_API_KEY, or OPENROUTER_API_KEY in .env (or AI_PROVIDERS=mock for offline testing).',
      503
    );
  }

  const failures = [];

  for (const entry of entries) {
    const remainingMs = deadlineMs - Date.now();
    if (remainingMs <= 500) {
      failures.push({ name: entry.name, status: 504, message: 'Overall AI request timeout reached.' });
      break;
    }

    const attemptConfig = {
      ...entry.config,
      timeoutMs: Math.min(PER_ATTEMPT_TIMEOUT_MS, remainingMs)
    };

    try {
      const raw = await fnPerProvider(entry.driver, attemptConfig);
      if (jsonSchema) {
        const parsed = parseJsonFromAi(raw);
        const validated = jsonSchema.safeParse(parsed);
        if (!validated.success) {
          throw new AiServiceError(
            `AI JSON validation failed: ${validated.error.issues.map(i => `${i.path.join('.')}: ${i.message}`).join('; ')}`,
            502
          );
        }
        console.info(`[AI Service] provider=${entry.name} status=200`);
        return validated.data;
      }
      console.info(`[AI Service] provider=${entry.name} status=200`);
      return raw;
    } catch (err) {
      const status = err instanceof AiServiceError ? err.statusCode : 502;
      console.warn(`[AI Service] provider=${entry.name} status=${status}`);
      failures.push({ name: entry.name, status, message: err.message });
    }
  }

  const allRateLimited = failures.length > 0 && failures.every(f => f.status === 429);
  if (allRateLimited) {
    throw new AiServiceError('All AI providers are currently rate limited. Please try again later.', 429);
  }

  const last = failures[failures.length - 1];
  throw new AiServiceError(
    last?.message || 'All configured AI providers failed. Please try again later.',
    last?.status || 502
  );
}

function compactProfileSummary(profileSummary = {}) {
  return {
    name: String(profileSummary.name || '').slice(0, 80),
    about: String(profileSummary.about || '').slice(0, 300),
    skills: Array.isArray(profileSummary.skills) ? profileSummary.skills.slice(0, 20) : [],
    projects: Array.isArray(profileSummary.projects)
      ? profileSummary.projects.slice(0, 6).map(p => ({
          name: String(p.name || '').slice(0, 80),
          description: String(p.description || '').slice(0, 160),
          technologies: Array.isArray(p.technologies) ? p.technologies.slice(0, 6) : []
        }))
      : [],
    experienceCount: Array.isArray(profileSummary.experience) ? profileSummary.experience.length : 0,
    educationCount: Array.isArray(profileSummary.education) ? profileSummary.education.length : 0
  };
}

const chat = async (userPrompt, userContext) => {
  return await runWithFallback((driver, config) =>
    driver.chat(truncateInput(userPrompt, 1500), userContext, config)
  );
};

const generatePortfolioConfig = async (description, currentConfig = {}, profileSummary = {}) => {
  const compactProfile = compactProfileSummary(profileSummary);
  return await runWithFallback(
    (driver, config) =>
      driver.generatePortfolioConfig(truncateInput(description, 1500), currentConfig, compactProfile, '', config),
    { jsonSchema: portfolioAiReplySchema }
  );
};

const generateResumeConfig = async (description) => {
  return await runWithFallback(
    (driver, config) => driver.generateResumeConfig(truncateInput(description, 1500), '', config),
    { jsonSchema: resumeConfigSchema }
  );
};

const generateAtsOptimization = async (redactedResumeData, jobDescription = '') => {
  const deadlineMs = Date.now() + TOTAL_REQUEST_DEADLINE_MS;
  const sectionsToRun = [];

  const summaryText = (redactedResumeData?.basicInfo?.aboutMe || '').trim();
  if (summaryText) {
    sectionsToRun.push({ name: 'summary', data: { summary: summaryText } });
  }

  const expList = (Array.isArray(redactedResumeData?.experience) ? redactedResumeData.experience : [])
    .map((e, idx) => ({ index: idx, role: e.role || '', company: e.company || '', description: e.description || '' }))
    .filter(e => e.description.trim());
  if (expList.length > 0) {
    sectionsToRun.push({ name: 'experience', data: expList.slice(0, 6) });
  }

  const projList = (Array.isArray(redactedResumeData?.projects) ? redactedResumeData.projects : [])
    .map((p, idx) => ({ index: idx, name: p.name || '', description: p.description || '', technologies: p.technologies || [] }))
    .filter(p => p.description.trim());
  if (projList.length > 0) {
    sectionsToRun.push({ name: 'projects', data: projList.slice(0, 6) });
  }

  const skillsList = Array.isArray(redactedResumeData?.skills)
    ? redactedResumeData.skills.map(s => String(s).trim()).filter(Boolean)
    : [];
  if (skillsList.length > 1) {
    sectionsToRun.push({ name: 'skills', data: { skills: skillsList.slice(0, 30) } });
  }

  if (sectionsToRun.length === 0) {
    return { suggestions: [], recommendAtsSafeTemplate: true, summaryNote: '' };
  }

  const allSuggestions = [];
  let recommendAtsSafeTemplate = false;
  const notes = [];

  for (const sec of sectionsToRun) {
    if (Date.now() >= deadlineMs - 1000) break;
    const result = await runWithFallback(
      (driver, config) => {
        if (typeof driver.generateAtsSectionOptimization === 'function') {
          return driver.generateAtsSectionOptimization(sec.name, sec.data, truncateInput(jobDescription, 2500), '', config);
        }
        return driver.generateAtsOptimization(redactedResumeData, truncateInput(jobDescription, 2500), '', config);
      },
      { jsonSchema: atsOptimizeSchema, deadlineMs }
    );
    if (Array.isArray(result.suggestions)) {
      allSuggestions.push(...result.suggestions);
    }
    if (result.recommendAtsSafeTemplate) recommendAtsSafeTemplate = true;
    if (result.summaryNote) notes.push(result.summaryNote);
  }

  return {
    suggestions: allSuggestions,
    recommendAtsSafeTemplate,
    summaryNote: notes[0] || ''
  };
};

module.exports = {
  chat,
  generatePortfolioConfig,
  generateResumeConfig,
  generateAtsOptimization,
  AiServiceError,
  getProviderEntries
};
