const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name required'], trim: true },
  description: { type: String, default: '' },
  status: { type: String, enum: ['active','completed','archived'], default: 'active' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true }); // adds createdAt & updatedAt automatically

module.exports = mongoose.model('Project', projectSchema);