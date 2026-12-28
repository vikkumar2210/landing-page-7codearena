const API_BASE = '/api';

export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem('7ca_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
}

export const FALLBACK_FEATURES = [
  {
    slug: '7problems',
    title: '7Problems',
    subtitle: '(Practice)',
    accent: 'blue',
    icon: 'layers',
    side: 'left',
    order: 1,
    description:
      'Sharpen algorithms, data structures, and system design across curated difficulty tiers with instant judge feedback.',
    highlights: [
      '2,500+ interview-ready coding problems',
      'Company-tagged DSA & SQL practice tracks',
      'Real-time complexity hints and editorials',
    ],
    metrics: { label: 'Problems Live', value: '2,500+' },
  },
  {
    slug: 'battle-arena',
    title: 'Battle/Arena',
    subtitle: '(Compete)',
    accent: 'orange',
    icon: 'trophy',
    side: 'left',
    order: 2,
    description:
      'Step onto the ranked stage for live weekly contests, global leaderboards, and Elo-rated championships.',
    highlights: [
      'Rated 1v1 duels and weekly Arena cups',
      'Live spectator scoreboard & replay timelines',
      'Verified badges and trophy cabinet',
    ],
    metrics: { label: 'Active Contenders', value: '48K+' },
  },
  {
    slug: 'coding-battles',
    title: 'Coding',
    subtitle: 'Battles',
    accent: 'orange',
    icon: 'code',
    side: 'right',
    order: 3,
    description:
      'Challenge friends or get matched in fast 15-minute head-to-head sprints with real test suites and live rank updates.',
    highlights: [
      'Instant skill-based matchmaking',
      'Multi-language sandboxed execution',
      'Post-match solution diff & review',
    ],
    metrics: { label: 'Battles Today', value: '1,420' },
  },
  {
    slug: 'course',
    title: 'Course',
    subtitle: '(Learn)',
    accent: 'blue',
    icon: 'book',
    side: 'right',
    order: 4,
    description:
      'Structured MERN stack, DSA, AI Engineering, and System Design cohorts taught through hands-on arena projects.',
    highlights: [
      'Project-driven roadmaps from beginner to staff',
      'Interactive in-browser coding labs',
      'Shareable completion certificates',
    ],
    metrics: { label: 'Guided Tracks', value: '35+' },
  },
  {
    slug: '7jobs',
    title: '7Jobs',
    subtitle: '(Get Hired)',
    accent: 'orange',
    icon: 'briefcase',
    side: 'right',
    order: 5,
    description:
      'Turn your verified problem-solving and battle rank into direct interviews with top product engineering teams.',
    highlights: [
      'Skill-verified hiring referrals',
      'Curated remote & hybrid developer roles',
      'Mock technical interviews with mentors',
    ],
    metrics: { label: 'Open Roles', value: '680+' },
  },
  {
    slug: '7community',
    title: '7Community',
    subtitle: '(Connect)',
    accent: 'blue',
    icon: 'users',
    side: 'right',
    order: 6,
    description:
      'Collaborate with builders worldwide, share editorials, find hackathon teammates, and grow your developer network.',
    highlights: [
      'Active study rooms & doubt channels',
      'Weekly AMA sessions with senior engineers',
      'Peer code reviews and project showcases',
    ],
    metrics: { label: 'Developers', value: '120K+' },
  },
];
