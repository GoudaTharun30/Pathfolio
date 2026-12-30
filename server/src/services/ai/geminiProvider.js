const env = require('../../config/environment');
const { AiServiceError, truncateInput } = require('./schemas');

const callGeminiApi = async ({ systemInstruction, userContent, jsonMode = false, config = {} }) => {
  const apiKey = (config.apiKey !== undefined ? config.apiKey : env.GEMINI_API_KEY || '').trim();
  const modelName = (config.model || env.GEMINI_MODEL || 'gemini-3.8-flash').trim();
  const timeoutMs = config.timeoutMs || 25000;

  if (!apiKey) {
    throw new AiServiceError('GEMINI_API_KEY is not configured in environment.', 503);
  }

  const model = encodeURIComponent(modelName);
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const payload = {
    systemInstruction: {
      parts: [{ text: systemInstruction }]
    },
    contents: [
      {
        role: 'user',
        parts: [{ text: userContent }]
      }
    ],
    generationConfig: {
      maxOutputTokens: 1024
    }
  };

  if (jsonMode) {
    payload.generationConfig.responseMimeType = 'application/json';
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  let response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
  } catch (err) {
    if (err && err.name === 'AbortError') {
      throw new AiServiceError('Gemini API request timed out.', 504);
    }
    throw new AiServiceError(`Failed to reach Gemini API: ${err.message}`, 502);
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    if (response.status === 429) {
      throw new AiServiceError('Gemini API rate limit reached.', 429);
    }
    if (response.status === 401 || response.status === 403) {
      throw new AiServiceError('Gemini API key was rejected.', response.status);
    }
    if (response.status === 404 || response.status === 400) {
      throw new AiServiceError(`Gemini rejected model or request (${response.status}): ${errText.slice(0, 160)}`, response.status);
    }
    throw new AiServiceError(`Gemini API Error (${response.status}): ${errText.slice(0, 160)}`, response.status >= 500 ? response.status : 502);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new AiServiceError('Gemini returned an empty response.', 502);
  }
  return text;
};

module.exports = {
  pingJson: async (config = {}) => {
    return await callGeminiApi({
      systemInstruction: 'Return ONLY a JSON object: {"ok":true}',
      userContent: 'Ping',
      jsonMode: true,
      config
    });
  },

  chat: async (userPrompt, userContext, config = {}) => {
    const skillsList = Array.isArray(userContext?.skills) && userContext.skills.length > 0
      ? userContext.skills.slice(0, 25).join(', ')
      : 'None listed on profile yet';

    const systemInstruction = `You are Pathfolio AI, an expert career mentor for software developers.
User Details:
- Name: ${userContext?.fullName || 'User'}
- Active Career Path: ${userContext?.activeRoadmapTitle || 'Software Engineer'}
- Skills: ${skillsList}
- Learning Progress: ${userContext?.learningProgress || 'Not started'}

If the user has no skills listed on their profile yet, mention that honestly and suggest adding skills in their Profile rather than assuming skills.
Provide concise, friendly, practical advice formatted in Markdown.`;

    return await callGeminiApi({
      systemInstruction,
      userContent: truncateInput(userPrompt, 1500),
      jsonMode: false,
      config
    });
  },

  generatePortfolioConfig: async (description, currentConfig = {}, profileSummary = {}, retryHint = '', config = {}) => {
    const systemInstruction = `You are Pathfolio Portfolio Designer. Return ONLY valid JSON:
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
- Put unsupported requests in "unsupported".
- Current config: ${JSON.stringify(currentConfig)}
- Profile summary: ${JSON.stringify(profileSummary)}
${retryHint ? `Previous output was invalid: ${retryHint}` : ''}`;

    return await callGeminiApi({
      systemInstruction,
      userContent: truncateInput(description, 1500),
      jsonMode: true,
      config
    });
  },

  generateResumeConfig: async (description, retryHint = '', config = {}) => {
    const systemInstruction = `Convert the user's resume style request into a valid JSON object.
Available templateId values:
- One-column ATS-safe: "bronzor", "kakuna", "lapras", "meowth", "onyx", "persian", "porygon", "rhyhorn", "scizor", "smeargle"
- Two-column: "azurill", "chikorita", "ditgar", "ditto", "gengar", "glalie", "leafish", "pikachu"

Return JSON matching this exact shape:
{
  "templateId": "onyx",
  "focusArea": "string",
  "fontFamily": "Inter, sans-serif" | "Merriweather, Georgia, serif" | "Roboto, sans-serif" | "Outfit, sans-serif",
  "accentColor": "#hexcode",
  "sectionSpacing": "compact" | "normal" | "relaxed",
  "layoutPreference": "auto" | "one-page",
  "sectionOrder": ["summary", "experience", "projects", "education", "skills", "certifications", "achievements"],
  "explanation": "Brief 1-sentence reason without inventing experience or skills"
}
${retryHint ? `Previous output was invalid: ${retryHint}` : ''}`;

    return await callGeminiApi({
      systemInstruction,
      userContent: truncateInput(description, 1500),
      jsonMode: true,
      config
    });
  },

  generateAtsSectionOptimization: async (sectionName, sectionData, jobDescription = '', retryHint = '', config = {}) => {
    const systemInstruction = `You are an expert ATS resume editor. Rewrite ONLY the "${sectionName}" section using ONLY facts already present in sectionData.
STRICT RULES:
- NEVER invent skills, tools, employers, titles, dates, numbers, percentages, or achievements not in sectionData.
- Return ONLY JSON matching this exact shape:
{
  "suggestions": [
    {
      "section": "${sectionName}",
      "itemIndex": ${sectionName === 'experience' || sectionName === 'projects' ? '0' : 'null'},
      "field": "${sectionName === 'summary' ? 'summary' : sectionName === 'skills' ? 'skills' : 'description'}",
      "originalText": "exact original text",
      "newText": "improved ATS-friendly text using only existing facts",
      "reason": "brief 1-sentence explanation"
    }
  ],
  "recommendAtsSafeTemplate": true | false,
  "summaryNote": "brief note"
}
${retryHint ? `Previous output was invalid: ${retryHint}` : ''}`;

    const userContent = JSON.stringify({
      section: sectionName,
      sectionData,
      jobDescription: truncateInput(jobDescription, 2500)
    });

    return await callGeminiApi({
      systemInstruction,
      userContent,
      jsonMode: true,
      config
    });
  }
};
