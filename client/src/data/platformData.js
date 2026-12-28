export const ECOSYSTEM_PILLARS = [
  {
    id: 'problems',
    title: '7Problems',
    badge: 'Practice',
    tone: 'blue',
    description:
      'Topic-sorted algorithmic and system design sets with clean test runners, runtime breakdowns, and edge-case notes.',
    cta: 'Browse problems',
    href: '#arena',
  },
  {
    id: 'battle',
    title: 'Battle/Arena',
    badge: 'Compete',
    tone: 'orange',
    description:
      'Head-to-head 1v1 duels matched on ELO rating. Same constraints, shared countdown, zero distractions.',
    cta: 'Enter arena',
    href: '#arena',
  },
  {
    id: 'coding',
    title: 'Coding Battles',
    badge: 'Tournaments',
    tone: 'orange',
    description:
      'Weekly weekend brackets with public leaderboards, post-match editorials, and verified performance badges.',
    cta: 'View live match',
    href: '#arena',
  },
  {
    id: 'course',
    title: 'Course',
    badge: 'Learn',
    tone: 'blue',
    description:
      'Structured tracks covering Data Structures, Backend Engineering, MERN Architecture, and Distributed Systems.',
    cta: 'Explore tracks',
    href: '#arena',
  },
  {
    id: 'jobs',
    title: '7Jobs',
    badge: 'Get Hired',
    tone: 'orange',
    description:
      'Hiring partners review your solved problem history and battle performance instead of relying only on resumes.',
    cta: 'See open roles',
    href: '#about',
  },
  {
    id: 'community',
    title: '7Community',
    badge: 'Connect',
    tone: 'blue',
    description:
      'Peer code reviews, squad study rooms, and honest interview debriefs shared by working engineers.',
    cta: 'Join discussions',
    href: '#feedback',
  },
];

export const FALLBACK_PROBLEMS = [
  {
    slug: 'balanced-bracket-stream',
    title: 'Balanced Bracket Stream',
    difficulty: 'Easy',
    topic: 'Stacks',
    acceptance: '68.4%',
    xp: 40,
  },
  {
    slug: 'shortest-relay-hop',
    title: 'Shortest Relay Hop',
    difficulty: 'Medium',
    topic: 'Graphs · BFS',
    acceptance: '44.9%',
    xp: 90,
  },
  {
    slug: 'lru-cache-shard',
    title: 'LRU Cache with TTL Shards',
    difficulty: 'Medium',
    topic: 'Design · Hash Map',
    acceptance: '39.2%',
    xp: 110,
  },
  {
    slug: 'subarray-xor-window',
    title: 'Maximum Subarray XOR Window',
    difficulty: 'Hard',
    topic: 'Trie · Bitmask',
    acceptance: '26.7%',
    xp: 180,
  },
  {
    slug: 'rate-limiter-token-bucket',
    title: 'Distributed Token Bucket',
    difficulty: 'Medium',
    topic: 'Concurrency · Systems',
    acceptance: '41.5%',
    xp: 120,
  },
];

export const OPEN_ROLES = [
  {
    role: 'Full-Stack Engineer (MERN)',
    company: 'Kestrel Pay · Bengaluru / Hybrid',
    type: 'Full-time · 1–3 yrs',
    comp: '₹14–22 LPA',
  },
  {
    role: 'Backend Developer (Node.js)',
    company: 'CloudLedger · Remote (India)',
    type: 'Full-time · 2–4 yrs',
    comp: '₹16–26 LPA',
  },
  {
    role: 'Frontend Engineer (React + Vite)',
    company: 'Northstar Labs · Pune / Hybrid',
    type: 'Full-time · 1–2 yrs',
    comp: '₹10–16 LPA',
  },
];
