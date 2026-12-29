import React from 'react';
import { Rocket, Gamepad2, Compass, BarChart3 } from 'lucide-react';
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
          <article className="explore-card explore-card-blue">
            <div className="card-pill-wrap">
              <div className="card-pill pill-blue">
                <span className="pill-rim" aria-hidden="true" />
                <span className="pill-face">
                  <Rocket size={24} className="pill-icon-rocket" strokeWidth={2.2} fill="#ffffff" />
                  <span>Ignite Your Experience</span>
                </span>
              </div>
            </div>

            <div className="explore-card-body body-left">
              <div className="explore-art-wrap art-keyboard-wrap">
                <img
                  src={isDark ? '/explore-keyboard-dark.png' : '/explore-keyboard-light.png'}
                  alt="7CodeArena – Battle Today | Hired Tomorrow holographic screen and mechanical keyboard"
                  className="explore-art-img art-keyboard-img"
                />
              </div>

              <button type="button" className="explore-cta-btn" onClick={onExploreClick}>
                <span className="explore-cta-rim" aria-hidden="true" />
                <span className="explore-cta-face">
                  <Compass size={26} strokeWidth={2.1} className="explore-cta-icon icon-compass" />
                  <span>Let&rsquo;s Explore</span>
                </span>
              </button>
            </div>
          </article>

          <article className="explore-card explore-card-orange">
            <div className="card-pill-wrap">
              <div className="card-pill pill-orange">
                <span className="pill-face">
                  <Gamepad2 size={28} strokeWidth={2.2} fill="#ffffff" className="pill-icon-gamepad" />
                  <span>Live Battle Problems</span>
                </span>
              </div>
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

              <button type="button" className="explore-cta-btn" onClick={onPracticeClick}>
                <span className="explore-cta-rim" aria-hidden="true" />
                <span className="explore-cta-face">
                  <BarChart3 size={25} strokeWidth={2.8} className="explore-cta-icon icon-bars" />
                  <span>Let&rsquo;s Practice</span>
                </span>
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
