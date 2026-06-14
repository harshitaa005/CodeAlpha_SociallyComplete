const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { sendOTP } = require('../utils/mailer');

// In-memory OTP store: { email: { otp, expiresAt, userData } }
const otpStore = {};

// ── STEP 1: Send OTP ──
router.post('/send-otp', async (req, res) => {
  try {
    const { fullName, username, email, password } = req.body;

    if (!fullName || !username || !email || !password)
      return res.json({ success: false, message: 'All fields required' });

    if (password.length < 6)
      return res.json({ success: false, message: 'Password must be at least 6 characters' });

    const existingUser = await User.findOne({ $or: [{ email }, { username: username.toLowerCase() }] });
    if (existingUser)
      return res.json({ success: false, message: 'Email or username already taken' });

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

    // Store temporarily
    otpStore[email] = { otp, expiresAt, userData: { fullName, username, email, password } };

    // Send email
    await sendOTP(email, otp);

    res.json({ success: true, message: 'OTP sent to your email' });
  } catch (err) {
    console.error('OTP send error:', err);
    res.json({ success: false, message: 'Failed to send OTP. Check email config in .env' });
  }
});

// ── STEP 2: Verify OTP & Create Account ──
router.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body;

    const record = otpStore[email];
    if (!record)
      return res.json({ success: false, message: 'No OTP found. Please signup again.' });

    if (Date.now() > record.expiresAt) {
      delete otpStore[email];
      return res.json({ success: false, message: 'OTP expired. Please signup again.' });
    }

    if (record.otp !== otp.trim())
      return res.json({ success: false, message: 'Incorrect OTP. Try again.' });

    // OTP correct — create user
    const { fullName, username, password } = record.userData;
    await User.create({ fullName, username, email, password });
    delete otpStore[email];

    res.json({ success: true, message: 'Account created! Please login.' });
  } catch (err) {
    console.error('Verify OTP error:', err);
    res.json({ success: false, message: 'Server error' });
  }
});

// ── Resend OTP ──
router.post('/resend-otp', async (req, res) => {
  try {
    const { email } = req.body;
    const record = otpStore[email];
    if (!record)
      return res.json({ success: false, message: 'Session expired. Please signup again.' });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    record.otp = otp;
    record.expiresAt = Date.now() + 10 * 60 * 1000;

    await sendOTP(email, otp);
    res.json({ success: true, message: 'OTP resent!' });
  } catch (err) {
    res.json({ success: false, message: 'Failed to resend OTP' });
  }
});

// ── Login ──
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.json({ success: false, message: 'Invalid credentials' });

    const match = await user.comparePassword(password);
    if (!match) return res.json({ success: false, message: 'Invalid credentials' });

    req.session.userId = user._id;
    req.session.username = user.username;
    res.json({ success: true, username: user.username });
  } catch (err) {
    res.json({ success: false, message: 'Server error' });
  }
});

// ── Logout ──
router.post('/logout', (req, res) => {
  req.session.destroy();
  res.json({ success: true });
});

// ── Check session ──
router.get('/me', async (req, res) => {
  if (!req.session.userId) return res.json({ loggedIn: false });
  try {
    const user = await User.findById(req.session.userId).select('-password');
    res.json({ loggedIn: true, user });
  } catch {
    res.json({ loggedIn: false });
  }
});

module.exports = router;
