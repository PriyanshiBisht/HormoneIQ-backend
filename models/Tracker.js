const mongoose = require('mongoose');

const trackerSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: String, required: true }, // YYYY-MM-DD
  sleep: { type: Number, default: 0 }, // hours
  water: { type: Number, default: 0 }, // glasses
  steps: { type: Number, default: 0 },
  stress: { type: Number, default: 5 }, // 1-10 scale
  mood: { type: String, enum: ['great', 'good', 'okay', 'bad', 'terrible'], default: 'okay' },
  symptoms: [{ type: String }], // e.g. bloating, cramps, fatigue
  meals: {
    breakfast: { type: String, default: '' },
    lunch: { type: String, default: '' },
    dinner: { type: String, default: '' },
    snacks: { type: String, default: '' }
  },
  exercise: { type: String, default: '' },
  period: { type: Boolean, default: false },
  notes: { type: String, default: '' },
  // AI-generated suggestions stored here
  aiSuggestions: { type: String, default: '' },
  dietPlan: { type: String, default: '' }
});

module.exports = mongoose.model('Tracker', trackerSchema);
