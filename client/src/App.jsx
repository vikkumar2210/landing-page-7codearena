import React, { useEffect, useState } from 'react';
import { Zap, CheckCircle2, X, ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar.jsx';
import { FloatingBadge } from './components/FloatingBadge.jsx';
import { ExploreSection } from './components/ExploreSection.jsx';
import { BattleArenaSection } from './components/BattleArenaSection.jsx';
import { FounderSection } from './components/FounderSection.jsx';
import { IndiaAnalyticsSection } from './components/IndiaAnalyticsSection.jsx';
import { SectionBubbles } from './components/AmbientBubbles.jsx';
import {
  AuthModal,
  FeatureModal,
  FeedbackModal,
  PremiumModal,
  AboutModal,
} from './components/Modals.jsx';
import { apiRequest, FALLBACK_FEATURES } from './api.js';

const POSITION_MAP = {
  '7problems': 'pos-problems',
  'battle-arena': 'pos-battle',
  'coding-battles': 'pos-coding',
  course: 'pos-course',
  '7jobs': 'pos-jobs',
  '7community': 'pos-community',
};

export default function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('7ca_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [features, setFeatures] = useState(FALLBACK_FEATURES);
  const [user, setUser] = useState(null);
  const [activeNav, setActiveNav] = useState('home');

  // Modals
  const [authMode, setAuthMode] = useState(null); // 'login' | 'register' | null
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showPremium, setShowPremium] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  // Typewriter loop for "7-Universe"
  const FULL_UNIVERSE_TEXT = '7-Universe';
  const [typedUniverse, setTypedUniverse] = useState(FULL_UNIVERSE_TEXT);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let delay = isDeleting ? 75 : 130;

    if (!isDeleting && typedUniverse === FULL_UNIVERSE_TEXT) {
      delay = 1400; // pause when full word is shown
    } else if (isDeleting && typedUniverse === '') {
      delay = 420; // pause before typing again
    }

    const timer = setTimeout(() => {
      if (!isDeleting && typedUniverse === FULL_UNIVERSE_TEXT) {
        setIsDeleting(true);
      } else if (isDeleting && typedUniverse === '') {
        setIsDeleting(false);
      } else if (isDeleting) {
        setTypedUniverse(FULL_UNIVERSE_TEXT.slice(0, typedUniverse.length - 1));
      } else {
        setTypedUniverse(FULL_UNIVERSE_TEXT.slice(0, typedUniverse.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [typedUniverse, isDeleting]);

  // Toast
  const [toast, setToast] = useState('');

  // Floating Back-to-Top button visibility + scroll progress (0..1)
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setShowScrollTop(y > 360);
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleScrollTop() {
    setActiveNav('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('7ca_theme', theme);
  }, [theme]);

  useEffect(() => {
    // Load features from Express / MongoDB backend (gracefully falls back if server isn't running)
    apiRequest('/arena/features')
      .then((data) => {
        if (Array.isArray(data.features) && data.features.length > 0) {
          setFeatures(data.features);
        }
      })
      .catch(() => {
        // Keep exact default features when previewing frontend standalone
      });

    // Restore logged-in session if JWT exists
    const token = localStorage.getItem('7ca_token');
    if (token) {
      apiRequest('/auth/me')
        .then((data) => setUser(data.user))
        .catch(() => localStorage.removeItem('7ca_token'));
    }
  }, []);

  function notify(msg) {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? '' : prev));
    }, 3800);
  }

  function handleToggleTheme() {
    const root = document.documentElement;
    root.classList.add('theme-switching');
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.classList.remove('theme-switching');
      });
    });
  }

  function handleNavClick(id) {
    setActiveNav(id);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (id === 'explore') {
      const el = document.getElementById('explore');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    if (id === 'battle-arena') {
      const el = document.getElementById('battle-arena');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    if (id === 'about') {
      const el = document.getElementById('about-founder');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    if (id === 'feedback') {
      setShowFeedback(true);
    }
  }

  function handleAuthSuccess(loggedUser, storage) {
    setUser(loggedUser);
    notify(
      `Welcome, ${loggedUser.fullName}! Signed in (${storage === 'mongodb' ? 'MongoDB' : 'Demo API'}).`
    );
  }

  function handleLogout() {
    localStorage.removeItem('7ca_token');
    setUser(null);
    notify('You have been logged out.');
  }

  return (
    <div className="app-shell" id="top">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenAuth={(mode) => setAuthMode(mode)}
        onOpenPremium={() => setShowPremium(true)}
        onNavClick={handleNavClick}
        user={user}
        onLogout={handleLogout}
        activeNav={activeNav}
      />

      <main className="hero-section">
        <SectionBubbles variant="hero" />
        {/* Transparent 7CodeArena coder cutout with live dual-screen coding & radiating feature rays */}
        <div className="hero-art-stage" aria-hidden="true">
          {/* Subtle animated beams radiating from the laptop & monitor toward the 6 boxes */}
          <svg className="hero-signal-rays" viewBox="0 0 1440 720" preserveAspectRatio="none">
            <defs>
              <linearGradient id="rayBlue" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00A8FF" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.18" />
              </linearGradient>
              <linearGradient id="rayOrange" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF9E00" stopOpacity="0.62" />
                <stop offset="100%" stopColor="#FFCC80" stopOpacity="0.18" />
              </linearGradient>
            </defs>
            {/* Left laptop → left 2 boxes */}
            <path className="signal-ray ray-b" d="M820 430 Q760 320 680 265" />
            <path className="signal-ray ray-o" d="M810 470 Q735 455 660 445" />
            {/* Dual screens → top 2 arched boxes */}
            <path className="signal-ray ray-b" d="M905 340 Q885 215 865 145" />
            <path className="signal-ray ray-b" d="M1060 305 Q1075 205 1090 145" />
            {/* Right monitor → right 2 boxes */}
            <path className="signal-ray ray-o" d="M1175 345 Q1245 295 1315 270" />
            <path className="signal-ray ray-b" d="M1180 420 Q1255 445 1320 465" />
          </svg>

          <div className="hero-rig">
            {/* Layer 1 (Back): Clean dual-screen laptop + monitor + glowing orange desk ring */}
            <img
              src="/hero-desk.png"
              alt=""
              className="hero-rig-desk"
            />

            {/* Layer 2 (Middle): Live running code inside LEFT laptop blank display */}
            <div className="rig-screen rig-screen-left">
              <div className="cs-bar">
                <i className="cs-dot cs-r" />
                <i className="cs-dot cs-y" />
                <i className="cs-dot cs-g" />
                <span>arena.js</span>
              </div>
              <div className="cs-viewport">
                <div className="cs-track">
                  <span><em className="ck">import</em> {'{'} Arena {'}'} <em className="ck">from</em> <em className="cs">&apos;7ca&apos;</em>;</span>
                  <span><em className="ck">const</em> match = <em className="ck">await</em> <em className="cf">join</em>(<em className="cs">&quot;1v1&quot;</em>);</span>
                  <span><em className="ck">function</em> <em className="cf">twoSum</em>(nums, t) {'{'}</span>
                  <span>&nbsp;&nbsp;<em className="ck">const</em> map = <em className="ck">new</em> <em className="ct">Map</em>();</span>
                  <span>&nbsp;&nbsp;<em className="ck">for</em> (<em className="ck">let</em> i=0; i&lt;nums.length; i++) {'{'}</span>
                  <span>&nbsp;&nbsp;&nbsp;&nbsp;<em className="ck">const</em> need = t - nums[i];</span>
                  <span>&nbsp;&nbsp;&nbsp;&nbsp;<em className="ck">if</em> (map.<em className="cf">has</em>(need))</span>
                  <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<em className="ck">return</em> [map.<em className="cf">get</em>(need), i];</span>
                  <span>&nbsp;&nbsp;&nbsp;&nbsp;map.<em className="cf">set</em>(nums[i], i);</span>
                  <span>&nbsp;&nbsp;{'}'}</span>
                  <span>{'}'}</span>
                  <span className="cs-ok">✓ 12/12 Tests Passed (4ms)</span>
                  <span><em className="ck">import</em> {'{'} Arena {'}'} <em className="ck">from</em> <em className="cs">&apos;7ca&apos;</em>;</span>
                  <span><em className="ck">const</em> match = <em className="ck">await</em> <em className="cf">join</em>(<em className="cs">&quot;1v1&quot;</em>);</span>
                  <span><em className="ck">function</em> <em className="cf">twoSum</em>(nums, t) {'{'}</span>
                  <span>&nbsp;&nbsp;<em className="ck">const</em> map = <em className="ck">new</em> <em className="ct">Map</em>();</span>
                  <span>&nbsp;&nbsp;<em className="ck">for</em> (<em className="ck">let</em> i=0; i&lt;nums.length; i++) {'{'}</span>
                  <span>&nbsp;&nbsp;&nbsp;&nbsp;<em className="ck">const</em> need = t - nums[i];</span>
                  <span>&nbsp;&nbsp;&nbsp;&nbsp;<em className="ck">if</em> (map.<em className="cf">has</em>(need))</span>
                  <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<em className="ck">return</em> [map.<em className="cf">get</em>(need), i];</span>
                  <span>&nbsp;&nbsp;&nbsp;&nbsp;map.<em className="cf">set</em>(nums[i], i);</span>
                  <span>&nbsp;&nbsp;{'}'}</span>
                  <span>{'}'}</span>
                  <span className="cs-ok">✓ 12/12 Tests Passed (4ms)</span>
                </div>
              </div>
              <div className="cs-scan" />
            </div>

            {/* Layer 2 (Middle): Live running code inside RIGHT monitor blank display */}
            <div className="rig-screen rig-screen-right">
              <div className="cs-bar">
                <i className="cs-dot cs-live" />
                <span>battle.live</span>
              </div>
              <div className="cs-viewport">
                <div className="cs-track cs-track-slow">
                  <span className="cs-cm">// 7CodeArena Engine</span>
                  <span><em className="ck">class</em> <em className="ct">Battle</em> {'{'}</span>
                  <span>&nbsp;&nbsp;<em className="cf">status</em>: <em className="cs">&quot;LIVE&quot;</em>,</span>
                  <span>&nbsp;&nbsp;<em className="cf">rank</em>: <em className="cn">#1 Diamond</em>,</span>
                  <span>&nbsp;&nbsp;<em className="cf">speed</em>: <em className="cn">O(n)</em>,</span>
                  <span>{'}'}</span>
                  <span><em className="ck">emit</em>(<em className="cs">&quot;win:streak&quot;</em>);</span>
                  <span className="cs-ok">▶ Ready: 7Jobs</span>
                  <span className="cs-accent">● Compiling <em className="cs-cur">▌</em></span>
                  <span className="cs-cm">// 7CodeArena Engine</span>
                  <span><em className="ck">class</em> <em className="ct">Battle</em> {'{'}</span>
                  <span>&nbsp;&nbsp;<em className="cf">status</em>: <em className="cs">&quot;LIVE&quot;</em>,</span>
                  <span>&nbsp;&nbsp;<em className="cf">rank</em>: <em className="cn">#1 Diamond</em>,</span>
                  <span>&nbsp;&nbsp;<em className="cf">speed</em>: <em className="cn">O(n)</em>,</span>
                  <span>{'}'}</span>
                  <span><em className="ck">emit</em>(<em className="cs">&quot;win:streak&quot;</em>);</span>
                  <span className="cs-ok">▶ Ready: 7Jobs</span>
                  <span className="cs-accent">● Compiling <em className="cs-cur">▌</em></span>
                </div>
              </div>
              <div className="cs-scan" />
            </div>

            {/* Layer 3 (Front): Boy in 7CA hoodie layered directly in front of the live screens */}
            <img
              src="/hero-boy.png"
              alt="7CodeArena developer coding on dual screens"
              className="hero-rig-boy"
            />
          </div>
        </div>

        <div className="hero-container">
          {/* Left Hero Typography & CTA */}
          <div className="hero-copy">
            <p className="hero-eyebrow">
              WELCOME TO <span className="eyebrow-brand">7CODEARENA</span>
            </p>

            <h1 className="hero-headline">
              <span className="headline-line-1">Step into the</span>
              <span className="headline-line-2" aria-label="7-Universe">
                <span className="code-tag tag-open" aria-hidden="true">&lt;</span>
                <span className="universe-gradient">{typedUniverse || '\u200B'}</span>
                <span className="universe-cursor" aria-hidden="true">_</span>
                <span className="code-tag tag-close" aria-hidden="true">/&gt;</span>
              </span>
            </h1>

            <p className="hero-description">
              <strong>7CodeArena</strong> is the one-stop for developers. Our mission is
              to help you evolve and land your dream legacy.
            </p>

            <p className="hero-tagline">
              <span className="tagline-blue">BATTLE TODAY</span>
              <span className="tagline-sep">|</span>
              <span className="tagline-orange">HIRED TOMORROW</span>
            </p>

            <div className="hero-cta-wrap">
              <button
                type="button"
                className="btn-create-account"
                onClick={() => setAuthMode('register')}
              >
                <span className="cta-shadow-layer" aria-hidden="true" />
                <span className="cta-face">
                  <Zap size={24} fill="currentColor" strokeWidth={1.6} className="cta-bolt" />
                  <span className="cta-text">Create Account</span>
                </span>
              </button>
            </div>
          </div>

          {/* Right Floating Interactive Badges positioned around the Arena illustration */}
          <div className="hero-badges-layer" aria-label="7CodeArena ecosystem features">
            {features.map((feature) => (
              <FloatingBadge
                key={feature.slug}
                feature={feature}
                positionClass={POSITION_MAP[feature.slug] || ''}
                onSelect={(f) => setSelectedFeature(f)}
              />
            ))}
          </div>
        </div>
      </main>

      {/* 2nd Page — EXPLORE Section */}
      <ExploreSection
        theme={theme}
        onExploreClick={() => {
          const coding = features.find((f) => f.slug === 'coding-battles') || features[2];
          setSelectedFeature(coding);
        }}
        onPracticeClick={() => {
          const problems = features.find((f) => f.slug === '7problems') || features[0];
          setSelectedFeature(problems);
        }}
      />

      {/* 3rd Page — Battle/Arena Showcase Section */}
      <BattleArenaSection
        onLoginClick={() => setAuthMode(user ? 'register' : 'login')}
        onLaunchBattle={() => {
          const battle = features.find((f) => f.slug === 'battle-arena') || features[1];
          setSelectedFeature(battle);
        }}
      />

      {/* 4th Page — Founder Insights / Partnerships / Team Recognition */}
      <FounderSection onActionClick={(msg) => notify(msg)} />

      {/* 5th Page — 7CodeArena Users Across India Analytics */}
      <IndiaAnalyticsSection theme={theme} />

      {/* Modals */}
      {authMode && (
        <AuthModal
          mode={authMode}
          onClose={() => setAuthMode(null)}
          onSwitchMode={(next) => setAuthMode(next)}
          onSuccess={handleAuthSuccess}
        />
      )}

      {selectedFeature && (
        <FeatureModal
          feature={selectedFeature}
          onClose={() => setSelectedFeature(null)}
          onGetStarted={() => {
            setSelectedFeature(null);
            setAuthMode('register');
          }}
        />
      )}

      {showFeedback && (
        <FeedbackModal onClose={() => setShowFeedback(false)} />
      )}

      {showPremium && (
        <PremiumModal
          onClose={() => setShowPremium(false)}
          onSelectPlan={(plan) => {
            setShowPremium(false);
            notify(`${plan.name} selected! Create an account to activate.`);
            setAuthMode('register');
          }}
        />
      )}

      {showAbout && (
        <AboutModal
          onClose={() => setShowAbout(false)}
          onGetStarted={() => {
            setShowAbout(false);
            setAuthMode('register');
          }}
        />
      )}

      {/* Floating Back-to-Top Circle Button with Scroll Progress Ring & Glitter Effect */}
      <button
        type="button"
        className={`scroll-top-btn ${showScrollTop ? 'is-visible' : ''}`}
        onClick={handleScrollTop}
        aria-label="Back to top"
        title="Back to Hero"
      >
        <span className="scroll-top-shine" aria-hidden="true" />
        <span className="st-glitter g1" aria-hidden="true" />
        <span className="st-glitter g2" aria-hidden="true" />
        <span className="st-glitter g3" aria-hidden="true" />
        <svg className="scroll-top-ring" viewBox="0 0 48 48" aria-hidden="true">
          <defs>
            <linearGradient id="scrollTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00A8FF" />
              <stop offset="52%" stopColor="#0047AB" />
              <stop offset="100%" stopColor="#FF9E00" />
            </linearGradient>
          </defs>
          <circle className="ring-track" cx="24" cy="24" r="21" />
          <circle
            className="ring-progress"
            cx="24"
            cy="24"
            r="21"
            style={{
              strokeDasharray: 131.95,
              strokeDashoffset: 131.95 * (1 - scrollProgress),
            }}
          />
        </svg>
        <ArrowUp size={20} strokeWidth={2.6} className="scroll-top-icon" />
      </button>

      {toast && (
        <div className="toast-banner" role="status">
          <CheckCircle2 size={18} />
          <span>{toast}</span>
          <button type="button" onClick={() => setToast('')} aria-label="Dismiss notification">
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
