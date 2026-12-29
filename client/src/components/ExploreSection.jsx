import React from 'react';
import { Rocket, Gamepad2, Compass, BarChart3, ArrowRight } from 'lucide-react';
import { SectionBubbles } from './AmbientBubbles.jsx';

export function ExploreSection({ theme, onExploreClick, onPracticeClick }) {
  const isDark = theme === 'dark';

  return (
    <section id="explore" className="explore-section" aria-labelledby="explore-heading">
      <SectionBubbles variant="explore" />
      <div className="explore-container">
        <div className="explore-heading-row">
          <div className="explore-bars bars-left" aria-hidden="true">
            <span className="bar bar-blue" />
            <span className="bar bar-orange" />
          </div>

          <h2 id="explore-heading" className="explore-title">
            <span className="title-main">EXPL</span>
            <span className="title-o">O</span>
            <span className="title-main">RE</span>
          </h2>

          <div className="explore-bars bars-right" aria-hidden="true">
            <span className="bar bar-blue" />
            <span className="bar bar-orange" />
          </div>
        </div>

        <div className="explore-grid">
          <article className="explore-card explore-card-blue explore-card-pro">
            <div className="explore-pro-header">
              <span className="explore-pro-badge explore-badge-top">
                <span className="explore-badge-icon" aria-hidden="true">
                  <Rocket size={16} strokeWidth={2} />
                </span>
                <span>Ignite Your Experience</span>
              </span>
            </div>

            <div className="explore-card-body body-left">
              <div className="explore-art-wrap art-keyboard-wrap">
                <img
                  src={isDark ? '/explore-keyboard-dark.png' : '/explore-keyboard-light.png'}
                  alt="7CodeArena – Battle Today | Hired Tomorrow holographic screen and mechanical keyboard"
                  className="explore-art-img art-keyboard-img"
                />
              </div>

              <button type="button" className="explore-cta-btn explore-cta-pro" onClick={onExploreClick}>
                <Compass size={18} strokeWidth={2} className="explore-pro-icon" />
                <span>Let&rsquo;s Explore</span>
                <ArrowRight size={17} strokeWidth={2.2} className="explore-pro-arrow" />
              </button>
            </div>
          </article>

          <article className="explore-card explore-card-orange explore-card-pro">
            <div className="explore-pro-header">
              <span className="explore-pro-badge explore-badge-top">
                <span className="explore-badge-icon" aria-hidden="true">
                  <Gamepad2 size={17} strokeWidth={2} />
                </span>
                <span>Live Battle Problems</span>
              </span>
            </div>

            <div className="explore-card-body body-right">
              <div className="skills-header">
                <h3 className="skills-title">
                  <span className="skills-main">Level Up </span>
                  <span className="skills-orange">Your Skills</span>
                </h3>
                <span className="skills-underline" aria-hidden="true" />
              </div>

              <div className="explore-art-wrap art-chibi-wrap">
                <img
                  src={isDark ? '/explore-chibi-dark.png' : '/explore-chibi-light.png'}
                  alt="Two developers practicing coding problems and reading a course book together"
                  className="explore-art-img art-chibi-img"
                />
              </div>

              <p className="skills-caption">
                Prepare Yourself to Dominate Real Time
                <br />
                Arena Battles
              </p>

              <button type="button" className="explore-cta-btn explore-cta-pro" onClick={onPracticeClick}>
                <BarChart3 size={17} strokeWidth={2.2} className="explore-pro-icon" />
                <span>Let&rsquo;s Practice</span>
                <ArrowRight size={17} strokeWidth={2.2} className="explore-pro-arrow" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
