require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');
const arenaRoutes = require('./routes/arena');
const ArenaFeature = require('./models/ArenaFeature');
const { DEFAULT_FEATURES } = require('./data/defaults');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/7codearena';

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: '7CodeArena API',
    mongoState: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/arena', arenaRoutes);
app.use('/api', arenaRoutes);

async function autoSeedIfEmpty() {
  try {
    const count = await ArenaFeature.countDocuments();
    if (count === 0) {
      await ArenaFeature.insertMany(DEFAULT_FEATURES);
      console.log('Auto-seeded 6 7CodeArena features into MongoDB.');
    }
  } catch (err) {
    console.warn('Auto-seed skipped:', err.message);
  }
}

async function start() {
  app.listen(PORT, () => {
    console.log(`7CodeArena API running on http://localhost:${PORT}`);
  });

  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 4000 });
    console.log('MongoDB connected:', MONGODB_URI);
    await autoSeedIfEmpty();
  } catch (err) {
    console.warn(
      'MongoDB not reachable right now — running with in-memory fallback until MongoDB starts.'
    );
  }
}

start();
