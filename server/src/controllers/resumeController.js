const { getDbState, memoryStore } = require('../config/database');
const Resume = require('../models/Resume');
const Profile = require('../models/Profile');
const aiService = require('../services/ai/aiService');
const {
  redactResumeData,
  checkResumeCompleteness,
  filterHallucinatedSuggestions,
  computeJdKeywordMatch
} = require('../services/ai/atsGuard');

const DEFAULT_SECTION_ORDER = [
  'summary',
  'experience',
  'projects',
  'education',
  'skills',
  'certifications',
  'achievements'
];

const DEFAULT_CUSTOM_CONFIG = {
  focusArea: 'Software Engineering',
  fontFamily: 'Inter, sans-serif',
  fontSize: 11.5,
  headingFontSize: 13,
  accentColor: '#2563eb',
  sectionSpacing: 'normal',
  pageMargin: 'standard',
  layoutPreference: 'auto'
};

const getResume = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { useMemoryStore } = getDbState();

    let userProfile, resumeData;

    if (useMemoryStore) {
      userProfile = memoryStore.profiles.find(p => p.userId === userId);
      resumeData = memoryStore.resumes.find(r => r.userId === userId);
    } else {
      userProfile = await Profile.findOne({ userId });
      resumeData = await Resume.findOne({ userId });
    }

    if (!resumeData) {
      resumeData = {
        templateId: 'onyx',
        versionName: 'Primary Resume',
        customConfig: { ...DEFAULT_CUSTOM_CONFIG },
        resumeData: null,
        sectionOrder: [...DEFAULT_SECTION_ORDER],
        hiddenSections: []
      };
    }

    res.json({
      resumeConfig: resumeData,
      profileData: userProfile
    });
  } catch (error) {
    next(error);
  }
};

const saveResume = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const {
      templateId,
      customConfig,
      resumeData,
      sectionOrder,
      hiddenSections,
      versionName
    } = req.body;
    const { useMemoryStore } = getDbState();

    const updateFields = {
      updatedAt: new Date()
    };
    if (templateId !== undefined) updateFields.templateId = String(templateId);
    if (customConfig !== undefined) updateFields.customConfig = customConfig;
    if (resumeData !== undefined) updateFields.resumeData = resumeData;
    if (Array.isArray(sectionOrder)) updateFields.sectionOrder = sectionOrder;
    if (Array.isArray(hiddenSections)) updateFields.hiddenSections = hiddenSections;
    if (versionName !== undefined) updateFields.versionName = String(versionName);

    if (useMemoryStore) {
      let r = memoryStore.resumes.find(item => item.userId === userId);
      if (r) {
        Object.assign(r, updateFields);
      } else {
        r = {
          userId,
          versionName: 'Primary Resume',
          templateId: 'onyx',
          customConfig: { ...DEFAULT_CUSTOM_CONFIG },
          resumeData: null,
          sectionOrder: [...DEFAULT_SECTION_ORDER],
          hiddenSections: [],
          ...updateFields
        };
        memoryStore.resumes.push(r);
      }
      return res.json({ message: 'Resume design saved!', resume: r });
    } else {
      const r = await Resume.findOneAndUpdate(
        { userId },
        { $set: updateFields },
        { new: true, upsert: true }
      );
      return res.json({ message: 'Resume design saved!', resume: r });
    }
  } catch (error) {
    next(error);
  }
};

const aiCustomizeResume = async (req, res, next) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required.' });
    }

    const aiConfig = await aiService.generateResumeConfig(prompt);
    res.json({
      message: 'AI Resume Configuration generated successfully!',
      aiConfig
    });
  } catch (error) {
    next(error);
  }
};

const atsOptimizeResume = async (req, res, next) => {
  try {
    const { resumeData, jobDescription } = req.body;
    if (!resumeData || typeof resumeData !== 'object') {
      return res.status(400).json({ error: 'resumeData is required.' });
    }

    const redacted = redactResumeData(resumeData);
    const completeness = checkResumeCompleteness(redacted);
    if (completeness.isNearlyEmpty) {
      return res.status(400).json({
        error: `Please add your ${completeness.missingFields.join(', ')} before running ATS optimization.`,
        missingFields: completeness.missingFields
      });
    }

    const { matchedKeywords, missingKeywords } = computeJdKeywordMatch(redacted, jobDescription || '');
    const aiResult = await aiService.generateAtsOptimization(redacted, jobDescription || '');
    const { accepted, rejectedCount } = filterHallucinatedSuggestions(aiResult.suggestions || [], redacted);

    res.json({
      suggestions: accepted,
      rejectedCount,
      matchedKeywords,
      missingKeywords,
      recommendAtsSafeTemplate: Boolean(aiResult.recommendAtsSafeTemplate),
      summaryNote: aiResult.summaryNote || ''
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getResume,
  saveResume,
  aiCustomizeResume,
  atsOptimizeResume
};
