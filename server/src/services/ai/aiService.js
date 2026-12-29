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

function isLocalOllamaUrl(baseUrl) {
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(baseUrl || '');
}

const getActiveProvider = () => {
  const providerType = (env.AI_PROVIDER || 'gemini').toLowerCase().trim();

  if (providerType === 'mock') {
    return { name: 'mock', provider: mockProvider };
  }

  if (providerType === 'openai') {
    if (!env.OPENAI_API_KEY && !isLocalOllamaUrl(env.OPENAI_BASE_URL)) {
      throw new AiServiceError('OPENAI_API_KEY is not configured. Set it in .env or use AI_PROVIDER=mock for offline testing.', 503);
    }
    return { name: 'openai', provider: openaiProvider };
  }

  if (providerType === 'gemini') {
    if (!env.GEMINI_API_KEY) {
      throw new AiServiceError('GEMINI_API_KEY is not configured. Set it in .env or use AI_PROVIDER=mock for offline testing.', 503);
    }
    return { name: 'gemini', provider: geminiProvider };
  }

  throw new AiServiceError(`Unsupported AI_PROVIDER "${env.AI_PROVIDER}". Use gemini, openai, or mock.`, 503);
};

async function callAndValidateJson(callFn, schema) {
  let lastErr;
  for (let attempt = 0; attempt < 2; attempt++) {
    const retryHint = attempt === 0 ? '' : (lastErr?.message || 'Output did not match required JSON schema.');
    const raw = await callFn(retryHint);
    try {
      const parsed = parseJsonFromAi(raw);
      const validated = schema.safeParse(parsed);
      if (validated.success) {
        return validated.data;
      }
      lastErr = new AiServiceError(
        `AI JSON validation failed: ${validated.error.issues.map(i => `${i.path.join('.')}: ${i.message}`).join('; ')}`,
        502
      );
    } catch (err) {
      lastErr = err instanceof AiServiceError ? err : new AiServiceError(err.message, 502);
    }
  }
  throw lastErr || new AiServiceError('AI returned an invalid structured response.', 502);
}

const chat = async (userPrompt, userContext) => {
  const { provider } = getActiveProvider();
  return await provider.chat(truncateInput(userPrompt, 2000), userContext);
};

const generatePortfolioConfig = async (description, currentConfig = {}, profileSummary = {}) => {
  const { provider } = getActiveProvider();
  return await callAndValidateJson(
    (retryHint) => provider.generatePortfolioConfig(truncateInput(description, 2000), currentConfig, profileSummary, retryHint),
    portfolioAiReplySchema
  );
};

const generateResumeConfig = async (description) => {
  const { provider } = getActiveProvider();
  return await callAndValidateJson(
    (retryHint) => provider.generateResumeConfig(truncateInput(description, 2000), retryHint),
    resumeConfigSchema
  );
};

const generateAtsOptimization = async (redactedResumeData, jobDescription = '') => {
  const { provider } = getActiveProvider();
  return await callAndValidateJson(
    (retryHint) => provider.generateAtsOptimization(redactedResumeData, truncateInput(jobDescription, 6000), retryHint),
    atsOptimizeSchema
  );
};

module.exports = {
  chat,
  generatePortfolioConfig,
  generateResumeConfig,
  generateAtsOptimization,
  AiServiceError
};
