const express = require('express');
const router = express.Router();
const Dump = require('../models/Dump');

// Get recent anonymous dumps
router.get('/', async (req, res) => {
  try {
    const dumps = await Dump.find().sort({ createdAt: -1 }).limit(20);
    res.json(dumps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Post anonymous dump
router.post('/', async (req, res) => {
  try {
    const { content, mood } = req.body;
    if (!content || content.trim().length === 0) return res.status(400).json({ message: 'Content required' });
    const dump = new Dump({ content, mood });
    await dump.save();
    res.json(dump);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Send heart support
router.post('/:id/heart', async (req, res) => {
  try {
    const dump = await Dump.findById(req.params.id);
    dump.hearts += 1;
    await dump.save();
    res.json({ hearts: dump.hearts });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
