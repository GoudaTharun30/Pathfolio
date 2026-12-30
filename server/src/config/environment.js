const dotenv = require('dotenv');
dotenv.config();

const isProduction = process.env.NODE_ENV === 'production';

if (!process.env.JWT_SECRET || !process.env.JWT_SECRET.trim()) {
  console.error('❌ FATAL: Missing required environment variable: JWT_SECRET');
  console.error('   Set JWT_SECRET in your .env file (or environment) before starting Pathfolio.');
  process.exit(1);
}

if (isProduction && !process.env.MONGODB_URI) {
  console.error('❌ FATAL: Missing required production environment variable: MONGODB_URI');
  process.exit(1);
}

const rawAiProviders = process.env.AI_PROVIDERS || process.env.AI_PROVIDER || 'gemini,groq,openrouter';

module.exports = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 5000,
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/pathfolio',
  JWT_SECRET: process.env.JWT_SECRET.trim(),
  ALLOW_MEMORY_DB: process.env.ALLOW_MEMORY_DB === 'true',
  CORS_ORIGINS: (process.env.CORS_ORIGINS || '')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean),
  AI_PROVIDERS: rawAiProviders
    .split(',')
    .map(p => p.trim().toLowerCase())
    .filter(Boolean),
  GEMINI_API_KEY: (process.env.GEMINI_API_KEY || '').trim(),
  GEMINI_MODEL: (process.env.GEMINI_MODEL || 'gemini-3.8-flash').trim(),
  GROQ_API_KEY: (process.env.GROQ_API_KEY || '').trim(),
  GROQ_MODEL: (process.env.GROQ_MODEL || 'openai/gpt-oss-120b').trim(),
  GROQ_BASE_URL: (process.env.GROQ_BASE_URL || 'https://api.groq.com/openai/v1').trim().replace(/\/+$/, ''),
  OPENROUTER_API_KEY: (process.env.OPENROUTER_API_KEY || '').trim(),
  OPENROUTER_MODEL: (process.env.OPENROUTER_MODEL || 'openrouter/free').trim(),
  OPENROUTER_BASE_URL: (process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1').trim().replace(/\/+$/, ''),
  CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY || '',
  CLERK_PUBLISHABLE_KEY: process.env.CLERK_PUBLISHABLE_KEY || process.env.VITE_CLERK_PUBLISHABLE_KEY || ''
};
