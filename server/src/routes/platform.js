import crypto from 'node:crypto';
import { Router } from 'express';
import { Problem } from '../models/Problem.js';
import { Battle } from '../models/Battle.js';
import { Course } from '../models/Course.js';
import { Job } from '../models/Job.js';
import { Post } from '../models/Post.js';
import { isMongoConnected } from '../config/db.js';
import { memoryStore } from '../store/memoryStore.js';

const router = Router();

router.get('/overview', async (_req, res) => {
  try {
    const dbMode = isMongoConnected() ? 'mongodb' : 'memory-fallback';
    const [problems, battles, courses, jobs, posts] = isMongoConnected()
      ? await Promise.all([
          Problem.countDocuments(),
          Battle.countDocuments(),
          Course.countDocuments(),
          Job.countDocuments(),
          Post.countDocuments(),
        ])
      : [
          memoryStore.problems.length,
          memoryStore.battles.length,
          memoryStore.courses.length,
          memoryStore.jobs.length,
          memoryStore.posts.length,
        ];

    return res.json({
      brand: '7CODEARENA Private Limited',
      tagline: 'BATTLE TODAY | HIRED TOMORROW',
      database: dbMode,
      stats: {
        developers: '125K+',
        problemsSolved: '4.8M+',
        liveBattles: battles,
        problemTracks: problems,
        courses,
        openJobs: jobs,
        communityPosts: posts,
      },
    });
  } catch (err) {
    console.error('[Platform Overview]', err);
    return res.status(500).json({ error: 'Failed to load platform overview.' });
  }
});

router.get('/problems', async (_req, res) => {
  try {
    const items = isMongoConnected()
      ? await Problem.find().sort({ createdAt: 1 }).lean()
      : memoryStore.problems;
    return res.json({ items });
  } catch {
    return res.status(500).json({ error: 'Failed to load problems.' });
  }
});

router.get('/battles', async (_req, res) => {
  try {
    const items = isMongoConnected()
      ? await Battle.find().sort({ status: 1 }).lean()
      : memoryStore.battles;
    return res.json({ items });
  } catch {
    return res.status(500).json({ error: 'Failed to load battles.' });
  }
});

router.get('/courses', async (_req, res) => {
  try {
    const items = isMongoConnected()
      ? await Course.find().sort({ enrolled: -1 }).lean()
      : memoryStore.courses;
    return res.json({ items });
  } catch {
    return res.status(500).json({ error: 'Failed to load courses.' });
  }
});

router.get('/jobs', async (_req, res) => {
  try {
    const items = isMongoConnected()
      ? await Job.find().sort({ createdAt: -1 }).lean()
      : memoryStore.jobs;
    return res.json({ items });
  } catch {
    return res.status(500).json({ error: 'Failed to load jobs.' });
  }
});

router.get('/community', async (_req, res) => {
  try {
    const items = isMongoConnected()
      ? await Post.find().sort({ createdAt: -1 }).lean()
      : memoryStore.posts;
    return res.json({ items });
  } catch {
    return res.status(500).json({ error: 'Failed to load community posts.' });
  }
});

router.post('/community', async (req, res) => {
  try {
    const author = String(req.body?.author || 'Arena Developer').trim();
    const title = String(req.body?.title || '').trim();
    const content = String(req.body?.content || '').trim();
    const tags = Array.isArray(req.body?.tags)
      ? req.body.tags.slice(0, 4).map((t) => String(t).trim()).filter(Boolean)
      : ['Community'];

    if (!title || !content) {
      return res.status(400).json({ error: 'Title and message are required.' });
    }

    if (isMongoConnected()) {
      const post = await Post.create({ author, title, content, tags, badge: 'Member', likes: 1 });
      return res.status(201).json({ item: post });
    }

    const post = {
      _id: crypto.randomUUID(),
      author,
      badge: 'Member',
      title,
      content,
      tags,
      likes: 1,
      createdAt: new Date().toISOString(),
    };
    memoryStore.posts.unshift(post);
    return res.status(201).json({ item: post });
  } catch {
    return res.status(500).json({ error: 'Failed to create post.' });
  }
});

export default router;
