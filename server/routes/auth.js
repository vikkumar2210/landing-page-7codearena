const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Lightweight fallback store if MongoDB isn't started locally yet
const memoryUsers = new Map();

function signToken(id) {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET || '7codearena_dev_jwt_secret_2026',
    { expiresIn: '7d' }
  );
}

function isDbConnected() {
  return mongoose.connection.readyState === 1;
}

function sanitizeUser(user) {
  return {
    id: user._id ? String(user._id) : user.id,
    fullName: user.fullName,
    username: user.username,
    email: user.email,
    role: user.role || 'developer',
    isPremium: Boolean(user.isPremium),
    rating: user.rating ?? 1200,
    rankTitle: user.rankTitle || 'Arena Challenger',
    solvedCount: user.solvedCount ?? 0,
    battlesWon: user.battlesWon ?? 0,
  };
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { fullName, username, email, password, role } = req.body;

    if (!fullName || !username || !email || !password) {
      return res.status(400).json({ message: 'Please fill in all required fields.' });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const cleanUsername = String(username).trim().toLowerCase();
    const hashedPassword = await bcrypt.hash(String(password), 10);

    if (isDbConnected()) {
      const existing = await User.findOne({
        $or: [{ email: cleanEmail }, { username: cleanUsername }],
      });
      if (existing) {
        return res.status(409).json({
          message:
            existing.email === cleanEmail
              ? 'An account with this email already exists.'
              : 'That username is already taken.',
        });
      }

      const user = await User.create({
        fullName: String(fullName).trim(),
        username: cleanUsername,
        email: cleanEmail,
        password: hashedPassword,
        role: ['developer', 'mentor', 'recruiter'].includes(role) ? role : 'developer',
      });

      const token = signToken(user._id);
      return res.status(201).json({ token, user: sanitizeUser(user), storage: 'mongodb' });
    }

    // Fallback when MongoDB is offline
    for (const u of memoryUsers.values()) {
      if (u.email === cleanEmail || u.username === cleanUsername) {
        return res.status(409).json({ message: 'Email or username already registered.' });
      }
    }
    const id = `mem_${Date.now()}`;
    const memUser = {
      id,
      fullName: String(fullName).trim(),
      username: cleanUsername,
      email: cleanEmail,
      password: hashedPassword,
      role: ['developer', 'mentor', 'recruiter'].includes(role) ? role : 'developer',
      isPremium: false,
      rating: 1200,
      rankTitle: 'Arena Challenger',
      solvedCount: 0,
      battlesWon: 0,
    };
    memoryUsers.set(id, memUser);
    const token = signToken(id);
    return res.status(201).json({ token, user: sanitizeUser(memUser), storage: 'memory' });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ message: 'Failed to create account.' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const cleanEmail = String(email).trim().toLowerCase();

    if (isDbConnected()) {
      const user = await User.findOne({ email: cleanEmail }).select('+password');
      if (!user) {
        return res.status(401).json({ message: 'Invalid email or password.' });
      }
      const match = await bcrypt.compare(String(password), user.password);
      if (!match) {
        return res.status(401).json({ message: 'Invalid email or password.' });
      }
      const token = signToken(user._id);
      return res.json({ token, user: sanitizeUser(user), storage: 'mongodb' });
    }

    const found = Array.from(memoryUsers.values()).find((u) => u.email === cleanEmail);
    if (!found) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }
    const match = await bcrypt.compare(String(password), found.password);
    if (!match) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }
    const token = signToken(found.id);
    return res.json({ token, user: sanitizeUser(found), storage: 'memory' });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Login failed.' });
  }
});

// GET /api/auth/me
router.get('/me', protect, async (req, res) => {
  try {
    if (isDbConnected() && mongoose.Types.ObjectId.isValid(req.userId)) {
      const user = await User.findById(req.userId);
      if (!user) return res.status(404).json({ message: 'User not found.' });
      return res.json({ user: sanitizeUser(user) });
    }
    const memUser = memoryUsers.get(req.userId);
    if (!memUser) return res.status(404).json({ message: 'User not found.' });
    return res.json({ user: sanitizeUser(memUser) });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to load profile.' });
  }
});

module.exports = router;
