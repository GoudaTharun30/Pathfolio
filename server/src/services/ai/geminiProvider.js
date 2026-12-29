const env = require('../../config/environment');
const { AiServiceError, truncateInput } = require('./schemas');

const callGeminiApi = async ({ systemInstruction, userContent, jsonMode = false }) => {
  if (!env.GEMINI_API_KEY) {
    throw new AiServiceError('GEMINI_API_KEY is not configured in environment.', 503);
  }

  const model = encodeURIComponent(env.GEMINI_MODEL || 'gemini-3.8-flash');
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;

  const payload = {
    systemInstruction: {
      parts: [{ text: systemInstruction }]
    },
    contents: [
      {
        role: 'user',
        parts: [{ text: userContent }]
      }
    ]
  };

  if (jsonMode) {
    payload.generationConfig = {
      responseMimeType: 'application/json'
    };
  }

  let response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    throw new AiServiceError(`Failed to reach Gemini API: ${err.message}`, 502);
  }

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    if (response.status === 429) {
      throw new AiServiceError('Gemini API rate limit reached. Please try again shortly.', 429);
    }
    if (response.status === 401 || response.status === 403) {
      throw new AiServiceError('Gemini API key was rejected. Check GEMINI_API_KEY in .env.', 502);
    }
    throw new AiServiceError(`Gemini API Error (${response.status}): ${errText.slice(0, 200)}`, 502);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new AiServiceError('Gemini returned an empty response.', 502);
  }
  return text;
};

module.exports = {
  chat: async (userPrompt, userContext) => {
    const skillsList = Array.isArray(userContext?.skills) && userContext.skills.length > 0
      ? userContext.skills.join(', ')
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
      userContent: truncateInput(userPrompt, 2000),
      jsonMode: false
    });
  },

  generatePortfolioConfig: async (description, currentConfig = {}, profileSummary = {}, retryHint = '') => {
    const systemInstruction = `You are Pathfolio Portfolio Designer. Convert the user's request into a JSON object with this exact shape:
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
- Only include keys in "updates" that the user asked to change (preserve earlier choices by omitting unchanged keys).
- Never output HTML, CSS, or JavaScript.
- If the user asks for something unsupported (e.g. custom animations, videos, raw CSS/JS, third-party embeds, or inventing profile facts), leave it out of "updates" and explain it in "unsupported".
- Current config: ${JSON.stringify(currentConfig)}
- Profile summary: ${JSON.stringify(profileSummary)}
${retryHint ? `Previous output was invalid: ${retryHint}` : ''}`;

    return await callGeminiApi({
      systemInstruction,
      userContent: truncateInput(description, 2000),
      jsonMode: true
    });
  },

  generateResumeConfig: async (description, retryHint = '') => {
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
  "explanation": "Brief 1-sentence reason for this layout without inventing any user experience or skills"
}
${retryHint ? `Previous output was invalid: ${retryHint}` : ''}`;

    return await callGeminiApi({
      systemInstruction,
      userContent: truncateInput(description, 2000),
      jsonMode: true
    });
  },

  generateAtsOptimization: async (redactedResumeData, jobDescription = '', retryHint = '') => {
    const systemInstruction = `You are an expert ATS resume editor. Improve phrasing for clarity, impact, and ATS keyword alignment using ONLY facts already present in the user's resume data.
STRICT RULES:
- NEVER invent skills, technologies, tools, employers, job titles, dates, numbers, percentages, or achievements not present in the original resume data.
- Cover: summary ("section": "summary", "field": "summary", "itemIndex": null), experience descriptions ("section": "experience", "field": "description", "itemIndex": 0..N), project descriptions ("section": "projects", "field": "description", "itemIndex": 0..N), and skill ordering ("section": "skills", "field": "skills", "itemIndex": null, comma-separated reordered skills from the exact existing skills list).
- Return JSON matching this exact shape:
{
  "suggestions": [
    {
      "section": "summary" | "experience" | "projects" | "skills",
      "itemIndex": 0 | null,
      "field": "summary" | "description" | "skills",
      "originalText": "exact original text",
      "newText": "improved ATS-friendly text using only existing facts",
      "reason": "brief 1-sentence explanation"
    }
  ],
  "recommendAtsSafeTemplate": true | false,
  "summaryNote": "brief overall ATS note"
}
${retryHint ? `Previous output was invalid: ${retryHint}` : ''}`;

    const userContent = JSON.stringify({
      resumeData: redactedResumeData,
      jobDescription: truncateInput(jobDescription, 6000)
    });

    return await callGeminiApi({
      systemInstruction,
      userContent,
      jsonMode: true
    });
  }
};
