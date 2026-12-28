import { useState } from 'react';
import {
  CrownTabIcon,
  HandshakeTabIcon,
  InstagramSocialIcon,
  LinkedInSocialIcon,
  LinkSocialIcon,
  TeamTabIcon,
} from './FeatureIcons.jsx';

const TABS = [
  { id: 'founder', label: 'Founder Insights', Icon: CrownTabIcon },
  {
    id: 'partners',
    label: 'Partnerships & Accreditations',
    Icon: HandshakeTabIcon,
  },
  { id: 'team', label: 'Team Recognition & Voices', Icon: TeamTabIcon },
];

const PARTNER_ITEMS = [
  {
    tag: 'Corporate Entity',
    title: '7CodeArena Private Limited',
    desc: 'Registered developer-tech venture building competitive learning, judging infrastructure, and verified hiring pipelines.',
    tone: 'blue',
  },
  {
    tag: 'Campus Chapters',
    title: 'University Coding Clubs',
    desc: 'Hosting inter-college weekend coding brackets and live problem-solving workshops across engineering campuses.',
    tone: 'orange',
  },
  {
    tag: 'Hiring Network',
    title: 'Startup & Product Teams',
    desc: 'Direct partnerships with engineering leaders who value real battle history and shipped code over keyword resumes.',
    tone: 'blue',
  },
];

const VOICE_ITEMS = [
  {
    quote:
      'The 1v1 duels push you to think clearly under a real clock instead of passively memorizing editorial templates.',
    name: 'Ankit Verma',
    role: 'Diamond Rank · Arena Beta Tester',
    tone: 'blue',
  },
  {
    quote:
      'Having problems, live battles, courses, and job visibility tied to one clean handle saves students months of switching tabs.',
    name: 'Sneha Kulkarni',
    role: 'Full-Stack Developer · MERN Track',
    tone: 'orange',
  },
  {
    quote:
      'Our engineering team prefers watching how a candidate breaks down edge cases during a contest over scanning generic resumes.',
    name: 'Rohan Nair',
    role: 'Senior Backend Engineer · Hiring Partner',
    tone: 'blue',
  },
];

export function FounderInsightsSection({ onSocialClick }) {
  const [activeTab, setActiveTab] = useState('founder');

  return (
    <section
      id="founder-insights"
      className="founder-section"
      aria-labelledby="founder-heading"
    >
      <div className="founder-inner">
        {/* Top 3 pill tabs */}
        <div className="founder-tabs" role="tablist" aria-label="About 7CodeArena">
          {TABS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`founder-tab ${isActive ? 'founder-tab--active' : ''}`}
                onClick={() => setActiveTab(id)}
              >
                <span className="founder-tab-icon">
                  <Icon />
                </span>
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Main rounded split Blue -> Orange gradient border card */}
        <div className="founder-frame-outer">
          <div className="founder-frame-inner">
            {activeTab === 'founder' && (
              <div className="founder-grid">
                {/* Left column: portrait + AIR 399 pill + social links + credit */}
                <div className="founder-left">
                  <div className="founder-portrait-wrap">
                    <div className="founder-portrait-border">
                      <div className="founder-portrait-clip">
                        <img
                          src="/assets/founder-portrait.jpg"
                          alt="Founder and CEO of 7CodeArena Private Limited"
                          className="founder-portrait-img"
                          width="544"
                          height="397"
                        />
                      </div>
                    </div>

                    <div className="founder-air-pill">
                      <span className="founder-air-top">NIMCET 2023</span>
                      <span className="founder-air-rank">AIR 399</span>
                    </div>
                  </div>

                  <div className="founder-connect">
                    <div className="founder-connect-head">
                      <span className="founder-dash" aria-hidden="true" />
                      <span className="founder-connect-title">
                        CONNECT WITH THE
                      </span>
                      <span className="founder-dash" aria-hidden="true" />
                    </div>
                    <div className="founder-connect-accent">FOUNDER</div>
                    <p className="founder-connect-sub">
                      Follow the journey of 7CodeArena
                    </p>

                    <div className="founder-socials">
                      <button
                        type="button"
                        className="founder-social-btn"
                        aria-label="Founder on Instagram"
                        onClick={() => onSocialClick('Instagram')}
                      >
                        <InstagramSocialIcon />
                      </button>
                      <button
                        type="button"
                        className="founder-social-btn"
                        aria-label="Founder on LinkedIn"
                        onClick={() => onSocialClick('LinkedIn')}
                      >
                        <LinkedInSocialIcon />
                      </button>
                      <button
                        type="button"
                        className="founder-social-btn founder-social-btn--link"
                        aria-label="Founder website link"
                        onClick={() => onSocialClick('Founder Link')}
                      >
                        <LinkSocialIcon />
                      </button>
                    </div>

                    <p className="founder-credit">
                      Made with{' '}
                      <span className="founder-heart" aria-label="love">
                        ❤️
                      </span>{' '}
                      Developed by{' '}
                      <span className="founder-credit-sky">SKY</span>
                    </p>
                  </div>
                </div>

                {/* Vertical blue divider */}
                <span className="founder-divider" aria-hidden="true" />

                {/* Right column: Founder's Vision */}
                <div className="founder-right">
                  <div className="founder-eyebrow-row">
                    <span className="founder-eyebrow-bar" aria-hidden="true" />
                    <span className="founder-eyebrow-text">
                      FOUNDER’S VISION
                    </span>
                    <span className="founder-eyebrow-bar" aria-hidden="true" />
                  </div>

                  <h2 id="founder-heading" className="founder-headline">
                    Founder vision behind
                    <span className="founder-headline-brand">
                      <span className="founder-brand-blue">7Code</span>
                      <span className="founder-brand-orange">Arena</span>
                    </span>
                  </h2>

                  <div className="founder-vision-block">
                    <span className="founder-vision-bar" aria-hidden="true" />
                    <p className="founder-vision-copy">
                      Building{' '}
                      <strong className="hl-blue">7CodeArena</strong> as a
                      global developer ecosystem that transforms coding into{' '}
                      <strong className="hl-orange">
                        competitive real-time battles
                      </strong>
                      , empowers developers through{' '}
                      <strong className="hl-blue">skill development</strong> and{' '}
                      <strong className="hl-orange">
                        verified talent discovery
                      </strong>
                      , connects them with{' '}
                      <strong className="hl-blue">
                        global career opportunities
                      </strong>
                      , and brings together{' '}
                      <strong className="hl-orange">
                        learning, innovation, startup ideas,
                      </strong>{' '}
                      <strong className="hl-blue">funding</strong>, and{' '}
                      <strong className="hl-blue">
                        strategic partnerships.
                      </strong>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'partners' && (
              <div className="founder-tab-panel">
                <div className="founder-eyebrow-row">
                  <span className="founder-eyebrow-bar" aria-hidden="true" />
                  <span className="founder-eyebrow-text">
                    PARTNERSHIPS &amp; ACCREDITATIONS
                  </span>
                  <span className="founder-eyebrow-bar" aria-hidden="true" />
                </div>
                <h2 className="founder-panel-heading">
                  Growing with campuses &amp;{' '}
                  <span className="founder-brand-orange">engineering teams</span>
                </h2>
                <div className="founder-cards-row">
                  {PARTNER_ITEMS.map((item) => (
                    <article
                      key={item.title}
                      className={`founder-mini-card founder-mini-card--${item.tone}`}
                    >
                      <span className="founder-mini-tag">{item.tag}</span>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'team' && (
              <div className="founder-tab-panel">
                <div className="founder-eyebrow-row">
                  <span className="founder-eyebrow-bar" aria-hidden="true" />
                  <span className="founder-eyebrow-text">
                    TEAM RECOGNITION &amp; VOICES
                  </span>
                  <span className="founder-eyebrow-bar" aria-hidden="true" />
                </div>
                <h2 className="founder-panel-heading">
                  What early builders say about{' '}
                  <span className="founder-brand-blue">7Code</span>
                  <span className="founder-brand-orange">Arena</span>
                </h2>
                <div className="founder-cards-row">
                  {VOICE_ITEMS.map((item) => (
                    <article
                      key={item.name}
                      className={`founder-mini-card founder-mini-card--${item.tone}`}
                    >
                      <p className="founder-quote">“{item.quote}”</p>
                      <div className="founder-voice-meta">
                        <strong>{item.name}</strong>
                        <span>{item.role}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
