import { useEffect, useState } from 'react';
import { MessageSquare, Star, X } from 'lucide-react';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

const CATEGORIES = ['Platform', '7Problems', 'Battle/Arena', 'Course', '7Jobs', '7Community', 'UI/UX'];

export default function FeedbackModal({ isOpen, onClose }) {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [category, setCategory] = useState('Platform');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [items, setItems] = useState([]);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setName(user?.name || '');
    setEmail(user?.email || '');
    setNotice('');
    setError('');
    api
      .getFeedback()
      .then((res) => setItems(res.items || []))
      .catch(() => {});
  }, [isOpen, user]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const res = await api.submitFeedback({ name, email, category, rating, message });
      setNotice(res.message);
      setMessage('');
      setItems((prev) => [res.item, ...prev]);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Feedback">
      <div className="modal-card wide" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>

        <div className="modal-header">
          <span className="modal-badge">
            <MessageSquare size={14} /> FEEDBACK
          </span>
          <h2>Shape the 7-Universe</h2>
          <p>Share ideas, bugs, or feature requests. Every submission is saved via our Node + Express + MongoDB API.</p>
        </div>

        <div className="feedback-layout">
          <form className="modal-form" onSubmit={handleSubmit}>
            <div className="field-row">
              <label className="field">
                <span>Your Name</span>
                <div className="input-wrap">
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
                </div>
              </label>
              <label className="field">
                <span>Email</span>
                <div className="input-wrap">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    required
                  />
                </div>
              </label>
            </div>

            <div className="field-row">
              <label className="field">
                <span>Category</span>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Rating</span>
                <div className="rating-row">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      type="button"
                      key={n}
                      className={`star-pick ${n <= rating ? 'active' : ''}`}
                      onClick={() => setRating(n)}
                      aria-label={`Rate ${n} stars`}
                    >
                      <Star size={18} fill={n <= rating ? 'currentColor' : 'none'} />
                    </button>
                  ))}
                </div>
              </label>
            </div>

            <label className="field">
              <span>Message</span>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what you love or what we should build next..."
                required
              />
            </label>

            {error && <div className="form-error">{error}</div>}
            {notice && <div className="form-success">{notice}</div>}

            <button type="submit" className="btn-submit-primary" disabled={busy}>
              {busy ? 'Submitting...' : 'Submit Feedback'}
            </button>
          </form>

          <div className="feedback-feed">
            <h3>Recent Community Voices</h3>
            {items.length === 0 ? (
              <p className="muted-empty">No feedback yet — be the first!</p>
            ) : (
              items.slice(0, 5).map((fb) => (
                <article key={fb._id} className="feed-item">
                  <div className="feed-head">
                    <strong>{fb.name}</strong>
                    <span className="pill-tag">{fb.category}</span>
                  </div>
                  <div className="feed-stars">
                    {Array.from({ length: fb.rating || 5 }).map((_, idx) => (
                      <Star key={idx} size={12} fill="currentColor" />
                    ))}
                  </div>
                  <p>{fb.message}</p>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
