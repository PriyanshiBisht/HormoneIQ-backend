const express = require('express');
const router = express.Router();

// PCOS knowledge base for smart responses
const PCOS_KNOWLEDGE = {
  diet: {
    keywords: ['food', 'eat', 'diet', 'nutrition', 'meal', 'avoid', 'sugar', 'carb', 'protein'],
    response: `For PCOS/PCOD, diet plays a huge role in managing symptoms. Here's what helps:\n\n**Foods to include:**\n- High-fiber foods (vegetables, legumes, whole grains) — they slow digestion and reduce insulin spikes\n- Lean proteins (chicken, fish, eggs, lentils) — help with satiety and blood sugar stability\n- Anti-inflammatory foods (berries, fatty fish, leafy greens, turmeric, ginger)\n- Healthy fats (avocado, olive oil, nuts, seeds)\n\n**Foods to limit or avoid:**\n- Refined carbs and white sugar (rice, white bread, pastries) — cause insulin spikes\n- Processed and fried foods — increase inflammation\n- Dairy (for some women it worsens acne and androgen levels)\n- Caffeine in excess\n\nThe goal is keeping blood sugar stable throughout the day. Eating every 3-4 hours in smaller portions helps significantly.`
  },
  symptoms: {
    keywords: ['symptom', 'sign', 'period', 'irregular', 'acne', 'hair', 'weight', 'fatigue', 'tired', 'bloat'],
    response: `PCOS/PCOD symptoms vary from person to person. Common signs include:\n\n**Menstrual irregularities:**\n- Irregular, infrequent, or prolonged periods\n- Heavy bleeding or very light periods\n- Missed periods\n\n**Hormonal symptoms:**\n- Acne (especially on jaw, chin, back)\n- Excess facial or body hair (hirsutism)\n- Thinning hair or hair loss on scalp\n- Oily skin\n\n**Metabolic symptoms:**\n- Weight gain or difficulty losing weight\n- Fatigue and low energy\n- Insulin resistance\n- Dark patches of skin (acanthosis nigricans)\n\n**Other:**\n- Mood swings, anxiety, depression\n- Difficulty conceiving\n- Pelvic pain\n\nIf you're experiencing several of these, I'd recommend speaking with a gynaecologist for proper diagnosis.`
  },
  exercise: {
    keywords: ['exercise', 'workout', 'gym', 'yoga', 'walk', 'run', 'fitness', 'active', 'movement'],
    response: `Exercise is one of the most effective natural ways to manage PCOS. Here's what works best:\n\n**Best types of exercise for PCOS:**\n\n1. **Strength training (2-3x/week)** — builds muscle, improves insulin sensitivity significantly\n2. **Low-intensity cardio** — walking, swimming, cycling for 30-45 minutes daily\n3. **Yoga** — reduces cortisol and stress hormones which worsen PCOS\n4. **HIIT (1-2x/week max)** — effective but don't overdo it, excessive HIIT can raise cortisol\n\n**Tips:**\n- Aim for 150 minutes of moderate activity per week\n- Even 10-minute walks after meals improve blood sugar\n- Avoid over-exercising — it raises cortisol and can worsen hormonal imbalance\n- Consistency matters more than intensity\n\nStart small if you're new to exercise — even 20 minutes of walking daily makes a measurable difference.`
  },
  stress: {
    keywords: ['stress', 'anxiety', 'mental', 'mood', 'emotion', 'sad', 'depressed', 'overwhelm', 'cortisol'],
    response: `Stress and PCOS have a very direct relationship. Stress raises cortisol, which worsens insulin resistance and disrupts hormonal balance.\n\n**How stress affects PCOS:**\n- Elevated cortisol increases androgen production\n- Disrupts sleep, which further imbalances hormones\n- Can trigger emotional eating and blood sugar swings\n- Makes periods more irregular\n\n**Ways to manage stress with PCOS:**\n- **Sleep** — prioritise 7-9 hours, it's non-negotiable\n- **Yoga and meditation** — even 10 minutes daily reduces cortisol noticeably\n- **Journaling** — the Dumping Zone on this platform is a good place to start\n- **Breathwork** — 4-7-8 breathing or box breathing\n- **Nature walks** — movement + nature together significantly lower stress hormones\n- **Setting boundaries** — chronic people-pleasing is a major cortisol driver\n\nYou don't need to fix everything at once. Small, consistent stress management practices compound over time.`
  },
  fertility: {
    keywords: ['fertility', 'pregnant', 'pregnancy', 'conceive', 'baby', 'ovulation', 'ovulate'],
    response: `PCOS is one of the leading causes of fertility challenges, but it's important to know that most women with PCOS can conceive — often with some support.\n\n**Why PCOS affects fertility:**\n- Irregular or absent ovulation makes it harder to conceive naturally\n- Hormonal imbalance affects egg development\n- Insulin resistance can disrupt the reproductive cycle\n\n**What helps:**\n- **Lifestyle changes first** — weight loss of even 5-10% (if overweight) can restore ovulation in many women\n- **Dietary changes** — low-GI diet and reducing processed foods\n- **Inositol supplements** — Myo-inositol has strong evidence for improving ovulation\n- **Medical options** — letrozole, clomiphene, or other medications prescribed by a specialist\n- **IVF** — an option if other approaches don't work\n\nI'd strongly recommend booking a session with a gynaecologist on this platform for a personalised fertility plan.`
  },
  sleep: {
    keywords: ['sleep', 'insomnia', 'rest', 'tired', 'night', 'wake up'],
    response: `Sleep and PCOS are deeply connected. Poor sleep worsens insulin resistance, raises cortisol, disrupts hunger hormones, and makes every PCOS symptom harder to manage.\n\n**How PCOS disrupts sleep:**\n- Hormonal imbalances cause insomnia and restless sleep\n- Higher androgen levels can cause sleep apnea in some women\n- Anxiety and mood issues (common with PCOS) disrupt sleep quality\n\n**Tips to improve sleep with PCOS:**\n- Keep a consistent sleep/wake time — even on weekends\n- Avoid screens 45-60 minutes before bed\n- Keep the room cool and dark\n- Avoid caffeine after 2pm\n- Magnesium glycinate supplement (300-400mg before bed) can significantly improve sleep quality\n- Chamomile or ashwagandha tea in the evening\n- Avoid eating heavy meals within 2 hours of bedtime\n\nAim for 7-9 hours. Even one extra hour of sleep can make a noticeable difference in how you feel.`
  },
  weight: {
    keywords: ['weight', 'fat', 'lose', 'gain', 'obesity', 'bmi', 'belly', 'metabolism'],
    response: `Weight and PCOS have a complicated relationship. Not all women with PCOS are overweight — but when weight gain does occur, it tends to concentrate around the abdomen due to insulin resistance.\n\n**Why PCOS causes weight gain:**\n- Insulin resistance causes more glucose to be stored as fat\n- Higher androgen levels promote fat storage in the abdomen\n- Hormonal imbalances affect appetite-regulating hormones (ghrelin & leptin)\n\n**What actually works for PCOS weight management:**\n- Focus on blood sugar stability, not calorie restriction alone\n- Low-GI diet with adequate protein at every meal\n- Strength training is more effective than cardio alone for PCOS\n- Adequate sleep (lack of sleep increases appetite hormones)\n- Managing stress (cortisol promotes fat storage)\n- Inositol and berberine supplements have shown results\n\n**Important:** Weight loss doesn't need to be dramatic to help. Even 5-10% reduction can significantly improve insulin sensitivity and hormonal balance.`
  }
};

const DEFAULT_RESPONSES = [
  "That's a good question about PCOS/PCOD. Based on current understanding, the most important thing is to take a holistic approach — focusing on diet, movement, sleep, and stress management together. Would you like me to go deeper on any specific aspect?",
  "Managing PCOS is very personal — what works for one woman may not work for another. I'd suggest tracking your symptoms using the Tracker feature on this platform to identify your own patterns. Is there a specific symptom or area you'd like guidance on?",
  "This is something many women with PCOS deal with. The good news is that lifestyle changes — especially diet and exercise — can make a significant difference even before medical intervention. Would you like to know more about any specific approach?",
];

router.post('/', async (req, res) => {
  try {
    const { message } = req.body;
    const lowerMsg = message.toLowerCase();

    let reply = null;

    // Match against knowledge base
    for (const [topic, data] of Object.entries(PCOS_KNOWLEDGE)) {
      if (data.keywords.some(kw => lowerMsg.includes(kw))) {
        reply = data.response;
        break;
      }
    }

    // Greetings
    if (!reply && (lowerMsg.includes('hi') || lowerMsg.includes('hello') || lowerMsg.includes('hey'))) {
      reply = "Hello! I'm here to help with any questions about PCOS/PCOD. You can ask me about symptoms, diet, exercise, mental health, fertility, or anything else related to hormonal health. What's on your mind?";
    }

    // Thank you
    if (!reply && (lowerMsg.includes('thank') || lowerMsg.includes('thanks'))) {
      reply = "You're welcome. Remember — managing PCOS is a journey, not a destination. Small, consistent steps make a real difference. Feel free to ask anything else.";
    }

    // PCOS vs PCOD question
    if (!reply && (lowerMsg.includes('difference') || (lowerMsg.includes('pcod') && lowerMsg.includes('pcos')))) {
      reply = "Great question — PCOD and PCOS are often used interchangeably but they differ:\n\n**PCOD (Polycystic Ovarian Disease):**\n- Ovaries release immature eggs that accumulate as cysts\n- More common, less severe\n- Ovaries still produce hormones but in imbalanced amounts\n- Often manageable with lifestyle changes\n\n**PCOS (Polycystic Ovary Syndrome):**\n- A metabolic disorder, more complex\n- Involves insulin resistance and higher androgen production\n- Can affect multiple body systems\n- May require medical management in addition to lifestyle changes\n\nBoth can cause irregular periods, cysts, and hormonal imbalance. A proper diagnosis from a gynaecologist will determine which one applies to you.";
    }

    // Medication / treatment
    if (!reply && (lowerMsg.includes('medicine') || lowerMsg.includes('medication') || lowerMsg.includes('metformin') || lowerMsg.includes('birth control') || lowerMsg.includes('treatment'))) {
      reply = "Medical treatment for PCOS varies based on your specific symptoms and goals:\n\n**Common medications:**\n- **Metformin** — improves insulin sensitivity, often first-line treatment\n- **Birth control pills** — regulate periods and reduce androgen levels\n- **Spironolactone** — helps with acne and excess hair\n- **Letrozole/Clomiphene** — for fertility (induces ovulation)\n- **Inositol (supplement)** — Myo-inositol has strong evidence, widely recommended\n\nI'd always recommend consulting with a gynaecologist before starting any medication. You can book a session with a specialist through this platform for personalised advice.";
    }

    // Default fallback
    if (!reply) {
      reply = DEFAULT_RESPONSES[Math.floor(Math.random() * DEFAULT_RESPONSES.length)];
    }

    res.json({ reply });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
