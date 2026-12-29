import React, { useEffect, useState } from 'react';
import { BarChart3, Crown, MapPin, Users } from 'lucide-react';
import { apiRequest } from '../api.js';
import { SectionBubbles } from './AmbientBubbles.jsx';

const DEFAULT_REGIONAL = {
  totalUsers: 36820,
  topState: { name: 'Bihar', users: 12840 },
  topStates: [
    { rank: 1, name: 'Bihar', users: 12840, share: 100, accent: 'orange' },
    { rank: 2, name: 'Uttar Pradesh', users: 8520, share: 66, accent: 'blue' },
    { rank: 3, name: 'Delhi', users: 5430, share: 42, accent: 'blue' },
    { rank: 4, name: 'Jharkhand', users: 4960, share: 39, accent: 'blue' },
    { rank: 5, name: 'Maharashtra', users: 4410, share: 34, accent: 'blue' },
  ],
  allStates: {
    'All India': 36820,
    Bihar: 12840,
    'Uttar Pradesh': 8520,
    Delhi: 5430,
    Jharkhand: 4960,
    Maharashtra: 4410,
    Rajasthan: 2140,
    'Madhya Pradesh': 1890,
    Gujarat: 1750,
    Karnataka: 2980,
    'Tamil Nadu': 1620,
    'West Bengal': 2340,
    Telangana: 1580,
  },
};

const STATE_DOTS = [
  { name: 'Jammu & Kashmir', left: 36, top: 9, delay: '0s' },
  { name: 'Himachal Pradesh', left: 41, top: 18, delay: '0.35s' },
  { name: 'Punjab', left: 35, top: 22, delay: '0.7s' },
  { name: 'Uttarakhand', left: 47, top: 23, delay: '0.2s' },
  { name: 'Haryana', left: 37, top: 28, delay: '1.05s' },
  { name: 'Delhi', left: 40, top: 31, delay: '0.45s' },
  { name: 'Rajasthan', left: 29, top: 36, delay: '0.9s' },
  { name: 'Uttar Pradesh', left: 50, top: 35, delay: '0.15s' },
  { name: 'Bihar', left: 66, top: 39, delay: '0s', topState: true },
  { name: 'Sikkim', left: 75, top: 33, delay: '1.2s' },
  { name: 'Arunachal Pradesh', left: 90, top: 28, delay: '0.6s' },
  { name: 'Assam', left: 84, top: 35, delay: '1.1s' },
  { name: 'Nagaland', left: 92, top: 35, delay: '0.3s' },
  { name: 'Manipur', left: 91, top: 41, delay: '0.85s' },
  { name: 'Mizoram', left: 88, top: 47, delay: '1.4s' },
  { name: 'Tripura', left: 84, top: 45, delay: '0.5s' },
  { name: 'Meghalaya', left: 81, top: 40, delay: '1.0s' },
  { name: 'West Bengal', left: 72, top: 47, delay: '0.25s' },
  { name: 'Jharkhand', left: 64, top: 47, delay: '0.75s' },
  { name: 'Madhya Pradesh', left: 43, top: 47, delay: '1.3s' },
  { name: 'Gujarat', left: 20, top: 50, delay: '0.4s' },
  { name: 'Chhattisgarh', left: 55, top: 55, delay: '0.95s' },
  { name: 'Odisha', left: 64, top: 57, delay: '0.1s' },
  { name: 'Maharashtra', left: 35, top: 62, delay: '0.65s' },
  { name: 'Telangana', left: 44, top: 66, delay: '1.25s' },
  { name: 'Goa', left: 28, top: 74, delay: '0.55s' },
  { name: 'Andhra Pradesh', left: 45, top: 75, delay: '1.15s' },
  { name: 'Karnataka', left: 34, top: 77, delay: '0.35s' },
  { name: 'Kerala', left: 35, top: 89, delay: '0.8s' },
  { name: 'Tamil Nadu', left: 43, top: 88, delay: '1.45s' },
  { name: 'Lakshadweep', left: 9, top: 78, delay: '0.95s' },
  { name: 'Andaman & Nicobar', left: 81, top: 80, delay: '0.5s' },
];

const MAP_HOTSPOTS = [
  { name: 'Rajasthan', left: '16%', top: '26%', width: '18%', height: '16%' },
  { name: 'Delhi', left: '34%', top: '21%', width: '7%', height: '7%' },
  { name: 'Uttar Pradesh', left: '39%', top: '24%', width: '21%', height: '17%' },
  { name: 'Bihar', left: '58%', top: '31%', width: '13%', height: '11%' },
  { name: 'Jharkhand', left: '57%', top: '42%', width: '12%', height: '10%' },
  { name: 'West Bengal', left: '66%', top: '38%', width: '9%', height: '16%' },
  { name: 'Gujarat', left: '10%', top: '42%', width: '17%', height: '15%' },
  { name: 'Madhya Pradesh', left: '28%', top: '39%', width: '25%', height: '14%' },
  { name: 'Maharashtra', left: '23%', top: '53%', width: '22%', height: '16%' },
  { name: 'Telangana', left: '36%', top: '63%', width: '13%', height: '12%' },
  { name: 'Karnataka', left: '26%', top: '70%', width: '14%', height: '15%' },
  { name: 'Tamil Nadu', left: '34%', top: '80%', width: '13%', height: '15%' },
];

function GrowthChartSvg() {
  return (
    <svg viewBox="0 0 210 120" className="growth-chart-svg" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="barGradBlue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
        <linearGradient id="arrowOrange" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#FACC15" />
        </linearGradient>
      </defs>
      <line x1="12" y1="108" x2="198" y2="108" stroke="rgba(79,70,229,0.28)" strokeWidth="2" strokeLinecap="round" />
      <rect x="44" y="83" width="26" height="25" rx="4" fill="url(#barGradBlue)" />
      <rect x="82" y="70" width="26" height="38" rx="4" fill="url(#barGradBlue)" />
      <rect x="120" y="54" width="26" height="54" rx="4" fill="url(#barGradBlue)" />
      <rect x="158" y="34" width="26" height="74" rx="4" fill="url(#barGradBlue)" />
      <path d="M16 96 L80 48 L100 58 L175 11" stroke="url(#arrowOrange)" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M158 10 L177 9 L174 28" stroke="url(#arrowOrange)" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IndiaAnalyticsSection({ theme }) {
  const isDark = theme === 'dark';
  const [data, setData] = useState(DEFAULT_REGIONAL);
  const [selectedState, setSelectedState] = useState('All India');
  const [hoveredDot, setHoveredDot] = useState(null);

  useEffect(() => {
    apiRequest('/arena/regional-stats')
      .then((res) => {
        if (res && Array.isArray(res.topStates) && res.allStates) {
          setData(res);
        }
      })
      .catch(() => {});
  }, []);

  const activeCount = data.allStates[selectedState] ?? data.totalUsers;
  const formatNum = (n) => Number(n || 0).toLocaleString('en-IN');

  return (
    <section id="india-analytics" className="india-section" aria-labelledby="india-heading">
      <SectionBubbles variant="india" />
      <div className="india-container">
        <div className="india-header">
          <h2 id="india-heading" className="india-title">
            7CodeArena Users Across <span className="title-india-orange">India</span>
          </h2>
          <p className="india-subtitle">
            Hover over any state to see the number of registered users. Currently exploring:{' '}
            <button
              type="button"
              className="exploring-pill"
              onClick={() => setSelectedState('All India')}
              title="Click to reset to All India"
            >
              {selectedState}
            </button>
          </p>
        </div>

        <div className="india-banner-outer">
          <div className="india-banner-inner">
            <div className="india-banner-copy">
              <span className="analytics-badge">
                <BarChart3 size={16} strokeWidth={2.7} className="analytics-badge-icon" />
                <span>REGIONAL USER ANALYTICS</span>
              </span>
              <h3 className="banner-title">
                Explore the <span className="banner-blue">7CodeArena</span> community
              </h3>
              <p className="banner-desc">
                Move your cursor over any state on the map to explore its registered user count.
              </p>
              <div className="banner-live-row">
                <span className="live-green-dot" aria-hidden="true" />
                <span>Live regional statistics</span>
              </div>
            </div>
            <div className="india-banner-chart">
              <GrowthChartSvg />
            </div>
          </div>
        </div>

        <div className="india-dash-outer">
          <div className="india-dash-inner">
            <div
              className="india-map-col"
              onMouseLeave={() => {
                setSelectedState('All India');
                setHoveredDot(null);
              }}
            >
              <div className="india-map-stage">
                <img
                  src={isDark ? '/india-map-dark.png' : '/india-map-light.png'}
                  alt="Colorful map of India showing 7CodeArena registered users by state"
                  className="india-map-img"
                />
                {MAP_HOTSPOTS.map((spot) => (
                  <button
                    key={spot.name}
                    type="button"
                    className={`map-hotspot ${selectedState === spot.name ? 'is-selected' : ''}`}
                    style={{ left: spot.left, top: spot.top, width: spot.width, height: spot.height }}
                    onMouseEnter={() => setSelectedState(spot.name)}
                    onFocus={() => setSelectedState(spot.name)}
                    onClick={() => setSelectedState(spot.name)}
                    aria-label={`${spot.name}: ${formatNum(data.allStates[spot.name])} registered users`}
                    title={`${spot.name} — ${formatNum(data.allStates[spot.name])} users`}
                  />
                ))}

                {/* Blinking state dots covering every state & UT across India */}
                {STATE_DOTS.map((dot) => {
                  const isTop = Boolean(dot.topState);
                  const isHovered = hoveredDot === dot.name;
                  const count = data.allStates[dot.name];
                  return (
                    <button
                      key={dot.name}
                      type="button"
                      className={`state-blink-dot ${isTop ? 'is-top' : ''} ${isHovered ? 'is-hovered' : ''}`}
                      style={{
                        left: `${dot.left}%`,
                        top: `${dot.top}%`,
                        '--dot-delay': dot.delay,
                      }}
                      onMouseEnter={() => {
                        setHoveredDot(dot.name);
                        if (count !== undefined) setSelectedState(dot.name);
                      }}
                      onMouseLeave={() => setHoveredDot(null)}
                      onFocus={() => {
                        setHoveredDot(dot.name);
                        if (count !== undefined) setSelectedState(dot.name);
                      }}
                      onBlur={() => setHoveredDot(null)}
                      onClick={() => {
                        setHoveredDot(dot.name);
                        if (count !== undefined) setSelectedState(dot.name);
                      }}
                      aria-label={count !== undefined ? `${dot.name}: ${formatNum(count)} users` : dot.name}
                    >
                      <span className="dot-ping" aria-hidden="true" />
                      <span className="dot-core" aria-hidden="true" />
                      {isHovered && (
                        <span className="dot-tooltip" role="tooltip">
                          <strong>{dot.name}</strong>
                          {count !== undefined && <small>{formatNum(count)} users</small>}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="india-center-col">
              <div className="top-state-outer">
                <div className="top-state-pill">
                  <Crown size={17} strokeWidth={2.3} fill="#ffffff" />
                  <span>Top Registered State</span>
                </div>
                <div className="top-state-inner">
                  <div className="top-state-info">
                    <div className="top-state-name">{data.topState.name}</div>
                    <div className="top-state-count-pill">{formatNum(data.topState.users)}</div>
                    <div className="top-state-label">Registered Users</div>
                  </div>
                  <div className="top-state-map">
                    <img
                      src={isDark ? '/bihar-pin-dark.png' : '/bihar-pin-light.png'}
                      alt="Bihar map highlight with location pin"
                      className="bihar-pin-img"
                    />
                  </div>
                </div>
              </div>

              <div className="top5-block">
                <div className="top5-heading">
                  <BarChart3 size={20} strokeWidth={2.6} className="top5-heading-icon" />
                  <span>Top 5 States by Registrations</span>
                </div>
                <div className="top5-list">
                  {data.topStates.map((st) => {
                    const isOrange = st.accent === 'orange';
                    const isActive = selectedState === st.name;
                    return (
                      <button
                        key={st.name}
                        type="button"
                        className={`top5-row ${isActive ? 'is-active' : ''}`}
                        onMouseEnter={() => setSelectedState(st.name)}
                        onClick={() => setSelectedState(st.name)}
                      >
                        <span className={`top5-rank ${isOrange ? 'rank-orange' : 'rank-blue'}`}>{st.rank}</span>
                        <span className="top5-name">{st.name}</span>
                        <span className="top5-track">
                          <span className={`top5-fill ${isOrange ? 'fill-orange' : 'fill-blue'}`} style={{ width: `${st.share}%` }} />
                        </span>
                        <span className="top5-value">{formatNum(st.users)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="india-col-divider" aria-hidden="true" />

            <div className="india-right-col">
              <div className="metric-card-outer">
                <div className="metric-pill">
                  <MapPin size={16} strokeWidth={2.5} className="metric-pin-icon" />
                  <span>REGION METRIC</span>
                </div>
                <div className="metric-card-inner">
                  <div className="metric-region-name">{selectedState}</div>
                  <div className="metric-region-count">{formatNum(activeCount)}</div>
                  <div className="metric-region-label">registered users</div>
                </div>
              </div>

              <div className="highest-box-wrap">
                <div className="highest-users-icon" aria-hidden="true">
                  <Users size={38} strokeWidth={2} fill="currentColor" fillOpacity="0.22" />
                </div>
                <div className="highest-box">
                  <span>Highest registrations</span>
                  <span>
                    from <strong className="highest-orange">{data.topState.name}</strong>
                  </span>
                  <strong className="highest-orange">({formatNum(data.topState.users)} users)</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
