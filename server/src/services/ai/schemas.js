const { z } = require('zod');

class AiServiceError extends Error {
  constructor(message, statusCode = 502) {
    super(message);
    this.name = 'AiServiceError';
    this.statusCode = statusCode;
  }
}

const PORTFOLIO_TEMPLATES = ['developer', 'modern', 'minimal', 'classic', 'professional'];
const PORTFOLIO_THEMES = ['dark', 'light', 'minimal'];
const PORTFOLIO_LAYOUTS = ['modern', 'grid', 'sidebar'];
const PORTFOLIO_SECTIONS = ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];

const RESUME_TEMPLATES = [
  'azurill', 'bronzor', 'chikorita', 'ditgar', 'ditto', 'gengar',
  'glalie', 'kakuna', 'lapras', 'leafish', 'meowth', 'onyx',
  'persian', 'pikachu', 'porygon', 'rhyhorn', 'scizor', 'smeargle'
];
const RESUME_SECTIONS = [
  'summary', 'experience', 'projects', 'education', 'skills', 'certifications', 'achievements'
];

const hexColorSchema = z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/);

const portfolioUpdatesSchema = z.object({
  templateId: z.enum(PORTFOLIO_TEMPLATES).optional(),
  theme: z.enum(PORTFOLIO_THEMES).optional(),
  layout: z.enum(PORTFOLIO_LAYOUTS).optional(),
  accentColor: hexColorSchema.optional(),
  typography: z.string().trim().min(1).max(100).optional(),
  showHeroSection: z.boolean().optional(),
  showSkillsSection: z.boolean().optional(),
  showProjectsSection: z.boolean().optional(),
  showExperienceSection: z.boolean().optional(),
  showEducationSection: z.boolean().optional(),
  showContactSection: z.boolean().optional(),
  sectionOrder: z.array(z.enum(PORTFOLIO_SECTIONS)).min(1).max(10).optional(),
  customHeroHeadline: z.string().trim().max(240).optional(),
  customBioSnippet: z.string().trim().max(600).optional()
}).strict();

const portfolioAiReplySchema = z.object({
  updates: portfolioUpdatesSchema.default({}),
  changes: z.array(z.string().trim().max(200)).max(15).default([]),
  unsupported: z.array(z.string().trim().max(200)).max(15).default([])
});

const resumeConfigSchema = z.object({
  templateId: z.enum(RESUME_TEMPLATES).optional(),
  focusArea: z.string().trim().max(120).optional(),
  fontFamily: z.string().trim().max(100).optional(),
  accentColor: hexColorSchema.optional(),
  sectionSpacing: z.enum(['compact', 'normal', 'relaxed']).optional(),
  layoutPreference: z.enum(['auto', 'one-page']).optional(),
  sectionOrder: z.array(z.enum(RESUME_SECTIONS)).min(1).max(10).optional(),
  explanation: z.string().trim().max(300).optional()
});

const atsSuggestionSchema = z.object({
  section: z.enum(['summary', 'experience', 'projects', 'skills']),
  itemIndex: z.number().int().min(0).nullable().optional(),
  field: z.enum(['summary', 'description', 'skills']),
  originalText: z.string().max(4000),
  newText: z.string().trim().min(1).max(4000),
  reason: z.string().trim().min(1).max(300)
});

const atsOptimizeSchema = z.object({
  suggestions: z.array(atsSuggestionSchema).max(20).default([]),
  recommendAtsSafeTemplate: z.boolean().optional(),
  summaryNote: z.string().trim().max(400).optional()
});

function truncateInput(text, maxLen = 2000) {
  if (typeof text !== 'string') return '';
  return text.trim().slice(0, maxLen);
}

function parseJsonFromAi(raw) {
  if (typeof raw !== 'string' || !raw.trim()) {
    throw new AiServiceError('AI returned an empty response.', 502);
  }
  const stripped = raw
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  try {
    return JSON.parse(stripped);
  } catch {
    throw new AiServiceError('AI returned invalid JSON.', 502);
  }
}

module.exports = {
  AiServiceError,
  PORTFOLIO_TEMPLATES,
  PORTFOLIO_THEMES,
  PORTFOLIO_LAYOUTS,
  PORTFOLIO_SECTIONS,
  RESUME_TEMPLATES,
  RESUME_SECTIONS,
  portfolioAiReplySchema,
  resumeConfigSchema,
  atsOptimizeSchema,
  truncateInput,
  parseJsonFromAi
};
