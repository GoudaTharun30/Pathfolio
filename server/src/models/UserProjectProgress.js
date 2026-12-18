const mongoose = require('mongoose');

const userProjectProgressSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  projectSlug: { type: String, required: true },
  roadmapSlug: { type: String, required: true, index: true },
  status: {
    type: String,
    enum: ['not_started', 'in_progress', 'completed'],
    default: 'not_started'
  },
  startedAt: { type: Date },
  completedAt: { type: Date },
  githubUrl: { type: String, default: '' },
  liveUrl: { type: String, default: '' },
  demoUrl: { type: String, default: '' },
  reportUrl: { type: String, default: '' },
  role: { type: String, default: '' },
  notes: { type: String, default: '', maxlength: 1000 },
  checklist: [{
    step: { type: String, required: true },
    done: { type: Boolean, default: false }
  }],
  updatedAt: { type: Date, default: Date.now }
});

userProjectProgressSchema.index({ userId: 1, projectSlug: 1 }, { unique: true });

module.exports = mongoose.model('UserProjectProgress', userProjectProgressSchema);
