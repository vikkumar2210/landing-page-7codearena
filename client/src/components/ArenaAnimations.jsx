const LEFT_CODE_LINES = [
  { text: 'const arena = init();', tone: 'cyan' },
  { text: 'fn solve(nums, k) {', tone: 'blue' },
  { text: '  let map = new Map();', tone: 'muted' },
  { text: '  for (let i=0;i<n;i++)', tone: 'muted' },
  { text: '    if (map.has(k-x))', tone: 'amber' },
  { text: '      return [j, i];', tone: 'green' },
  { text: '}', tone: 'blue' },
  { text: 'await battle.join();', tone: 'cyan' },
  { text: 'emit("SUBMIT_CODE");', tone: 'amber' },
  { text: 'status: ACCEPTED ✓', tone: 'green' },
  { text: 'runtime: 12ms (98%)', tone: 'cyan' },
  { text: 'memory: 41.2 MB', tone: 'muted' },
];

const RIGHT_CODE_LINES = [
  { text: '$ npm run battle', tone: 'cyan' },
  { text: '> compiling O(n)...', tone: 'muted' },
  { text: '✓ test 1..10 passed', tone: 'green' },
  { text: '✓ test 11..28 passed', tone: 'green' },
  { text: '✓ test 29..42 passed', tone: 'green' },
  { text: 'combo: 7x STREAK', tone: 'amber' },
  { text: 'reward: +180 XP', tone: 'amber' },
  { text: 'rank: #12 ▲ (+4)', tone: 'cyan' },
  { text: 'deploy -> 7Jobs OK', tone: 'green' },
  { text: '> awaiting opponent', tone: 'muted' },
  { text: 'ping: 18ms | LIVE', tone: 'cyan' },
  { text: 'score: 9940 pts', tone: 'amber' },
];

const TROPHY_SPARKS = [
  { left: '22%', top: '18%', delay: '0s', size: '12px' },
  { left: '78%', top: '22%', delay: '1.1s', size: '10px' },
  { left: '49%', top: '10%', delay: '0.55s', size: '14px' },
  { left: '34%', top: '62%', delay: '1.7s', size: '9px' },
  { left: '68%', top: '68%', delay: '2.2s', size: '11px' },
];

export default function ArenaAnimations() {
  return (
    <div className="arena-fx-layer" aria-hidden="true">
      {/* Overhead Dome Spotlight Breathing Pulse */}
      <div className="fx-dome-light" />

      {/* Left Blue Hanging Banner — Breeze Sway + Sliding Cloth Highlight */}
      <div className="fx-banner fx-banner-left">
        <span className="fx-cloth-wave" />
        <span className="fx-cloth-shadow" />
      </div>

      {/* Right Orange Hanging Banner — Breeze Sway + Sliding Cloth Highlight */}
      <div className="fx-banner fx-banner-right">
        <span className="fx-cloth-wave orange" />
        <span className="fx-cloth-shadow" />
      </div>

      {/* Center Golden Trophy — Same trophy, radiant blink + gleaming stars */}
      <div className="fx-trophy-zone">
        <span className="fx-trophy-halo" />
        <span className="fx-trophy-sweep" />
        {TROPHY_SPARKS.map((sp, i) => (
          <span
            key={i}
            className="fx-star-glint"
            style={{
              left: sp.left,
              top: sp.top,
              width: sp.size,
              height: sp.size,
              animationDelay: sp.delay,
            }}
          />
        ))}
      </div>

      {/* Left Laptop Screen — Live Running Code Feed */}
      <div className="fx-screen fx-screen-left">
        <div className="fx-code-scroll">
          {[...LEFT_CODE_LINES, ...LEFT_CODE_LINES].map((line, i) => (
            <div key={i} className={`fx-code-line ${line.tone}`}>
              {line.text}
            </div>
          ))}
        </div>
        <span className="fx-scanline" />
        <span className="fx-term-caret" />
      </div>

      {/* Right Laptop Screen — Live Test Runner & XP Stream */}
      <div className="fx-screen fx-screen-right">
        <div className="fx-code-scroll right">
          {[...RIGHT_CODE_LINES, ...RIGHT_CODE_LINES].map((line, i) => (
            <div key={i} className={`fx-code-line ${line.tone}`}>
              {line.text}
            </div>
          ))}
        </div>
        <span className="fx-scanline delay" />
        <span className="fx-term-caret right" />
      </div>

      {/* Coder Headphone Glow + Active Screen Reflection Light (looks like he's actively coding) */}
      <span className="fx-headset-glow left" />
      <span className="fx-headset-glow right" />
      <span className="fx-screen-reflect" />
      <span className="fx-hoodie-emblem-glow" />

      {/* Orange Battleground Floor Energy Ring Pulse */}
      <div className="fx-ring-pulse" />
    </div>
  );
}
