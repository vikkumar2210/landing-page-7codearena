import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { connectDB, isMongoConnected } from './config/db.js';
import { Problem } from './models/Problem.js';
import { Battle } from './models/Battle.js';
import { Course } from './models/Course.js';
import { Job } from './models/Job.js';
import { Post } from './models/Post.js';
import { Feedback } from './models/Feedback.js';
import {
  seedProblems,
  seedBattles,
  seedCourses,
  seedJobs,
  seedPosts,
  seedFeedback,
} from './data/seedData.js';
import authRoutes from './routes/auth.js';
import platformRoutes from './routes/platform.js';
import feedbackRoutes from './routes/feedback.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ? [process.env.CLIENT_ORIGIN, 'http://localhost:5173', 'http://127.0.0.1:5173'] : true,
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: '7CODEARENA MERN API',
    database: isMongoConnected() ? 'mongodb' : 'memory-fallback',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/platform', platformRoutes);
app.use('/api/feedback', feedbackRoutes);

// Serve built React/Vite client in production if dist exists
const clientDist = path.resolve(__dirname, '../../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    return res.sendFile(path.join(clientDist, 'index.html'));
  });
}

const seedMongoIfEmpty = async () => {
  if (!isMongoConnected()) return;
  try {
    if ((await Problem.countDocuments()) === 0) await Problem.insertMany(seedProblems);
    if ((await Battle.countDocuments()) === 0) await Battle.insertMany(seedBattles);
    if ((await Course.countDocuments()) === 0) await Course.insertMany(seedCourses);
    if ((await Job.countDocuments()) === 0) await Job.insertMany(seedJobs);
    if ((await Post.countDocuments()) === 0) await Post.insertMany(seedPosts);
    if ((await Feedback.countDocuments()) === 0) await Feedback.insertMany(seedFeedback);
    console.log('[MongoDB] Seed check complete.');
  } catch (err) {
    console.warn('[MongoDB] Seed warning:', err.message);
  }
};

const start = async () => {
  await connectDB();
  await seedMongoIfEmpty();
  app.listen(PORT, () => {
    console.log(`[7CODEARENA] Server running on http://localhost:${PORT}`);
  });
};

start();
