const express = require('express');
const router = express.Router();
const Feed = require('../models/Feed');
const auth = require('../middleware/auth');
const User = require('../models/User');

// Get all feed posts
router.get('/', auth, async (req, res) => {
  try {
    const posts = await Feed.find()
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create post
router.post('/', auth, async (req, res) => {
  try {
    const { content, achievement, achievementType } = req.body;
    const user = await User.findById(req.user.id);
    const post = new Feed({ user: req.user.id, content, achievement, achievementType });
    await post.save();
    await post.populate('user', 'name avatar');
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Like/unlike post
router.post('/:id/like', auth, async (req, res) => {
  try {
    const post = await Feed.findById(req.params.id);
    const idx = post.likes.indexOf(req.user.id);
    if (idx > -1) post.likes.splice(idx, 1);
    else post.likes.push(req.user.id);
    await post.save();
    res.json({ likes: post.likes.length, liked: idx === -1 });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add comment
router.post('/:id/comment', auth, async (req, res) => {
  try {
    const post = await Feed.findById(req.params.id);
    const user = await User.findById(req.user.id);
    post.comments.push({ user: req.user.id, userName: user.name, text: req.body.text });
    await post.save();
    res.json(post.comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
