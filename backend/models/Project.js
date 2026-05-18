const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  status: {
    type: String,
    enum: ['active', 'completed', 'on-hold'],
    default: 'active'
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Update updatedAt on save
projectSchema.pre('save', next => {
  if (!this.isModified()) return next();
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Project', projectSchema);