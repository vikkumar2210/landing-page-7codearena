import { FALLBACK_PROBLEMS } from '../data/platformData.js';

const API_BASE = '/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('7ca_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}

export async function fetchProblems() {
  try {
    const data = await request('/problems');
    return { problems: data.problems || FALLBACK_PROBLEMS, source: data.source || 'api' };
  } catch {
    return { problems: FALLBACK_PROBLEMS, source: 'local' };
  }
}

export async function registerUser(payload) {
  try {
    return await request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  } catch (err) {
    // Graceful client-side fallback when Express backend is not running
    if (err.message.includes('Failed to fetch') || err.message.includes('500')) {
      const handle =
        payload.email.split('@')[0].replace(/[^a-z0-9_]/gi, '').toLowerCase() +
        Math.floor(10 + Math.random() * 89);
      return {
        token: 'local-demo-token',
        user: {
          name: payload.name,
          email: payload.email,
          handle,
          plan: 'free',
          rating: 1200,
          xp: 0,
        },
        storage: 'demo',
      };
    }
    throw err;
  }
}

export async function loginUser(payload) {
  try {
    return await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  } catch (err) {
    if (err.message.includes('Failed to fetch') || err.message.includes('500')) {
      const base = payload.email.split('@')[0] || 'coder';
      return {
        token: 'local-demo-token',
        user: {
          name: base.charAt(0).toUpperCase() + base.slice(1),
          email: payload.email,
          handle: base.toLowerCase(),
          plan: 'free',
          rating: 1380,
          xp: 640,
        },
        storage: 'demo',
      };
    }
    throw err;
  }
}

export async function submitFeedback(payload) {
  try {
    return await request('/feedback', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  } catch (err) {
    if (err.message.includes('Failed to fetch') || err.message.includes('500')) {
      return { id: `local_${Date.now()}`, status: 'received', storage: 'demo' };
    }
    throw err;
  }
}
