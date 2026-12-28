import { useState } from 'react';
import { X } from 'lucide-react';
import { submitFeedback } from '../services/api.js';

const INFO_MAP = {
  problems: {
    kicker: '7Problems · Practice',
    tone: 'blue',
    title: 'Curated coding challenges with clean test runners.',
    body: 'Sharpen arrays, graphs, dynamic programming, and system design problems sorted by topic and company pattern.',
    highlights: ['1,200+ hand-picked problems', 'Runtime & memory breakdown', 'Editorial walkthroughs'],
    cta: 'Start Practicing',
  },
  battle: {
    kicker: 'Battle/Arena · Compete',
    tone: 'orange',
    title: 'Head-to-head 1v1 duels matched on skill.',
    body: 'Go up against developers at your rating level with identical constraints, a live timer, and instant judging.',
    highlights: ['Fair ELO matchmaking', 'Private friend rooms', 'Post-match solution diff'],
    cta: 'Enter Battle Queue',
  },
  coding: {
    kicker: 'Coding Battles · Tournaments',
    tone: 'orange',
    title: 'Weekly brackets built for real speed and clarity.',
    body: 'Climb seasonal leaderboards in weekend rounds and collect verified arena badges on your developer profile.',
    highlights: ['Scheduled weekend rounds', 'Live rank shifts', 'Verified badge history'],
    cta: 'Join Next Round',
  },
  course: {
    kicker: 'Course · Learn',
    tone: 'blue',
    title: 'Structured engineering tracks, zero fluff.',
    body: 'Follow practical lessons covering DSA, Node.js/Express backends, React + Vite frontends, and MongoDB architecture.',
    highlights: ['Guided project milestones', 'Real code reviews', 'Track progress sync'],
    cta: 'Explore Tracks',
  },
  jobs: {
    kicker: '7Jobs · Get Hired',
    tone: 'orange',
    title: 'Get shortlisted by code you actually shipped.',
    body: 'Hiring teams inspect your verified problem streaks and duel standings alongside your portfolio.',
    highlights: ['190+ partner teams', 'Skill-first shortlisting', 'Direct interview invites'],
    cta: 'Create Profile to Apply',
  },
  community: {
    kicker: '7Community · Connect',
    tone: 'blue',
    title: 'Learn alongside engineers who care about craft.',
    body: 'Discuss edge cases, join study squads, share honest interview debriefs, and review pull requests together.',
    highlights: ['Squad study groups', 'Interview debriefs', 'Peer code feedback'],
    cta: 'Join the Community',
  },
  explore: {
    kicker: 'Explore 7CodeArena',
    tone: 'blue',
    title: 'One connected universe for your dev journey.',
    body: 'Practice in 7Problems, test yourself in Battle/Arena, learn with structured courses, connect in 7Community, and get discovered on 7Jobs.',
    highlights: ['Single unified handle', 'Light & Dark arena modes', 'Real-time progress'],
    cta: 'Create Your Account',
  },
  about: {
    kicker: 'About 7CodeArena Private Limited',
    tone: 'blue',
    title: 'Built to turn consistent practice into real offers.',
    body: '7CodeArena Private Limited builds focused tools for developers who want honest benchmarking, competitive growth, and skill-first hiring.',
    highlights: ['Developer-first platform', 'MERN-powered stack', 'Zero resume-keyword spam'],
    cta: 'Join 7CodeArena',
  },
};

export function FeatureModal({ activeId, onClose, onAction }) {
  const [fb, setFb] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);

  if (!activeId) return null;

  if (activeId === 'feedback') {
    async function handleFeedback(e) {
      e.preventDefault();
      setBusy(true);
      setStatus(null);
      try {
        await submitFeedback({ ...fb, category: 'General', rating: 5 });
        setStatus({ type: 'ok', text: 'Thanks! Your feedback was sent to our team.' });
        setFb({ name: '', email: '', message: '' });
      } catch (err) {
        setStatus({ type: 'err', text: err.message });
      } finally {
        setBusy(false);
      }
    }

    return (
      <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
        <div className="modal-card" onClick={(e) => e.stopPropagation()}>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
          <span className="modal-kicker modal-kicker--orange">Feedback</span>
          <h2 className="modal-title">Share your thoughts</h2>
          <p className="modal-subtitle">
            Spot a detail we can sharpen? Send a quick note directly to the team.
          </p>
          <form className="modal-form" onSubmit={handleFeedback}>
            <input
              className="field-input"
              type="text"
              required
              placeholder="Your name"
              value={fb.name}
              onChange={(e) => setFb({ ...fb, name: e.target.value })}
            />
            <input
              className="field-input"
              type="email"
              required
              placeholder="you@domain.com"
              value={fb.email}
              onChange={(e) => setFb({ ...fb, email: e.target.value })}
            />
            <textarea
              className="field-textarea"
              rows={3}
              required
              placeholder="Write your feedback..."
              value={fb.message}
              onChange={(e) => setFb({ ...fb, message: e.target.value })}
            />
            {status && (
              <div className={`form-status form-status--${status.type}`}>{status.text}</div>
            )}
            <button type="submit" className="btn-solid-blue" disabled={busy}>
              {busy ? 'Sending...' : 'Send Feedback'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const info = INFO_MAP[activeId];
  if (!info) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>
        <span className={`modal-kicker modal-kicker--${info.tone}`}>{info.kicker}</span>
        <h2 className="modal-title">{info.title}</h2>
        <p className="modal-subtitle">{info.body}</p>
        <ul className="modal-chips">
          {info.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <button
          type="button"
          className={info.tone === 'orange' ? 'btn-premium-nav modal-full-btn' : 'btn-solid-blue'}
          onClick={() => {
            onClose();
            onAction();
          }}
        >
          {info.cta}
        </button>
      </div>
    </div>
  );
}
