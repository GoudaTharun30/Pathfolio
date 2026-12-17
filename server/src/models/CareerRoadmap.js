const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  title: { type: String },
  type: { type: String },
  url: { type: String }
}, { _id: false });

const topicSchema = new mongoose.Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  importance: {
    type: String,
    enum: ['essential', 'important', 'advanced', 'optional'],
    default: 'essential'
  },
  difficulty: { type: String, default: 'beginner' }, // beginner, intermediate, advanced
  estimatedHours: { type: Number, default: 4 },
  description: { type: String, default: '' },
  whyItMatters: { type: String, default: '' },
  prerequisites: [{ type: String }],
  skills: [{ type: String }],
  concepts: [{ type: String }],
  resources: [resourceSchema],
  practiceIdeas: [{ type: String }]
}, { _id: false });

const levelSchema = new mongoose.Schema({
  level: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  topics: [topicSchema]
}, { _id: false });

const embeddedProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'easy' },
  description: { type: String, default: '' },
  whyBuildIt: { type: String, default: '' },
  estimatedTime: { type: String, default: '' },
  technologies: [{ type: String }],
  skillsLearned: [{ type: String }],
  skills: [{ type: String }],
  features: [{ type: String }],
  developmentSteps: [{ type: String }],
  relatedTopicIds: [{ type: String }]
}, { _id: false });

const careerInfoSchema = new mongoose.Schema({
  jobRoles: [{ type: String }],
  certifications: [{ type: String }],
  typicalEmployers: [{ type: String }],
  entryRoute: { type: String, default: '' },
  futureOutlook: { type: String, default: '' }
}, { _id: false });

const careerRoadmapSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  category: { type: String, required: true },
  branches: [{ type: String, required: true }],
  description: { type: String, required: true },
  requiredSkills: [{ type: String }],
  tags: [{ type: String }],
  version: { type: Number, default: 1 },
  careerInfo: { type: careerInfoSchema, default: () => ({}) },
  levels: [levelSchema],
  projects: [embeddedProjectSchema],
  interviewPreparation: [{ type: String }],
  recommendedResources: [resourceSchema]
});

module.exports = mongoose.model('CareerRoadmap', careerRoadmapSchema);

