import React, { useState } from 'react';
import { X, Zap, CheckCircle2, Star, Send, ShieldCheck } from 'lucide-react';
import { apiRequest } from '../api.js';
import { BrandLogo } from './BrandLogo.jsx';

export function AuthModal({ mode, onClose, onSwitchMode, onSuccess }) {
  const [form, setForm] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    role: 'developer',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const endpoint = mode === 'register' ? '/auth/register' : '/auth/login';
      const payload =
        mode === 'register'
          ? form
          : { email: form.email, password: form.password };
      const data = await apiRequest(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      localStorage.setItem('7ca_token', data.token);
      onSuccess(data.user, data.storage);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>

        <div className="modal-brand-row">
          <BrandLogo size={38} />
          <div className="modal-eyebrow">
            7CODE<span>ARENA</span> ACCOUNT
          </div>
        </div>
        <h2 className="modal-title">
          {mode === 'register' ? 'Create Your Arena Account' : 'Welcome Back, Coder'}
        </h2>
        <p className="modal-desc">
          {mode === 'register'
            ? 'Join the 7-Universe to practice problems, compete in battles, and unlock hiring referrals.'
            : 'Sign in to continue your streak, view live rankings, and join coding battles.'}
        </p>

        {error && <div className="form-alert error">{error}</div>}

        <form onSubmit={handleSubmit} className="modal-form">
          {mode === 'register' && (
            <>
              <div className="form-row-2">
                <label className="form-field">
                  <span>Full Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Aarav Sharma"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  />
                </label>
                <label className="form-field">
                  <span>Username</span>
                  <input
                    type="text"
                    required
                    placeholder="aarav_dev"
                    value={form.username}
                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                  />
                </label>
              </div>
              <label className="form-field">
                <span>Arena Role</span>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                >
                  <option value="developer">Developer / Student</option>
                  <option value="mentor">Mentor / Coach</option>
                  <option value="recruiter">Hiring Partner</option>
                </select>
              </label>
            </>
          )}

          <label className="form-field">
            <span>Email Address</span>
            <input
              type="email"
              required
              placeholder="you@7codearena.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>

          <label className="form-field">
            <span>Password</span>
            <input
              type="password"
              required
              minLength={6}
              placeholder="Minimum 6 characters"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </label>

          <button type="submit" className="modal-submit-btn" disabled={loading}>
            <Zap size={17} fill="currentColor" />
            <span>
              {loading
                ? 'Please wait...'
                : mode === 'register'
                ? 'Create Account'
                : 'Log In'}
            </span>
          </button>
        </form>

        <div className="modal-footer-switch">
          {mode === 'register' ? (
            <>
              Already in the arena?{' '}
              <button type="button" onClick={() => onSwitchMode('login')}>
                Log In
              </button>
            </>
          ) : (
            <>
              New to 7CodeArena?{' '}
              <button type="button" onClick={() => onSwitchMode('register')}>
                Create Account
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function FeatureModal({ feature, onClose, onGetStarted }) {
  if (!feature) return null;
  const isOrange = feature.accent === 'orange';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className={`modal-card feature-modal ${isOrange ? 'accent-orange' : 'accent-blue'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>

        <div className="feature-metric-pill">
          <span>{feature.metrics?.label}</span>
          <strong>{feature.metrics?.value}</strong>
        </div>

        <h2 className="modal-title">
          {feature.title} <span className="modal-sub-accent">{feature.subtitle}</span>
        </h2>
        <p className="modal-desc">{feature.description}</p>

        <ul className="feature-highlights">
          {(feature.highlights || []).map((item, idx) => (
            <li key={idx}>
              <CheckCircle2 size={18} />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="modal-actions-row">
          <button type="button" className="modal-submit-btn" onClick={onGetStarted}>
            <Zap size={17} fill="currentColor" />
            <span>Launch {feature.title}</span>
          </button>
          <button type="button" className="modal-ghost-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export function FeedbackModal({ onClose }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    category: 'General',
    rating: 5,
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', text: '' });
    try {
      const res = await apiRequest('/feedback', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setStatus({ type: 'success', text: res.message });
      setForm({ name: '', email: '', category: 'General', rating: 5, message: '' });
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>

        <div className="modal-eyebrow">
          SHARE <span>FEEDBACK</span>
        </div>
        <h2 className="modal-title">Help Us Level Up 7CodeArena</h2>
        <p className="modal-desc">
          Tell us what features, battle formats, or courses you want inside the 7-Universe.
        </p>

        {status.text && (
          <div className={`form-alert ${status.type}`}>{status.text}</div>
        )}

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row-2">
            <label className="form-field">
              <span>Name</span>
              <input
                type="text"
                required
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <label className="form-field">
              <span>Email</span>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>
          </div>

          <div className="form-row-2">
            <label className="form-field">
              <span>Category</span>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="General">General</option>
                <option value="Feature Request">Feature Request</option>
                <option value="Battle Feedback">Battle Feedback</option>
                <option value="Courses">Courses</option>
                <option value="Bug Report">Bug Report</option>
              </select>
            </label>
            <label className="form-field">
              <span>Rating</span>
              <select
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
              >
                <option value={5}>5 Stars — Awesome</option>
                <option value={4}>4 Stars — Great</option>
                <option value={3}>3 Stars — Good</option>
                <option value={2}>2 Stars — Needs Work</option>
                <option value={1}>1 Star — Poor</option>
              </select>
            </label>
          </div>

          <label className="form-field">
            <span>Message</span>
            <textarea
              required
              rows={3}
              placeholder="Write your thoughts..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </label>

          <button type="submit" className="modal-submit-btn" disabled={loading}>
            <Send size={16} />
            <span>{loading ? 'Sending...' : 'Submit Feedback'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export function PremiumModal({ onClose, onSelectPlan }) {
  const plans = [
    {
      name: 'Challenger',
      price: 'Free',
      desc: 'Start practicing & competing right away.',
      features: ['Access to 1,000+ 7Problems', 'Weekly Arena contests', 'Community forums'],
    },
    {
      name: 'Arena Pro',
      price: '₹499 / mo',
      popular: true,
      desc: 'Unlock the full 7-Universe advantage.',
      features: [
        'All 2,500+ company-tagged problems',
        'Unlimited ranked 1v1 Coding Battles',
        'All MERN, DSA & AI Courses',
        'Priority 7Jobs hiring referrals',
      ],
    },
    {
      name: 'Legacy Elite',
      price: '₹1,199 / mo',
      desc: '1-on-1 mentorship & career acceleration.',
      features: [
        'Everything in Arena Pro',
        'Weekly mock interviews with seniors',
        'Resume & GitHub portfolio reviews',
        'Direct recruiter fast-track badge',
      ],
    },
  ];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>

        <div className="modal-eyebrow">
          <Star size={14} fill="currentColor" style={{ verticalAlign: '-2px', marginRight: 5 }} />
          7CODEARENA <span>PREMIUM</span>
        </div>
        <h2 className="modal-title">Upgrade Your Developer Legacy</h2>
        <p className="modal-desc">
          Battle harder, learn faster, and get hired sooner with verified Arena credentials.
        </p>

        <div className="plans-grid">
          {plans.map((plan) => (
            <div key={plan.name} className={`plan-card ${plan.popular ? 'is-popular' : ''}`}>
              {plan.popular && <span className="plan-badge">Most Popular</span>}
              <h3>{plan.name}</h3>
              <div className="plan-price">{plan.price}</div>
              <p className="plan-desc">{plan.desc}</p>
              <ul>
                {plan.features.map((f, i) => (
                  <li key={i}>
                    <ShieldCheck size={15} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={plan.popular ? 'modal-submit-btn' : 'modal-ghost-btn'}
                onClick={() => onSelectPlan(plan)}
              >
                {plan.price === 'Free' ? 'Continue Free' : `Choose ${plan.name}`}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AboutModal({ onClose, onGetStarted }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>
        <div className="modal-brand-row">
          <BrandLogo size={40} />
          <div className="modal-eyebrow">
            ABOUT <span>7CODEARENA</span>
          </div>
        </div>
        <h2 className="modal-title">7CodeArena Private Limited</h2>
        <p className="modal-desc">
          <strong>7CodeArena</strong> is the one-stop ecosystem built for ambitious developers.
          From practicing daily algorithms in 7Problems, battling live inside Battle/Arena,
          mastering real stacks in Courses, connecting in 7Community, to landing dream engineering
          roles through 7Jobs — we turn your daily code into a lasting legacy.
        </p>
        <div className="about-stats-row">
          <div>
            <strong>120K+</strong>
            <span>Developers</span>
          </div>
          <div>
            <strong>2,500+</strong>
            <span>Problems</span>
          </div>
          <div>
            <strong>680+</strong>
            <span>Hiring Roles</span>
          </div>
        </div>
        <button type="button" className="modal-submit-btn" onClick={onGetStarted}>
          <Zap size={17} fill="currentColor" />
          <span>Join the 7-Universe</span>
        </button>
      </div>
    </div>
  );
}
