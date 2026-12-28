import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { User } from '../models/User.js';
import { isMongoConnected } from '../config/db.js';
import { memoryStore } from '../store/memoryStore.js';
import { requireAuth, signToken } from '../middleware/auth.js';

const router = Router();

const sanitizeUser = (u) => ({
  id: u._id?.toString() || u.id,
  name: u.name,
  email: u.email,
  role: u.role,
  isPremium: Boolean(u.isPremium),
  premiumPlan: u.premiumPlan || 'free',
  xp: u.xp ?? 120,
  rank: u.rank || 'Rookie Coder',
  solvedProblems: u.solvedProblems || [],
});

router.post('/register', async (req, res) => {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    if (!name || name.length < 2) {
      return res.status(400).json({ error: 'Please enter your full name (min 2 characters).' });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    if (isMongoConnected()) {
      const existing = await User.findOne({ email });
      if (existing) {
        return res.status(409).json({ error: 'An account with this email already exists.' });
      }
      const user = await User.create({ name, email, passwordHash });
      const safe = sanitizeUser(user);
      return res.status(201).json({ token: signToken({ id: safe.id, email: safe.email }), user: safe });
    }

    if (memoryStore.users.some((u) => u.email === email)) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }
    const newUser = {
      _id: crypto.randomUUID(),
      name,
      email,
      passwordHash,
      role: 'developer',
      isPremium: false,
      premiumPlan: 'free',
      xp: 120,
      rank: 'Rookie Coder',
      solvedProblems: [],
      createdAt: new Date().toISOString(),
    };
    memoryStore.users.push(newUser);
    const safe = sanitizeUser(newUser);
    return res.status(201).json({ token: signToken({ id: safe.id, email: safe.email }), user: safe });
  } catch (err) {
    console.error('[Auth Register]', err);
    return res.status(500).json({ error: 'Registration failed. Please try again.' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = isMongoConnected()
      ? await User.findOne({ email })
      : memoryStore.users.find((u) => u.email === email);

    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const safe = sanitizeUser(user);
    return res.json({ token: signToken({ id: safe.id, email: safe.email }), user: safe });
  } catch (err) {
    console.error('[Auth Login]', err);
    return res.status(500).json({ error: 'Login failed. Please try again.' });
  }
});

router.get('/me', requireAuth, async (req, res) => {
  try {
    const user = isMongoConnected()
      ? await User.findById(req.user.id)
      : memoryStore.users.find((u) => u._id === req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'Account not found.' });
    }
    return res.json({ user: sanitizeUser(user) });
  } catch (err) {
    console.error('[Auth Me]', err);
    return res.status(500).json({ error: 'Could not load profile.' });
  }
});

router.post('/premium', requireAuth, async (req, res) => {
  try {
    const plan = req.body?.plan === 'legend' ? 'legend' : 'pro';
    if (isMongoConnected()) {
      const user = await User.findByIdAndUpdate(
        req.user.id,
        { isPremium: true, premiumPlan: plan, $inc: { xp: plan === 'legend' ? 1000 : 500 } },
        { new: true }
      );
      if (!user) return res.status(404).json({ error: 'Account not found.' });
      return res.json({ user: sanitizeUser(user), message: `Upgraded to ${plan.toUpperCase()} successfully!` });
    }

    const user = memoryStore.users.find((u) => u._id === req.user.id);
    if (!user) return res.status(404).json({ error: 'Account not found.' });
    user.isPremium = true;
    user.premiumPlan = plan;
    user.xp += plan === 'legend' ? 1000 : 500;
    user.rank = plan === 'legend' ? 'Arena Legend' : 'Pro Contender';
    return res.json({ user: sanitizeUser(user), message: `Upgraded to ${plan.toUpperCase()} successfully!` });
  } catch (err) {
    console.error('[Auth Premium]', err);
    return res.status(500).json({ error: 'Upgrade failed.' });
  }
});

export default router;
