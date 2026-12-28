import { useEffect, useState } from 'react';
import { X, ArrowUpRight, Sparkles, Database } from 'lucide-react';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

const META = {
  explore: {
    badge: 'EXPLORE 7-UNIVERSE',
    title: 'Developer Ecosystem Overview',
    desc: 'Everything you need to practice, battle, learn, connect, and get hired — powered by our full-stack MERN backend.',
  },
  about: {
    badge: 'ABOUT US',
    title: '7CODEARENA Private Limited',
    desc: 'Built for ambitious developers worldwide. Our mission is simple: help you evolve every day and land your dream legacy.',
  },
  problems: {
    badge: '7PROBLEMS (PRACTICE)',
    title: 'Sharpen Your DSA & Logic',
    desc: 'Curated algorithmic problems designed to raise your rating and prepare you for technical rounds.',
  },
  battles: {
    badge: 'BATTLE / ARENA (COMPETE)',
    title: 'Live Coding Battles & Contests',
    desc: 'Join real-time 1v1 blitz rounds, weekly contests, and Arena Royale tournaments for XP and cash prizes.',
  },
  courses: {
    badge: 'COURSE (LEARN)',
    title: 'Structured Engineering Tracks',
    desc: 'Hands-on mastery paths across Full-Stack MERN, DSA, System Design, and TypeScript.',
  },
  jobs: {
    badge: '7JOBS (GET HIRED)',
    title: 'Battle Today. Hired Tomorrow.',
    desc: 'Curated engineering openings where your verified Arena profile speaks louder than a PDF resume.',
  },
  community: {
    badge: '7COMMUNITY (CONNECT)',
    title: 'Developer Feed & Discussions',
    desc: 'Learn from grandmasters, share winning strategies, and celebrate offers together.',
  },
};

export default function FeatureDrawer({ section, onClose, onNavigate, onOpenAuth }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [postTitle, setPostTitle] = useState('');
  const [postContent, setPostContent] = useState('');
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    if (!section) return;
    setLoading(true);
    setError('');
    setData(null);

    const loader =
      section === 'explore' || section === 'about'
        ? api.overview()
        : section === 'problems'
        ? api.problems()
        : section === 'battles'
        ? api.battles()
        : section === 'courses'
        ? api.courses()
        : section === 'jobs'
        ? api.jobs()
        : api.community();

    loader
      .then((res) => setData(res))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [section]);

  if (!section) return null;
  const meta = META[section] || META.explore;

  const handlePost = async (e) => {
    e.preventDefault();
    if (!postTitle.trim() || !postContent.trim()) return;
    setPosting(true);
    try {
      const res = await api.createPost({
        author: user?.name || 'Guest Coder',
        title: postTitle,
        content: postContent,
        tags: ['7Community'],
      });
      setData((prev) => ({ items: [res.item, ...(prev?.items || [])] }));
      setPostTitle('');
      setPostContent('');
    } catch (err) {
      setError(err.message);
    } finally {
      setPosting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={meta.title}>
      <div className="modal-card wide drawer-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>

        <div className="modal-header">
          <span className="modal-badge">
            <Sparkles size={14} /> {meta.badge}
          </span>
          <h2>{meta.title}</h2>
          <p>{meta.desc}</p>
        </div>

        {loading && <div className="drawer-loading">Loading live data from MERN API...</div>}
        {error && <div className="form-error">{error}</div>}

        {!loading && data && (section === 'explore' || section === 'about') && (
          <div className="explore-wrap">
            <div className="stats-grid">
              <div className="stat-box">
                <strong>{data.stats?.developers}</strong>
                <span>Developers</span>
              </div>
              <div className="stat-box">
                <strong>{data.stats?.problemsSolved}</strong>
                <span>Submissions</span>
              </div>
              <div className="stat-box">
                <strong>{data.stats?.liveBattles}</strong>
                <span>Active Battles</span>
              </div>
              <div className="stat-box">
                <strong>{data.stats?.openJobs}</strong>
                <span>Open 7Jobs</span>
              </div>
            </div>

            <div className="quick-links-grid">
              {['problems', 'battles', 'courses', 'jobs', 'community'].map((id) => (
                <button
                  key={id}
                  type="button"
                  className="quick-tile"
                  onClick={() => onNavigate(id)}
                >
                  <span>{META[id].badge}</span>
                  <ArrowUpRight size={16} />
                </button>
              ))}
            </div>

            <div className="db-status-bar">
              <Database size={14} />
              <span>
                API Connected • Storage mode:{' '}
                <strong>{data.database === 'mongodb' ? 'MongoDB Live' : 'In-Memory Fallback (add MONGO_URI in server/.env)'}</strong>
              </span>
            </div>
          </div>
        )}

        {!loading && data?.items && section === 'problems' && (
          <div className="item-list">
            {data.items.map((p) => (
              <div key={p._id} className="data-row">
                <div>
                  <h4>{p.title}</h4>
                  <p>{p.summary}</p>
                  <div className="chip-row">
                    <span className={`pill-tag diff-${p.difficulty.toLowerCase()}`}>{p.difficulty}</span>
                    <span className="pill-tag">{p.topic}</span>
                    <span className="pill-tag">{p.acceptance} acc</span>
                  </div>
                </div>
                <button type="button" className="row-cta" onClick={onOpenAuth}>
                  +{p.xpReward} XP
                </button>
              </div>
            ))}
          </div>
        )}

        {!loading && data?.items && section === 'battles' && (
          <div className="item-list">
            {data.items.map((b) => (
              <div key={b._id} className="data-row">
                <div>
                  <h4>{b.title}</h4>
                  <div className="chip-row">
                    <span className={`pill-tag ${b.status === 'Live' ? 'live' : ''}`}>{b.status}</span>
                    <span className="pill-tag">{b.mode}</span>
                    <span className="pill-tag">{b.participants.toLocaleString()} players</span>
                    <span className="pill-tag orange">{b.prizePool}</span>
                  </div>
                </div>
                <button type="button" className="row-cta orange" onClick={onOpenAuth}>
                  {b.status === 'Live' ? 'Join Now' : b.startsIn}
                </button>
              </div>
            ))}
          </div>
        )}

        {!loading && data?.items && section === 'courses' && (
          <div className="item-list">
            {data.items.map((c) => (
              <div key={c._id} className="data-row">
                <div>
                  <h4>{c.title}</h4>
                  <div className="chip-row">
                    <span className="pill-tag">{c.track}</span>
                    <span className="pill-tag">{c.level}</span>
                    <span className="pill-tag">{c.lessons} lessons • {c.duration}</span>
                    {c.premium && <span className="pill-tag orange">★ Premium</span>}
                  </div>
                </div>
                <button type="button" className="row-cta" onClick={onOpenAuth}>
                  Enroll
                </button>
              </div>
            ))}
          </div>
        )}

        {!loading && data?.items && section === 'jobs' && (
          <div className="item-list">
            {data.items.map((j) => (
              <div key={j._id} className="data-row">
                <div>
                  <h4>{j.role}</h4>
                  <p>
                    <strong>{j.company}</strong> • {j.location} • {j.type}
                  </p>
                  <div className="chip-row">
                    <span className="pill-tag orange">{j.salary}</span>
                    {(j.skills || []).map((s) => (
                      <span key={s} className="pill-tag">{s}</span>
                    ))}
                  </div>
                </div>
                <button type="button" className="row-cta orange" onClick={onOpenAuth}>
                  Apply
                </button>
              </div>
            ))}
          </div>
        )}

        {!loading && data?.items && section === 'community' && (
          <div className="community-wrap">
            <form className="post-composer" onSubmit={handlePost}>
              <input
                type="text"
                placeholder="Post title (e.g. Just hit Diamond in 1v1 Blitz!)"
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                required
              />
              <textarea
                rows={2}
                placeholder="Share a tip, win, or question with 7Community..."
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                required
              />
              <button type="submit" className="btn-submit-primary sm" disabled={posting}>
                {posting ? 'Posting...' : 'Share Post'}
              </button>
            </form>

            <div className="item-list">
              {data.items.map((post) => (
                <article key={post._id} className="data-row column">
                  <div className="feed-head">
                    <strong>{post.author}</strong>
                    <span className="pill-tag orange">{post.badge}</span>
                  </div>
                  <h4>{post.title}</h4>
                  <p>{post.content}</p>
                  <div className="chip-row">
                    {(post.tags || []).map((t) => (
                      <span key={t} className="pill-tag">#{t}</span>
                    ))}
                    <span className="pill-tag">♥ {post.likes}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
