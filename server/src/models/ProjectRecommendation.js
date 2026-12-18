const mongoose = require('mongoose');

const projectRecommendationSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  roadmapSlug: { type: String, required: true, index: true },
  title: { type: String, required: true },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], required: true },
  recommendedOrder: { type: Number, required: true }, // 1 to 5
  description: { type: String, required: true },
  whyBuildIt: { type: String, default: '' },
  estimatedTime: { type: String, default: '1-2 weeks' },
  technologies: [{ type: String }],
  skillsLearned: [{ type: String }],
  features: [{ type: String }],
  prerequisites: [{ type: String }],
  resumeValue: { type: String, default: 'High' },
  portfolioValue: { type: String, default: 'High' },
  developmentSteps: [{ type: String }],
  relatedTopicIds: [{ type: String }],
  unlocksAfterTopicIds: [{ type: String }],
  tools: [{ type: String }],
  estimatedCost: { type: String, default: 'Free' },
  hardwareNeeded: [{ type: String }],
  teamSize: { type: String, default: 'Solo' },
  deliverables: [{ type: String }],
  evaluationCriteria: [{ type: String }],
  extensions: [{ type: String }],
  resources: [{
    title: { type: String },
    type: { type: String },
    url: { type: String }
  }],
  tags: [{ type: String }],
  version: { type: Number, default: 1 },
  source: { type: String, enum: ['curated', 'roadmap-embedded'], default: 'curated' }
});

module.exports = mongoose.model('ProjectRecommendation', projectRecommendationSchema);
