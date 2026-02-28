const mongoose = require('mongoose');

const feedSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  achievement: { type: String, default: '' }, // e.g. "10k steps", "7hrs sleep"
  achievementType: { type: String, enum: ['steps', 'sleep', 'water', 'exercise', 'mood', 'milestone', 'other'], default: 'other' },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  comments: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    userName: String,
    text: String,
    createdAt: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Feed', feedSchema);
