const env = require('../config/environment');
const geminiProvider = require('../services/ai/geminiProvider');
const openaiProvider = require('../services/ai/openaiProvider');
const { parseJsonFromAi } = require('../services/ai/schemas');

const PROVIDERS = [
  {
    name: 'gemini',
    apiKey: env.GEMINI_API_KEY,
    model: env.GEMINI_MODEL,
    driver: geminiProvider,
    config: { name: 'gemini', apiKey: env.GEMINI_API_KEY, model: env.GEMINI_MODEL, timeoutMs: 25000 }
  },
  {
    name: 'groq',
    apiKey: env.GROQ_API_KEY,
    model: env.GROQ_MODEL,
    driver: openaiProvider,
    config: {
      name: 'groq',
      apiKey: env.GROQ_API_KEY,
      model: env.GROQ_MODEL,
      baseUrl: env.GROQ_BASE_URL,
      timeoutMs: 25000
    }
  },
  {
    name: 'openrouter',
    apiKey: env.OPENROUTER_API_KEY,
    model: env.OPENROUTER_MODEL,
    driver: openaiProvider,
    config: {
      name: 'openrouter',
      apiKey: env.OPENROUTER_API_KEY,
      model: env.OPENROUTER_MODEL,
      baseUrl: env.OPENROUTER_BASE_URL,
      timeoutMs: 25000
    }
  }
];

async function main() {
  console.log('Testing configured AI providers (order:', env.AI_PROVIDERS.join(', '), ')...\n');

  let anyConfigured = false;
  let anyFailed = false;

  for (const p of PROVIDERS) {
    if (!p.apiKey) {
      console.log(`- ${p.name} (${p.model}): UNTESTED (no API key configured)`);
      continue;
    }

    anyConfigured = true;
    try {
      const raw = await p.driver.pingJson(p.config);
      const parsed = parseJsonFromAi(raw);
      console.log(`- ${p.name} (${p.model}): OK (${JSON.stringify(parsed)})`);
    } catch (err) {
      anyFailed = true;
      const status = err.statusCode || 502;
      console.log(`- ${p.name} (${p.model}): ERROR status=${status} message=${err.message}`);
    }
  }

  if (!anyConfigured) {
    console.error('\nNo AI provider API keys are configured in .env.');
    process.exit(1);
  }
  if (anyFailed) {
    process.exitCode = 1;
  }
}

main();
