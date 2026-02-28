const mongoose = require('mongoose');

const dumpSchema = new mongoose.Schema({
  content: { type: String, required: true },
  mood: { type: String, enum: ['anxious', 'sad', 'angry', 'overwhelmed', 'lonely', 'hopeful', 'relieved'], default: 'overwhelmed' },
  hearts: { type: Number, default: 0 }, // anonymous support
  createdAt: { type: Date, default: Date.now }
  // No user reference - completely anonymous
});

module.exports = mongoose.model('Dump', dumpSchema);
