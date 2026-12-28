import crypto from 'node:crypto';
import {
  seedProblems,
  seedBattles,
  seedCourses,
  seedJobs,
  seedPosts,
  seedFeedback,
} from '../data/seedData.js';

// In-memory fallback used ONLY when MongoDB isn't reachable, so the MERN app works immediately
export const memoryStore = {
  users: [],
  feedback: seedFeedback.map((item) => ({ _id: crypto.randomUUID(), ...item })),
  problems: seedProblems.map((item) => ({ _id: crypto.randomUUID(), ...item })),
  battles: seedBattles.map((item) => ({ _id: crypto.randomUUID(), ...item })),
  courses: seedCourses.map((item) => ({ _id: crypto.randomUUID(), ...item })),
  jobs: seedJobs.map((item) => ({ _id: crypto.randomUUID(), ...item })),
  posts: seedPosts.map((item) => ({
    _id: crypto.randomUUID(),
    ...item,
    createdAt: new Date().toISOString(),
  })),
};
