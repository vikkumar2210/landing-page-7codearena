const express = require('express');
const mongoose = require('mongoose');
const ArenaFeature = require('../models/ArenaFeature');
const Feedback = require('../models/Feedback');
const { DEFAULT_FEATURES } = require('../data/defaults');

const router = express.Router();
const memoryFeedback = [];

function isDbConnected() {
  return mongoose.connection.readyState === 1;
}

// GET /api/arena/features
router.get('/features', async (req, res) => {
  try {
    if (isDbConnected()) {
      const docs = await ArenaFeature.find().sort({ order: 1 }).lean();
      if (docs.length > 0) {
        return res.json({ features: docs, source: 'mongodb' });
      }
    }
    return res.json({ features: DEFAULT_FEATURES, source: 'default' });
  } catch (err) {
    return res.json({ features: DEFAULT_FEATURES, source: 'default' });
  }
});

// GET /api/arena/stats
router.get('/stats', async (req, res) => {
  res.json({
    developers: '120K+',
    problems: '2,500+',
    battlesToday: '1,420',
    hiringPartners: '240+',
    dbConnected: isDbConnected(),
  });
});

// GET /api/arena/regional-stats
router.get('/regional-stats', async (req, res) => {
  res.json({
    totalUsers: 36820,
    topState: { name: 'Bihar', users: 12840 },
    topStates: [
      { rank: 1, name: 'Bihar', users: 12840, share: 100, accent: 'orange' },
      { rank: 2, name: 'Uttar Pradesh', users: 8520, share: 66, accent: 'blue' },
      { rank: 3, name: 'Delhi', users: 5430, share: 42, accent: 'blue' },
      { rank: 4, name: 'Jharkhand', users: 4960, share: 39, accent: 'blue' },
      { rank: 5, name: 'Maharashtra', users: 4410, share: 34, accent: 'blue' },
    ],
    allStates: {
      'All India': 36820,
      Bihar: 12840,
      'Uttar Pradesh': 8520,
      Delhi: 5430,
      Jharkhand: 4960,
      Maharashtra: 4410,
      Rajasthan: 2140,
      'Madhya Pradesh': 1890,
      Gujarat: 1750,
      Karnataka: 2980,
      'Tamil Nadu': 1620,
      'West Bengal': 2340,
      Telangana: 1580,
    },
    source: isDbConnected() ? 'mongodb' : 'default',
  });
});

// POST /api/feedback
router.post('/feedback', async (req, res) => {
  try {
    const { name, email, category, rating, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email, and message are required.' });
    }

    if (isDbConnected()) {
      const saved = await Feedback.create({
        name: String(name).trim(),
        email: String(email).trim().toLowerCase(),
        category: category || 'General',
        rating: Number(rating) || 5,
        message: String(message).trim(),
      });
      return res.status(201).json({
        message: 'Thank you! Your feedback has been saved.',
        feedback: saved,
        storage: 'mongodb',
      });
    }

    const entry = {
      id: `fb_${Date.now()}`,
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      category: category || 'General',
      rating: Number(rating) || 5,
      message: String(message).trim(),
      createdAt: new Date().toISOString(),
    };
    memoryFeedback.unshift(entry);
    return res.status(201).json({
      message: 'Thank you! Feedback received (demo mode).',
      feedback: entry,
      storage: 'memory',
    });
  } catch (err) {
    console.error('Feedback error:', err);
    return res.status(500).json({ message: 'Could not save feedback.' });
  }
});

// GET /api/feedback
router.get('/feedback', async (req, res) => {
  try {
    if (isDbConnected()) {
      const items = await Feedback.find().sort({ createdAt: -1 }).limit(20).lean();
      return res.json({ feedback: items, source: 'mongodb' });
    }
    return res.json({ feedback: memoryFeedback.slice(0, 20), source: 'memory' });
  } catch (err) {
    return res.status(500).json({ message: 'Could not fetch feedback.' });
  }
});

module.exports = router;
