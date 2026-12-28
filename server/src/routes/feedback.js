import crypto from 'node:crypto';
import { Router } from 'express';
import { Feedback } from '../models/Feedback.js';
import { isMongoConnected } from '../config/db.js';
import { memoryStore } from '../store/memoryStore.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const items = isMongoConnected()
      ? await Feedback.find().sort({ createdAt: -1 }).limit(20).lean()
      : memoryStore.feedback.slice(0, 20);
    return res.json({ items });
  } catch {
    return res.status(500).json({ error: 'Failed to load feedback.' });
  }
});

router.post('/', async (req, res) => {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const category = String(req.body?.category || 'Platform');
    const rating = Math.min(5, Math.max(1, Number(req.body?.rating) || 5));
    const message = String(req.body?.message || '').trim();

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and feedback message are required.' });
    }

    if (isMongoConnected()) {
      const item = await Feedback.create({ name, email, category, rating, message });
      return res.status(201).json({ item, message: 'Thank you! Your feedback has been saved.' });
    }

    const item = {
      _id: crypto.randomUUID(),
      name,
      email,
      category,
      rating,
      message,
      createdAt: new Date().toISOString(),
    };
    memoryStore.feedback.unshift(item);
    return res.status(201).json({ item, message: 'Thank you! Your feedback has been saved.' });
  } catch {
    return res.status(500).json({ error: 'Failed to submit feedback.' });
  }
});

export default router;
