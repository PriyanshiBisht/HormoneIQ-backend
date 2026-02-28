const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');
const auth = require('../middleware/auth');

// Seed blogs if empty
const seedBlogs = async () => {
  const count = await Blog.countDocuments();
  if (count === 0) {
    await Blog.insertMany([
      {
        title: "Understanding PCOS: A Beginner's Guide",
        summary: "Learn what PCOD/PCOS is, why it happens, and how early lifestyle changes can support better long-term...",
        content: "PCOS (Polycystic Ovary Syndrome) is one of the most common hormonal disorders affecting women of reproductive age. It affects approximately 1 in 10 women worldwide. The condition is characterized by irregular periods, elevated androgen levels, and polycystic ovaries. Early diagnosis and lifestyle modifications can significantly improve quality of life. Key aspects include understanding insulin resistance, managing hormonal imbalances through diet, exercise, and stress management. Working with healthcare professionals to create a personalized plan is essential for long-term management.",
        category: "PCOD Basics",
        authorName: "Dr. Priya Sharma"
      },
      {
        title: "Smart Plate Planning for Hormone Balance",
        summary: "A simple approach to building balanced meals with protein, fiber, and healthy fats to reduce blood sugar...",
        content: "What you eat directly impacts your hormone levels. For women with PCOS, building a balanced plate is crucial. Focus on low-glycemic index foods, lean proteins, healthy fats, and plenty of fiber. Include anti-inflammatory foods like berries, leafy greens, and fatty fish. Avoid processed sugars and refined carbohydrates that spike insulin levels. Sample meal ideas: Breakfast - Greek yogurt with berries and chia seeds. Lunch - Quinoa bowl with roasted vegetables. Dinner - Grilled salmon with sweet potato and spinach.",
        category: "Diet Tips",
        authorName: "Nutritionist Meera Joshi"
      },
      {
        title: "Daily Habits That Help Regulate Cycles",
        summary: "From sleep timing to movement and stress care, these small but consistent habits can improve cycle...",
        content: "Regulating your menstrual cycle with PCOS requires consistent daily habits. Prioritize 7-9 hours of quality sleep as poor sleep disrupts cortisol and insulin. Move your body for at least 30 minutes daily - even walking counts. Practice stress management through yoga, meditation, or journaling. Limit alcohol and caffeine. Track your cycle to identify patterns. These small consistent actions compound over time to create meaningful hormonal balance.",
        category: "Lifestyle",
        authorName: "HormoneIQ Team"
      },
      {
        title: "Can You Have PCOS Without Weight Gain?",
        summary: "We break down common myths around body size, symptoms, and diagnosis so you can make informed...",
        content: "One of the biggest myths about PCOS is that it only affects overweight women. The truth: PCOS affects women of all body types. Lean PCOS is real and often underdiagnosed because doctors may not check for it in women who aren't overweight. Symptoms like irregular periods, acne, excess hair growth, and fertility challenges can occur regardless of weight. If you suspect PCOS, advocate for proper testing including blood work for androgens, insulin, and thyroid hormones, plus an ultrasound.",
        category: "Myths vs Facts",
        authorName: "HormoneIQ Team"
      },
      {
        title: "Recognizing Early Signs of Hormonal Imbalance",
        summary: "Irregular periods, acne, fatigue, and hair changes can all signal deeper hormonal shifts worth tracking early.",
        content: "Your body sends signals when hormones are out of balance. Early warning signs include irregular or missed periods, sudden weight changes, persistent acne especially along the jawline, excessive hair growth on face or body, thinning hair on the scalp, chronic fatigue, mood swings, and difficulty sleeping. Don't dismiss these as 'just stress'. Track your symptoms using apps or journals and bring this data to your healthcare provider for a comprehensive hormonal panel.",
        category: "Symptoms",
        authorName: "Dr. Anita Kapoor"
      },
      {
        title: "What to Eat During High-Symptom Days",
        summary: "Practical snack and meal options for days when symptoms flare, while still supporting insulin balance.",
        content: "High-symptom days with bloating, cramps, and fatigue call for gentle, nourishing foods. Opt for warm, easy-to-digest meals. Ginger and turmeric teas can reduce inflammation. Magnesium-rich foods like dark chocolate, avocado, and pumpkin seeds help with cramps. Stay hydrated - aim for 8-10 glasses of water. Avoid salt to reduce bloating. Small, frequent meals prevent blood sugar crashes. Comfort doesn't have to mean junk food - try warm oatmeal with cinnamon or a smoothie with spinach and banana.",
        category: "Diet Tips",
        authorName: "Nutritionist Meera Joshi"
      }
    ]);
    console.log('📚 Blog seed data added');
  }
};

seedBlogs();

// Get all blogs
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category && category !== 'All' ? { category } : {};
    const blogs = await Blog.find(filter).sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single blog
router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    res.json(blog);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Like blog
router.post('/:id/like', auth, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    const idx = blog.likes.indexOf(req.user.id);
    if (idx > -1) blog.likes.splice(idx, 1);
    else blog.likes.push(req.user.id);
    await blog.save();
    res.json({ likes: blog.likes.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
