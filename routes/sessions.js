const express = require('express');
const router = express.Router();
const Session = require('../models/Session');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get all gynaecologists
router.get('/gynes', async (req, res) => {
  try {
    const gynes = await User.find({ role: 'gyne' }).select('-password');
    res.json(gynes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Book a session
router.post('/book', auth, async (req, res) => {
  try {
    const { gyneId, date, time, type, notes } = req.body;
    const gyne = await User.findById(gyneId);
    if (!gyne || gyne.role !== 'gyne') return res.status(404).json({ message: 'Gynaecologist not found' });

    const session = new Session({
      patient: req.user.id,
      gyne: gyneId,
      date, time, type, notes,
      fee: gyne.consultationFee
    });
    await session.save();
    res.json(session);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user's sessions
router.get('/my-sessions', auth, async (req, res) => {
  try {
    const filter = req.user.role === 'gyne'
      ? { gyne: req.user.id }
      : { patient: req.user.id };
    const sessions = await Session.find(filter)
      .populate('patient', 'name email')
      .populate('gyne', 'name specialization')
      .sort({ createdAt: -1 });
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update session status (gyne only)
router.patch('/:id/status', auth, async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (session.gyne.toString() !== req.user.id) return res.status(403).json({ message: 'Not authorized' });
    session.status = req.body.status;
    await session.save();
    res.json(session);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
