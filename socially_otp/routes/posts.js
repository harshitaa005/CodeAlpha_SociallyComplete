const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const User = require('../models/User');

const auth = (req, res, next) => {
  if (!req.session.userId) return res.json({ success: false, message: 'Not logged in' });
  next();
};

// Get feed posts
router.get('/feed', auth, async (req, res) => {
  try {
    const user = await User.findById(req.session.userId);
    const ids = [...user.following, req.session.userId];
    const posts = await Post.find({ user: { $in: ids } })
      .populate('user', 'username fullName avatar')
      .populate('comments.user', 'username fullName avatar')
      .sort({ createdAt: -1 })
      .limit(20);
    res.json({ success: true, posts });
  } catch (err) {
    res.json({ success: false, message: 'Error' });
  }
});

// Get all posts (Explore)
router.get('/explore', async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('user', 'username fullName avatar')
      .populate('comments.user', 'username fullName avatar')
      .sort({ createdAt: -1 })
      .limit(30);
    res.json({ success: true, posts });
  } catch (err) {
    console.error('Explore error:', err);
    res.json({ success: false });
  }
});

// Create post
router.post('/', auth, async (req, res) => {
  try {
    const { content } = req.body;
    if (!content) return res.json({ success: false, message: 'Content required' });

    const tags = (content.match(/#\w+/g) || []).map(t => t.toLowerCase());
    const post = await Post.create({ user: req.session.userId, content, tags });
    await post.populate('user', 'username fullName avatar');
    res.json({ success: true, post });
  } catch {
    res.json({ success: false });
  }
});

// Like/unlike post
router.post('/:id/like', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    const idx = post.likes.indexOf(req.session.userId);
    if (idx === -1) post.likes.push(req.session.userId);
    else post.likes.splice(idx, 1);
    await post.save();
    res.json({ success: true, likes: post.likes.length, liked: idx === -1 });
  } catch {
    res.json({ success: false });
  }
});

// Add comment
router.post('/:id/comment', auth, async (req, res) => {
  try {
    const { text } = req.body;
    const post = await Post.findById(req.params.id);
    post.comments.push({ user: req.session.userId, text });
    await post.save();
    await post.populate('comments.user', 'username fullName avatar');
    const newComment = post.comments[post.comments.length - 1];
    res.json({ success: true, comment: newComment });
  } catch {
    res.json({ success: false });
  }
});

// Get user posts
router.get('/user/:username', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username.toLowerCase() });
    if (!user) return res.json({ success: false });
    const posts = await Post.find({ user: user._id })
      .populate('user', 'username fullName avatar')
      .sort({ createdAt: -1 });
    res.json({ success: true, posts });
  } catch {
    res.json({ success: false });
  }
});

module.exports = router;
