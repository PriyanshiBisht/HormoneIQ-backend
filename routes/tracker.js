const express = require('express');
const router = express.Router();
const Tracker = require('../models/Tracker');
const auth = require('../middleware/auth');

// Generate smart suggestions based on tracker data
const generateSuggestions = (data) => {
  const suggestions = [];
  const dietPlan = [];

  if (data.sleep < 6) {
    suggestions.push("⚠️ You slept less than 6 hours. Poor sleep raises cortisol and worsens insulin resistance. Aim for 7-9 hours tonight.");
  } else if (data.sleep >= 7 && data.sleep <= 9) {
    suggestions.push("✅ Great sleep duration! Consistent quality sleep helps regulate hormones naturally.");
  }

  if (data.steps < 5000) {
    suggestions.push("🚶 Try to walk at least 5,000-10,000 steps daily. Movement improves insulin sensitivity significantly for PCOS.");
  } else if (data.steps >= 10000) {
    suggestions.push("🏆 Amazing step count! You're doing great for your hormonal health. Share this on the Feed!");
  }

  if (data.water < 6) {
    suggestions.push("💧 Drink more water! Aim for 8-10 glasses. Hydration supports kidney function and hormone flushing.");
  }

  if (data.stress > 7) {
    suggestions.push("🧘 High stress detected. Try 10 minutes of deep breathing or yoga. Cortisol spikes worsen PCOS symptoms.");
  }

  if (data.symptoms?.includes('bloating')) {
    suggestions.push("🌿 For bloating: avoid carbonated drinks, try ginger tea, and eat smaller meals throughout the day.");
    dietPlan.push("Anti-bloat diet: Avoid beans, cruciferous veggies for today. Focus on cooked vegetables, lean protein, and warm liquids.");
  }

  if (data.symptoms?.includes('fatigue')) {
    suggestions.push("⚡ For fatigue: Check your iron and B12 levels. Eat iron-rich foods like spinach and lentils.");
    dietPlan.push("Energy boost foods: Spinach smoothie for breakfast, lentil soup for lunch, grilled chicken with quinoa for dinner.");
  }

  if (data.symptoms?.includes('acne')) {
    suggestions.push("🌸 For acne: Reduce dairy and high-glycemic foods. Zinc-rich foods like pumpkin seeds can help.");
  }

  if (data.mood === 'bad' || data.mood === 'terrible') {
    suggestions.push("💜 Your mood matters. Consider journaling your feelings in the Dumping Zone. You're not alone in this journey.");
  }

  // Default diet plan if not already set
  if (dietPlan.length === 0) {
    dietPlan.push(
      "🌅 Breakfast: Oats with berries, chia seeds, and almond milk",
      "☀️ Lunch: Quinoa bowl with roasted veggies and tahini dressing",
      "🌙 Dinner: Grilled salmon/tofu with sweet potato and steamed broccoli",
      "🍎 Snacks: Apple with almond butter, or a handful of mixed nuts"
    );
  }

  return {
    suggestions: suggestions.length > 0 ? suggestions : ["✨ You're doing well today! Keep up the healthy habits."],
    dietPlan
  };
};

// Log today's data
router.post('/', auth, async (req, res) => {
  try {
    const { date, sleep, water, steps, stress, mood, symptoms, meals, exercise, period, notes } = req.body;
    
    let tracker = await Tracker.findOne({ user: req.user.id, date });
    
    const { suggestions, dietPlan } = generateSuggestions(req.body);
    
    if (tracker) {
      Object.assign(tracker, { sleep, water, steps, stress, mood, symptoms, meals, exercise, period, notes,
        aiSuggestions: suggestions.join('\n'), dietPlan: dietPlan.join('\n') });
    } else {
      tracker = new Tracker({ user: req.user.id, date, sleep, water, steps, stress, mood, symptoms, meals, exercise, period, notes,
        aiSuggestions: suggestions.join('\n'), dietPlan: dietPlan.join('\n') });
    }
    
    await tracker.save();
    res.json({ tracker, suggestions, dietPlan });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user's tracker history
router.get('/', auth, async (req, res) => {
  try {
    const entries = await Tracker.find({ user: req.user.id }).sort({ date: -1 }).limit(30);
    res.json(entries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get specific date
router.get('/:date', auth, async (req, res) => {
  try {
    const entry = await Tracker.findOne({ user: req.user.id, date: req.params.date });
    res.json(entry || null);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
