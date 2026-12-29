const { getDbState, memoryStore } = require('../config/database');
const Profile = require('../models/Profile');
const UserLearningPath = require('../models/UserLearningPath');
const aiService = require('../services/ai/aiService');

const chatWithAi = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Message prompt is required.' });
    }

    const { useMemoryStore } = getDbState();
    let profileData, activePath;

    if (useMemoryStore) {
      profileData = (memoryStore.profiles || []).find(p => p.userId === userId);
      const userPaths = (memoryStore.learningPlans || []).filter(lp => lp.userId === userId);
      activePath = userPaths.find(p => p.isActive) || userPaths[0] || null;
    } else {
      profileData = await Profile.findOne({ userId }).lean();
      activePath = await UserLearningPath.findOne({ userId, isActive: true }).lean()
        || await UserLearningPath.findOne({ userId }).sort({ createdAt: -1 }).lean();
    }

    const allTopics = (activePath?.weeks || []).flatMap(w => w.topics || []).filter(t => t.type !== 'milestone');
    const completedTasksCount = allTopics.filter(t => t.completed || t.isCompleted).length;
    const totalTasksCount = allTopics.length;

    const userContext = {
      fullName: profileData?.basicInfo?.fullName || req.user.name,
      activeRoadmapTitle: activePath?.roadmapTitle || 'Software Engineer',
      skills: Array.isArray(profileData?.skills) ? profileData.skills : [],
      learningProgress: `${completedTasksCount}/${totalTasksCount} tasks completed`
    };

    const reply = await aiService.chat(prompt, userContext);

    res.json({
      reply,
      userContextSummary: {
        roadmap: userContext.activeRoadmapTitle,
        skillsCount: userContext.skills.length
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  chatWithAi
};
