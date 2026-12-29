const env = require('../../config/environment');
const { AiServiceError, truncateInput } = require('./schemas');

function isLocalOllamaUrl(baseUrl) {
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(baseUrl || '');
}

const callOpenAiApi = async ({ messages, jsonMode = false }) => {
  const baseUrl = env.OPENAI_BASE_URL || 'https://api.openai.com/v1';
  const localOllama = isLocalOllamaUrl(baseUrl);

  if (!env.OPENAI_API_KEY && !localOllama) {
    throw new AiServiceError('OPENAI_API_KEY is not configured in environment.', 503);
  }

  const headers = { 'Content-Type': 'application/json' };
  if (env.OPENAI_API_KEY) {
    headers['Authorization'] = `Bearer ${env.OPENAI_API_KEY}`;
  }

  const body = {
    model: env.OPENAI_MODEL || 'gpt-5.4-mini',
    messages,
    temperature: jsonMode ? 0.3 : 0.7
  };

  if (jsonMode) {
    body.response_format = { type: 'json_object' };
  }

  let response;
  try {
    response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body)
    });
  } catch (err) {
    throw new AiServiceError(`Failed to reach OpenAI-compatible API: ${err.message}`, 502);
  }

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    if (response.status === 429) {
      throw new AiServiceError('AI provider rate limit reached. Please try again shortly.', 429);
    }
    if (response.status === 401 || response.status === 403) {
      throw new AiServiceError('AI provider API key was rejected. Check OPENAI_API_KEY in .env.', 502);
    }
    throw new AiServiceError(`OpenAI-compatible API Error (${response.status}): ${errText.slice(0, 200)}`, 502);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new AiServiceError('AI provider returned an empty response.', 502);
  }
  return content;
};

module.exports = {
  chat: async (userPrompt, userContext) => {
    const skillsList = Array.isArray(userContext?.skills) && userContext.skills.length > 0
      ? userContext.skills.join(', ')
      : 'None listed on profile yet';

    const messages = [
      {
        role: 'system',
        content: `You are Pathfolio AI, a career advisor for software engineers.
User Details:
- Name: ${userContext?.fullName || 'User'}
- Active Career Path: ${userContext?.activeRoadmapTitle || 'Software Engineer'}
- Skills: ${skillsList}
- Learning Progress: ${userContext?.learningProgress || 'Not started'}
If the user has no skills listed yet, say so honestly instead of assuming skills. Keep advice concise and practical in Markdown.`
      },
      { role: 'user', content: truncateInput(userPrompt, 2000) }
    ];
    return await callOpenAiApi({ messages, jsonMode: false });
  },

  generatePortfolioConfig: async (description, currentConfig = {}, profileSummary = {}, retryHint = '') => {
    const messages = [
      {
        role: 'system',
        content: `You are Pathfolio Portfolio Designer. Return ONLY valid JSON with this shape:
{
  "updates": {
    "templateId": "developer" | "modern" | "minimal" | "classic" | "professional",
    "theme": "dark" | "light" | "minimal",
    "layout": "modern" | "grid" | "sidebar",
    "accentColor": "#hexcode",
    "typography": "Outfit, sans-serif" | "Inter, sans-serif" | "Merriweather, Georgia, serif" | "Roboto, sans-serif" | "JetBrains Mono, monospace",
    "showHeroSection": boolean,
    "showSkillsSection": boolean,
    "showProjectsSection": boolean,
    "showExperienceSection": boolean,
    "showEducationSection": boolean,
    "showContactSection": boolean,
    "sectionOrder": ["hero" | "about" | "skills" | "projects" | "experience" | "education" | "contact"],
    "customHeroHeadline": "string",
    "customBioSnippet": "string"
  },
  "changes": ["short description of each applied change"],
  "unsupported": ["short description of any requested feature that cannot be done via config"]
}
Rules:
- Only include keys in "updates" that the user asked to change (preserve earlier choices).
- Never output HTML, CSS, or JavaScript.
- Put any unsupported requests in "unsupported".
- Current config: ${JSON.stringify(currentConfig)}
- Profile summary: ${JSON.stringify(profileSummary)}
${retryHint ? `Previous output was invalid: ${retryHint}` : ''}`
      },
      { role: 'user', content: truncateInput(description, 2000) }
    ];
    return await callOpenAiApi({ messages, jsonMode: true });
  },

  generateResumeConfig: async (description, retryHint = '') => {
    const messages = [
      {
        role: 'system',
        content: `Return ONLY valid JSON representing resume style configuration. Never invent user experience or skills.
Allowed templateId: bronzor, kakuna, lapras, meowth, onyx, persian, porygon, rhyhorn, scizor, smeargle (1-col ATS-safe) or azurill, chikorita, ditgar, ditto, gengar, glalie, leafish, pikachu (2-col).
Shape: {"templateId":"onyx","focusArea":"Backend Development","fontFamily":"Inter, sans-serif","accentColor":"#1e293b","sectionSpacing":"compact","layoutPreference":"one-page","sectionOrder":["summary","experience","projects","skills","education","certifications","achievements"],"explanation":"string"}
${retryHint ? `Previous output was invalid: ${retryHint}` : ''}`
      },
      { role: 'user', content: truncateInput(description, 2000) }
    ];
    return await callOpenAiApi({ messages, jsonMode: true });
  },

  generateAtsOptimization: async (redactedResumeData, jobDescription = '', retryHint = '') => {
    const messages = [
      {
        role: 'system',
        content: `You are an expert ATS resume editor. Return ONLY valid JSON.
STRICT RULES:
- NEVER invent skills, tools, employers, dates, numbers, percentages, or achievements not in the original resumeData.
- Cover summary, experience descriptions, project descriptions, and skill ordering (reordering only existing skills).
- Shape: {"suggestions":[{"section":"summary"|"experience"|"projects"|"skills","itemIndex":0|null,"field":"summary"|"description"|"skills","originalText":"string","newText":"string","reason":"string"}],"recommendAtsSafeTemplate":boolean,"summaryNote":"string"}
${retryHint ? `Previous output was invalid: ${retryHint}` : ''}`
      },
      {
        role: 'user',
        content: JSON.stringify({
          resumeData: redactedResumeData,
          jobDescription: truncateInput(jobDescription, 6000)
        })
      }
    ];
    return await callOpenAiApi({ messages, jsonMode: true });
  }
};
