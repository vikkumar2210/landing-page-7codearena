import { useState } from 'react';
import { Check, Crown, Star, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const PLANS = [
  {
    id: 'pro',
    name: 'Pro Contender',
    price: '₹499',
    period: '/ month',
    accent: 'blue',
    perks: [
      'Unlimited 7Problems company tags',
      'All Pro courses & system design tracks',
      'Priority 1v1 Blitz matchmaking',
      '+500 Instant Bonus XP',
    ],
  },
  {
    id: 'legend',
    name: 'Arena Legend',
    price: '₹1,299',
    period: '/ month',
    accent: 'orange',
    perks: [
      'Everything in Pro Contender',
      'Direct recruiter spotlight on 7Jobs',
      '1-on-1 mock interview mentorship',
      '+1,000 Instant Bonus XP + Gold Badge',
    ],
  },
];

export default function PremiumModal({ isOpen, onClose, onRequireLogin }) {
  const { user, upgradePremium } = useAuth();
  const [busy, setBusy] = useState('');
  const [status, setStatus] = useState('');

  if (!isOpen) return null;

  const handleSelect = async (planId) => {
    if (!user) {
      onClose();
      onRequireLogin();
      return;
    }
    setBusy(planId);
    setStatus('');
    try {
      const res = await upgradePremium(planId);
      setStatus(res.message);
    } catch (err) {
      setStatus(err.message);
    } finally {
      setBusy('');
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Premium membership">
      <div className="modal-card wide" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>

        <div className="modal-header">
          <span className="modal-badge orange">
            <Star size={14} fill="currentColor" /> 7CODEARENA PREMIUM
          </span>
          <h2>Unlock Full Arena Power</h2>
          <p>Accelerate your coding evolution, compete at peak level, and get fast-tracked to top engineering roles.</p>
        </div>

        {status && <div className="form-success">{status}</div>}

        <div className="plans-grid">
          {PLANS.map((plan) => {
            const active = user?.premiumPlan === plan.id;
            return (
              <div key={plan.id} className={`plan-card ${plan.accent}`}>
                <div className="plan-top">
                  <Crown size={20} />
                  <h3>{plan.name}</h3>
                </div>
                <div className="plan-price">
                  <strong>{plan.price}</strong>
                  <span>{plan.period}</span>
                </div>
                <ul className="plan-perks">
                  {plan.perks.map((perk) => (
                    <li key={perk}>
                      <Check size={16} />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`plan-btn ${plan.accent}`}
                  onClick={() => handleSelect(plan.id)}
                  disabled={busy === plan.id || active}
                >
                  {active ? 'Current Plan' : busy === plan.id ? 'Activating...' : `Choose ${plan.name}`}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
