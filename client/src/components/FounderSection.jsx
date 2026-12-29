import React, { useState } from 'react';
import { SectionBubbles } from './AmbientBubbles.jsx';
import {
  Crown,
  Handshake,
  Users,
  Link2,
  Heart,
  Award,
  Building2,
  ShieldCheck,
  Sparkles,
  Quote,
} from 'lucide-react';

const TABS = [
  { id: 'founder', label: 'Founder Insights', icon: 'crown' },
  { id: 'partners', label: 'Partnerships & Accreditations', icon: 'handshake' },
  { id: 'voices', label: 'Team Recognition & Voices', icon: 'users' },
];

function TabIcon({ type, active }) {
  if (type === 'crown') {
    return (
      <Crown
        size={17}
        strokeWidth={1.9}
        className={active ? 'tab-icon-crown-active' : 'tab-icon-inactive'}
      />
    );
  }
  if (type === 'handshake') {
    return <Handshake size={17} strokeWidth={1.9} className={active ? 'tab-icon-active' : 'tab-icon-inactive'} />;
  }
  return <Users size={17} strokeWidth={1.9} className={active ? 'tab-icon-active' : 'tab-icon-inactive'} />;
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 48 48" className="social-svg-icon" aria-hidden="true">
      <defs>
        <radialGradient id="igGrad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="3" y="3" width="42" height="42" rx="11" fill="url(#igGrad)" />
      <rect x="11" y="11" width="26" height="26" rx="8" fill="none" stroke="#fff" strokeWidth="3.2" />
      <circle cx="24" cy="24" r="6.4" fill="none" stroke="#fff" strokeWidth="3.2" />
      <circle cx="32" cy="16" r="2" fill="#fff" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 48 48" className="social-svg-icon" aria-hidden="true">
      <rect x="3" y="3" width="42" height="42" rx="10" fill="#0A66C2" />
      <path
        d="M15.2 20.1h4.6v14.8h-4.6V20.1Zm2.3-7.3a2.65 2.65 0 1 1 0 5.3 2.65 2.65 0 0 1 0-5.3Zm5.9 7.3h4.4v2h.06c.61-1.16 2.11-2.38 4.35-2.38 4.66 0 5.52 3.06 5.52 7.04v8.14h-4.6v-7.22c0-1.72-.03-3.93-2.4-3.93-2.4 0-2.77 1.88-2.77 3.81v7.34h-4.56V20.1Z"
        fill="#fff"
      />
    </svg>
  );
}

export function FounderSection({ onActionClick }) {
  const [activeTab, setActiveTab] = useState('founder');

  return (
    <section
      id="about-founder"
      className="founder-section"
      aria-labelledby="founder-heading"
    >
      <SectionBubbles variant="founder" />
      <div className="founder-container">
        {/* Top 3 Pill Tabs */}
        <div className="founder-tabs" role="tablist" aria-label="About 7CodeArena">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`founder-tab-pill ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <TabIcon type={tab.icon} active={isActive} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Blue-to-Orange Bordered Showcase Card */}
        <div className="founder-card-outer">
          <div className="founder-card-inner">
            {activeTab === 'founder' && (
              <div className="founder-grid">
                {/* Left Column */}
                <div className="founder-left">
                  <div className="founder-photo-wrap">
                    <div className="founder-photo-frame">
                      <img
                        src="/founder-photo-real.jpg"
                        alt="Saket Kumar — Founder & CEO of 7CodeArena"
                        className="founder-photo-img founder-photo-zoomed"
                      />
                      <div className="founder-name-overlay">
                        <strong className="founder-name-text">Saket Kumar</strong>
                        <span className="founder-role-text">Founder &amp; CEO</span>
                      </div>
                    </div>
                    <div className="nimcet-badge">
                      <span className="nimcet-label">NIMCET 2023</span>
                      <span className="nimcet-rank">AIR 399</span>
                    </div>
                  </div>

                  <div className="founder-connect">
                    <div className="connect-heading-row">
                      <span className="connect-line" aria-hidden="true" />
                      <div className="connect-title">
                        <span>CONNECT WITH THE</span>
                        <strong>FOUNDER</strong>
                      </div>
                      <span className="connect-line" aria-hidden="true" />
                    </div>

                    <p className="connect-sub">Follow the journey of 7CodeArena</p>

                    <div className="connect-socials">
                      <a
                        href="#about-founder"
                        className="social-tile"
                        aria-label="Instagram"
                        onClick={(e) => {
                          e.preventDefault();
                          onActionClick('Instagram profile link ready — connect your handle in FounderSection.jsx');
                        }}
                      >
                        <InstagramIcon />
                      </a>
                      <a
                        href="#about-founder"
                        className="social-tile"
                        aria-label="LinkedIn"
                        onClick={(e) => {
                          e.preventDefault();
                          onActionClick('LinkedIn profile link ready — connect your handle in FounderSection.jsx');
                        }}
                      >
                        <LinkedInIcon />
                      </a>
                      <a
                        href="#about-founder"
                        className="social-tile social-link-tile"
                        aria-label="Website / Portfolio"
                        onClick={(e) => {
                          e.preventDefault();
                          onActionClick('Portfolio link ready — connect your URL in FounderSection.jsx');
                        }}
                      >
                        <Link2 size={26} strokeWidth={2.7} />
                      </a>
                    </div>

                    <p className="made-by-line">
                      Made with{' '}
                      <Heart size={15} fill="#4A7FA7" color="#4A7FA7" className="heart-icon" />{' '}
                      Developed by <span className="sky-brand">SKY</span>
                    </p>
                  </div>
                </div>

                {/* Vertical Divider */}
                <div className="founder-divider" aria-hidden="true" />

                {/* Right Column */}
                <div className="founder-right">
                  <div className="vision-eyebrow-row">
                    <span className="vision-line" aria-hidden="true" />
                    <span className="vision-eyebrow">FOUNDER&rsquo;S VISION</span>
                    <span className="vision-line" aria-hidden="true" />
                  </div>

                  <h2 id="founder-heading" className="vision-headline">
                    <span className="vision-top">Founder vision behind</span>
                    <span className="vision-brand">
                      <span className="vb-blue">7Code</span>
                      <span className="vb-orange">Arena</span>
                    </span>
                  </h2>

                  <div className="vision-quote-wrap">
                    <span className="vision-accent-bar" aria-hidden="true" />
                    <p className="vision-text">
                      Building <strong className="hl-blue">7CodeArena</strong> as a global
                      developer ecosystem that transforms coding into{' '}
                      <strong className="hl-orange">competitive real-time battles</strong>,
                      empowers developers through{' '}
                      <strong className="hl-blue">skill development</strong> and{' '}
                      <strong className="hl-orange">verified talent discovery</strong>,
                      connects them with{' '}
                      <strong className="hl-blue">global career opportunities</strong>, and
                      brings together{' '}
                      <strong className="hl-orange">
                        learning, innovation, startup ideas, funding
                      </strong>
                      , and <strong className="hl-blue">strategic partnerships.</strong>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'partners' && (
              <div className="alt-tab-content">
                <div className="vision-eyebrow-row">
                  <span className="vision-line" aria-hidden="true" />
                  <span className="vision-eyebrow">ECOSYSTEM &amp; TRUST</span>
                  <span className="vision-line" aria-hidden="true" />
                </div>
                <h2 className="alt-tab-title">
                  Strategic <span className="vb-blue">Partnerships</span> &amp;{' '}
                  <span className="vb-orange">Accreditations</span>
                </h2>
                <div className="alt-cards-grid">
                  <div className="alt-mini-card">
                    <Building2 size={28} className="hl-blue" />
                    <h3>University Chapters</h3>
                    <p>Collaborating with engineering colleges for live coding cups, workshops, and campus placements.</p>
                  </div>
                  <div className="alt-mini-card">
                    <ShieldCheck size={28} className="hl-orange" />
                    <h3>Skill Verification</h3>
                    <p>Transparent anti-cheat battle ratings and verified problem badges trusted by hiring partners.</p>
                  </div>
                  <div className="alt-mini-card">
                    <Award size={28} className="hl-blue" />
                    <h3>Startup &amp; Innovation</h3>
                    <p>Connecting top builders with mentors, product hackathons, and early-stage startup networks.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'voices' && (
              <div className="alt-tab-content">
                <div className="vision-eyebrow-row">
                  <span className="vision-line" aria-hidden="true" />
                  <span className="vision-eyebrow">COMMUNITY IMPACT</span>
                  <span className="vision-line" aria-hidden="true" />
                </div>
                <h2 className="alt-tab-title">
                  Team <span className="vb-orange">Recognition</span> &amp;{' '}
                  <span className="vb-blue">Voices</span>
                </h2>
                <div className="alt-cards-grid">
                  <div className="alt-mini-card">
                    <Quote size={24} className="hl-orange" />
                    <p>&ldquo;Real-time 1v1 coding battles sharpened my speed way faster than passive reading.&rdquo;</p>
                    <strong className="voice-author">— Ankit, Diamond Rank</strong>
                  </div>
                  <div className="alt-mini-card">
                    <Quote size={24} className="hl-blue" />
                    <p>&ldquo;Having courses, problems, battles, and job referrals in one arena saves months.&rdquo;</p>
                    <strong className="voice-author">— Riya, Full-Stack Developer</strong>
                  </div>
                  <div className="alt-mini-card">
                    <Sparkles size={24} className="hl-orange" />
                    <p>&ldquo;Built by developers who compete, mentor, and hire — every feature has purpose.&rdquo;</p>
                    <strong className="voice-author">— 7CodeArena Core Team</strong>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
