const express = require('express');
const router = express.Router();
const User = require('../models/User');

const auth = (req, res, next) => {
  if (!req.session.userId) return res.json({ success: false, message: 'Not logged in' });
  next();
};

// Get user profile
router.get('/:username', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username.toLowerCase() })
      .select('-password')
      .populate('followers', 'username fullName avatar')
      .populate('following', 'username fullName avatar');
    if (!user) return res.json({ success: false, message: 'User not found' });
    res.json({ success: true, user });
  } catch {
    res.json({ success: false });
  }
});

// Follow/unfollow
router.post('/:username/follow', auth, async (req, res) => {
  try {
    const target = await User.findOne({ username: req.params.username.toLowerCase() });
    if (!target) return res.json({ success: false });
    if (target._id.toString() === req.session.userId) return res.json({ success: false, message: "Can't follow yourself" });

    const me = await User.findById(req.session.userId);
    const isFollowing = me.following.includes(target._id);

    if (isFollowing) {
      me.following.pull(target._id);
      target.followers.pull(req.session.userId);
    } else {
      me.following.push(target._id);
      target.followers.push(req.session.userId);
    }
    await me.save();
    await target.save();
    res.json({ success: true, following: !isFollowing, followerCount: target.followers.length });
  } catch {
    res.json({ success: false });
  }
});

// Get suggestions (users not followed)
router.get('/suggestions/list', auth, async (req, res) => {
  try {
    const me = await User.findById(req.session.userId);
    const exclude = [...me.following, me._id];
    const users = await User.find({ _id: { $nin: exclude } })
      .select('username fullName avatar followers')
      .limit(5);
    res.json({ success: true, users });
  } catch {
    res.json({ success: false });
  }
});

// Search users
router.get('/search/query', async (req, res) => {
  try {
    const q = req.query.q;
    if (!q) return res.json({ success: true, users: [] });
    const users = await User.find({
      $or: [
        { username: { $regex: q, $options: 'i' } },
        { fullName: { $regex: q, $options: 'i' } }
      ]
    }).select('username fullName avatar').limit(10);
    res.json({ success: true, users });
  } catch {
    res.json({ success: false });
  }
});

// Update bio
router.put('/me/bio', auth, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.session.userId, { bio: req.body.bio });
    res.json({ success: true });
  } catch {
    res.json({ success: false });
  }
});

module.exports = router;
