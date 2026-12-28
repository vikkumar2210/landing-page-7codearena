import { Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import heroLight from '../assets/hero-arena-light.png';
import heroDark from '../assets/hero-arena-dark.png';
import FloatingCard from './FloatingCard.jsx';
import TypewriterText from './TypewriterText.jsx';
import ArenaAnimations from './ArenaAnimations.jsx';

const HERO_CARDS = [
  {
    id: 'problems',
    accent: 'blue',
    icon: 'problems',
    title: '7Problems',
    subtitle: '(Practice)',
    slot: 'slot-problems',
  },
  {
    id: 'battles',
    accent: 'orange',
    icon: 'battle',
    title: 'Battle/Arena',
    subtitle: '(Compete)',
    slot: 'slot-battle',
  },
  {
    id: 'coding-battles',
    accent: 'orange',
    icon: 'code',
    title: 'Coding',
    subtitle: 'Battles',
    slot: 'slot-coding',
    boldSub: true,
  },
  {
    id: 'courses',
    accent: 'blue',
    icon: 'course',
    title: 'Course',
    subtitle: '(Learn)',
    slot: 'slot-course',
  },
  {
    id: 'jobs',
    accent: 'orange',
    icon: 'jobs',
    title: '7Jobs',
    subtitle: '(Get Hired)',
    slot: 'slot-jobs',
  },
  {
    id: 'community',
    accent: 'blue',
    icon: 'community',
    title: '7Community',
    subtitle: '(Connect)',
    slot: 'slot-community',
  },
];

export default function HeroSection({ onCreateAccount, onOpenFeature }) {
  const { isDark } = useTheme();
  const { user } = useAuth();

  return (
    <main className="hero-shell">
      <div className="hero-stage">
        {/* Exact 1:1 positioned arena illustration (x:470..1600, y:92..901 of original 1600x901) */}
        <div className="hero-visual" aria-hidden="true">
          <img
            src={heroLight}
            alt=""
            className={`hero-art-img ${!isDark ? 'visible' : ''}`}
            draggable="false"
          />
          <img
            src={heroDark}
            alt=""
            className={`hero-art-img ${isDark ? 'visible' : ''}`}
            draggable="false"
          />
          <ArenaAnimations />
        </div>

        {/* Left Copy Column — exact original proportions */}
        <section className="hero-copy">
          <p className="hero-eyebrow enter-step step-1">
            <span className="eyebrow-muted">WELCOME TO&nbsp;</span>
            <TypewriterText
              words={['7CODEARENA']}
              typingSpeed={115}
              deletingSpeed={65}
              pauseAfterType={1900}
              pauseAfterDelete={400}
              className="eyebrow-orange"
            />
          </p>

          <h1 className="hero-headline enter-step step-2">
            <span className="headline-top">Step into the</span>
            <span className="headline-universe">
              <span className="uni-blue">7-Uni</span>
              <span className="uni-mid">v</span>
              <span className="uni-orange">erse</span>
              <span className="uni-cursor" aria-hidden="true">_</span>
            </span>
          </h1>

          <p className="hero-desc enter-step step-3">
            <strong>7CodeArena</strong> is the one-stop for developers. Our mission is
            to help you evolve and land your dream legacy.
          </p>

          <p className="hero-tagline enter-step step-4">
            <span className="tag-blue">BATTLE TODAY</span>
            <span className="tag-sep"> | </span>
            <span className="tag-orange">HIRED TOMORROW</span>
          </p>

          <div className="hero-cta-wrap enter-step step-5">
            <button
              type="button"
              className="btn-create-account"
              onClick={onCreateAccount}
            >
              <span className="btn-create-glow" aria-hidden="true" />
              <span className="btn-create-face">
                <span className="btn-sheen" aria-hidden="true" />
                <Zap size={22} fill="currentColor" strokeWidth={1.8} className="cta-bolt" />
                <span>{user ? 'Explore Arena' : 'Create Account'}</span>
              </span>
            </button>
          </div>
        </section>

        {/* Desktop 6 Floating Skewed Cards — exact original 1600x901 coordinates */}
        <div className="floating-cards-layer desktop-only">
          {HERO_CARDS.map((card, i) => (
            <FloatingCard
              key={card.id}
              accent={card.accent}
              icon={card.icon}
              title={card.title}
              subtitle={card.subtitle}
              className={`${card.slot} ${card.boldSub ? 'bold-sub' : ''} card-reveal`}
              style={{ '--reveal-delay': `${0.25 + i * 0.07}s` }}
              onClick={() => onOpenFeature(card.id === 'coding-battles' ? 'battles' : card.id)}
            />
          ))}
        </div>

        {/* Tablet & Mobile Responsive Card Grid */}
        <div className="floating-cards-grid mobile-tablet-only" aria-label="7CodeArena ecosystem">
          {HERO_CARDS.map((card, i) => (
            <FloatingCard
              key={card.id}
              accent={card.accent}
              icon={card.icon}
              title={card.title}
              subtitle={card.subtitle}
              className={`grid-card ${card.boldSub ? 'bold-sub' : ''} card-reveal`}
              style={{ '--reveal-delay': `${0.16 + i * 0.05}s` }}
              onClick={() => onOpenFeature(card.id === 'coding-battles' ? 'battles' : card.id)}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
