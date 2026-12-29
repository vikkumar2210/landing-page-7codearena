import React, { useEffect, useState } from 'react';
import { Code2, Gamepad2, Gem, Swords, Trophy, Briefcase } from 'lucide-react';
import { SectionBubbles } from './AmbientBubbles.jsx';

const LIVE_POPUPS = [
  { id: 'ankit', icon: 'gem', text: 'Ankit reached Diamond rank!' },
  { id: 'riya', icon: 'swords', text: 'Riya won a 1v1 Coding Battle!' },
  { id: 'aman', icon: 'trophy', text: 'Aman solved 250+ Problems!' },
  { id: 'neha', icon: 'briefcase', text: 'Neha got hired via 7Jobs!' },
];

function PopupIcon({ type }) {
  switch (type) {
    case 'swords':
      return <Swords size={15} strokeWidth={2.1} />;
    case 'trophy':
      return <Trophy size={15} strokeWidth={2.1} />;
    case 'briefcase':
      return <Briefcase size={15} strokeWidth={2.1} />;
    case 'gem':
    default:
      return <Gem size={15} strokeWidth={2.1} />;
  }
}

export function BattleArenaSection({ onLaunchBattle }) {
  const [popupIndex, setPopupIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPopupIndex((prev) => (prev + 1) % LIVE_POPUPS.length);
    }, 3600);
    return () => clearInterval(id);
  }, []);

  const currentPopup = LIVE_POPUPS[popupIndex];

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
                <Code2 size={22} strokeWidth={1.9} />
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
                <Gamepad2 size={22} strokeWidth={1.9} />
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

        {/* Right Arena Showcase Card with looped animated video + live floating rank popup */}
        <div className="arena-visual-col">
          <div className="arena-card-frame">
            <div className="arena-live-popup-wrap" aria-live="polite">
              <div key={currentPopup.id} className="arena-live-popup">
                <span className="arena-popup-icon" aria-hidden="true">
                  <PopupIcon type={currentPopup.icon} />
                </span>
                <span className="arena-popup-text">{currentPopup.text}</span>
                <span className="arena-popup-dot" aria-hidden="true" />
              </div>
            </div>
            <div className="arena-card-inner arena-video-box">
              <video
                src="/arena-gif.mp4"
                className="arena-card-video"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-label="7CodeArena live battle arena animation"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
