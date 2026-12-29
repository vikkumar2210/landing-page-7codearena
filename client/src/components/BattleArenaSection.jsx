import React from 'react';
import { Code2, Gamepad2 } from 'lucide-react';
import { SectionBubbles } from './AmbientBubbles.jsx';

export function BattleArenaSection({ onLoginClick, onLaunchBattle }) {
  return (
    <section
      id="battle-arena"
      className="arena-section"
      aria-labelledby="arena-heading"
    >
      <SectionBubbles variant="arena" />
      <div className="arena-container">
        {/* Left Copy Column */}
        <div className="arena-copy">
          <h2 id="arena-heading" className="arena-headline">
            <span className="arena-line-1">Enter Into the</span>
            <span className="arena-line-2">
              <span className="arena-blue">Battle/</span>
              <span className="arena-orange">Arena</span>
              <span className="arena-cursor">_</span>
            </span>
          </h2>

          <span className="arena-underline" aria-hidden="true" />

          <p className="arena-desc">
            Don&rsquo;t just code. <strong>Compete.</strong> Engage with a
            high-performance battle engine designed to test your logic in
            real-time.
          </p>

          {/* Stats Row */}
          <div className="arena-stats">
            <button
              type="button"
              className="arena-stat-item"
              onClick={onLaunchBattle}
            >
              <span className="arena-stat-icon stat-blue">
                <Code2 size={28} strokeWidth={2.7} />
              </span>
              <span className="arena-stat-text">
                <strong>2+</strong>
                <small>LANGUAGES</small>
              </span>
            </button>

            <span className="arena-stat-divider" aria-hidden="true" />

            <button
              type="button"
              className="arena-stat-item"
              onClick={onLaunchBattle}
            >
              <span className="arena-stat-icon stat-orange">
                <Gamepad2 size={30} strokeWidth={2.1} fill="#ffffff" />
              </span>
              <span className="arena-stat-text">
                <strong className="live-word">
                  Live <span className="live-dot" aria-hidden="true" />
                </strong>
                <small>PVP BATTLES</small>
              </span>
            </button>
          </div>
        </div>

        {/* Right Arena Preview Card with blue-to-orange gradient border */}
        <div className="arena-visual-col">
          <div className="arena-card-frame">
            <div className="arena-card-inner">
              <img
                src="/battle-arena-card.png"
                alt="7CodeArena live battle arena — Ankit reached Diamond rank!"
                className="arena-card-img"
              />
              {/* Interactive hit area directly over the exact "Login with Account →" pill */}
              <button
                type="button"
                className="arena-login-hotspot"
                onClick={onLoginClick}
                aria-label="Login with Account"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
