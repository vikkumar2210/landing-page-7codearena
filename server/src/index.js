import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { createAuthRouter } from './routes/auth.js';
import { createPlatformRouter } from './routes/platform.js';

const PORT = Number(process.env.PORT) || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/7codearena';
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

const app = express();
const state = { mongoReady: false };

app.use(
  cors({
    origin: [CLIENT_ORIGIN, 'http://localhost:4173', 'http://127.0.0.1:5173'],
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));

app.use('/api/auth', createAuthRouter(state));
app.use('/api', createPlatformRouter(state));

async function start() {
  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 2500 });
    state.mongoReady = true;
    console.log(`[7CodeArena API] MongoDB connected at ${MONGODB_URI}`);
  } catch (err) {
    state.mongoReady = false;
    console.warn(
      `[7CodeArena API] MongoDB unavailable (${err.message}). Running with in-memory fallback store.`
    );
  }

  app.listen(PORT, () => {
    console.log(`[7CodeArena API] Listening on http://localhost:${PORT}`);
  });
}

start();
