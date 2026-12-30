const { AiServiceError, truncateInput } = require('./schemas');

const callOpenAiApi = async ({ messages, jsonMode = false, config = {} }) => {
  const providerName = config.name || 'openai-compatible';
  const baseUrl = (config.baseUrl || '').trim().replace(/\/+$/, '');
  const apiKey = (config.apiKey || '').trim();
  const model = (config.model || '').trim();
  const timeoutMs = config.timeoutMs || 25000;

  if (!baseUrl) {
    throw new AiServiceError(`${providerName} base URL is not configured.`, 503);
  }
  if (!apiKey) {
    throw new AiServiceError(`${providerName} API key is not configured.`, 503);
  }
  if (!model) {
    throw new AiServiceError(`${providerName} model is not configured.`, 503);
  }

  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiKey}`
  };

  if (baseUrl.includes('openrouter.ai')) {
    headers['HTTP-Referer'] = 'https://pathfolio.local';
    headers['X-Title'] = 'Pathfolio';
  }

  const body = {
    model,
    messages,
    temperature: jsonMode ? 0.3 : 0.7,
    max_tokens: 1024
  };

  if (jsonMode) {
    body.response_format = { type: 'json_object' };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  let response;
  try {
    response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
      signal: controller.signal
    });
  } catch (err) {
    if (err && err.name === 'AbortError') {
      throw new AiServiceError(`${providerName} request timed out.`, 504);
    }
    throw new AiServiceError(`Failed to reach ${providerName}: ${err.message}`, 502);
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    if (response.status === 429) {
      throw new AiServiceError(`${providerName} rate limit reached.`, 429);
    }
    if (response.status === 401 || response.status === 403) {
      throw new AiServiceError(`${providerName} API key was rejected.`, response.status);
    }
    if (response.status === 404 || response.status === 400) {
      throw new AiServiceError(`${providerName} rejected model or request (${response.status}): ${errText.slice(0, 160)}`, response.status);
    }
    throw new AiServiceError(`${providerName} API Error (${response.status}): ${errText.slice(0, 160)}`, response.status >= 500 ? response.status : 502);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new AiServiceError(`${providerName} returned an empty response.`, 502);
  }
  return content;
};

module.exports = {
  pingJson: async (config = {}) => {
    return await callOpenAiApi({
      messages: [
        { role: 'system', content: 'Return ONLY a JSON object: {"ok":true}' },
        { role: 'user', content: 'Ping' }
      ],
      jsonMode: true,
      config
    });
  },

  chat: async (userPrompt, userContext, config = {}) => {
    const skillsList = Array.isArray(userContext?.skills) && userContext.skills.length > 0
      ? userContext.skills.slice(0, 25).join(', ')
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
      { role: 'user', content: truncateInput(userPrompt, 1500) }
    ];
    return await callOpenAiApi({ messages, jsonMode: false, config });
  },

  generatePortfolioConfig: async (description, currentConfig = {}, profileSummary = {}, retryHint = '', config = {}) => {
    const messages = [
      {
        role: 'system',
        content: `You are Pathfolio Portfolio Designer. Return ONLY valid JSON:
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
${retryHint ? `Previous output was invalid: ${retryHint}` : ''}`
      },
      { role: 'user', content: truncateInput(description, 1500) }
    ];
    return await callOpenAiApi({ messages, jsonMode: true, config });
  },

  generateResumeConfig: async (description, retryHint = '', config = {}) => {
    const messages = [
      {
        role: 'system',
        content: `Return ONLY valid JSON representing resume style configuration. Never invent user experience or skills.
Allowed templateId: bronzor, kakuna, lapras, meowth, onyx, persian, porygon, rhyhorn, scizor, smeargle (1-col ATS-safe) or azurill, chikorita, ditgar, ditto, gengar, glalie, leafish, pikachu (2-col).
Shape: {"templateId":"onyx","focusArea":"Backend Development","fontFamily":"Inter, sans-serif","accentColor":"#1e293b","sectionSpacing":"compact","layoutPreference":"one-page","sectionOrder":["summary","experience","projects","skills","education","certifications","achievements"],"explanation":"string"}
${retryHint ? `Previous output was invalid: ${retryHint}` : ''}`
      },
      { role: 'user', content: truncateInput(description, 1500) }
    ];
    return await callOpenAiApi({ messages, jsonMode: true, config });
  },

  generateAtsSectionOptimization: async (sectionName, sectionData, jobDescription = '', retryHint = '', config = {}) => {
    const messages = [
      {
        role: 'system',
        content: `You are an expert ATS resume editor. Rewrite ONLY the "${sectionName}" section using ONLY facts already present in sectionData. Return ONLY valid JSON.
STRICT RULES:
- NEVER invent skills, tools, employers, titles, dates, numbers, percentages, or achievements not in sectionData.
- Shape: {"suggestions":[{"section":"${sectionName}","itemIndex":${sectionName === 'experience' || sectionName === 'projects' ? '0' : 'null'},"field":"${sectionName === 'summary' ? 'summary' : sectionName === 'skills' ? 'skills' : 'description'}","originalText":"string","newText":"string","reason":"string"}],"recommendAtsSafeTemplate":boolean,"summaryNote":"string"}
${retryHint ? `Previous output was invalid: ${retryHint}` : ''}`
      },
      {
        role: 'user',
        content: JSON.stringify({
          section: sectionName,
          sectionData,
          jobDescription: truncateInput(jobDescription, 2500)
        })
      }
    ];
    return await callOpenAiApi({ messages, jsonMode: true, config });
  }
};
