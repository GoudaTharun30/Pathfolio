const mongoose = require('mongoose');

const DEFAULT_SECTION_ORDER = [
  'summary',
  'experience',
  'projects',
  'education',
  'skills',
  'certifications',
  'achievements'
];

const resumeSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  versionName: { type: String, default: 'Primary Resume' },
  templateId: { type: String, default: 'onyx' },
  customConfig: { type: Object, default: {} },
  resumeData: { type: Object, default: null },
  sectionOrder: { type: [String], default: DEFAULT_SECTION_ORDER },
  hiddenSections: { type: [String], default: [] },
  savedSnapshots: { type: Array, default: [] },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Resume', resumeSchema);
