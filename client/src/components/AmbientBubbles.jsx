import React from 'react';

const SECTION_BUBBLE_SETS = {
  hero: [
    { x: '4%', y: '10%', size: 92, path: 'drift-a', dur: '13s', delay: '-2s' },
    { x: '16%', y: '20%', size: 22, path: 'drift-c', dur: '8.5s', delay: '-4s' },
    { x: '8%', y: '56%', size: 48, path: 'drift-b', dur: '11s', delay: '-6s' },
    { x: '22%', y: '78%', size: 18, path: 'drift-a', dur: '9s', delay: '-1s' },
    { x: '34%', y: '12%', size: 32, path: 'drift-b', dur: '10s', delay: '-5s' },
    { x: '37%', y: '68%', size: 64, path: 'drift-c', dur: '14s', delay: '-7s' },
    { x: '88%', y: '12%', size: 30, path: 'drift-a', dur: '9.6s', delay: '-3s' },
    { x: '93%', y: '44%', size: 112, path: 'drift-b', dur: '15.5s', delay: '-8s' },
    { x: '82%', y: '82%', size: 26, path: 'drift-c', dur: '8.8s', delay: '-2.5s' },
  ],
  explore: [
    { x: '2%', y: '14%', size: 74, path: 'drift-b', dur: '13.4s', delay: '-3s' },
    { x: '11%', y: '44%', size: 20, path: 'drift-a', dur: '8.2s', delay: '-5s' },
    { x: '4%', y: '74%', size: 108, path: 'drift-c', dur: '15.8s', delay: '-6s' },
    { x: '18%', y: '86%', size: 34, path: 'drift-b', dur: '10.4s', delay: '-1.5s' },
    { x: '48%', y: '8%', size: 24, path: 'drift-c', dur: '9.2s', delay: '-4s' },
    { x: '51%', y: '52%', size: 46, path: 'drift-a', dur: '11.8s', delay: '-7s' },
    { x: '91%', y: '18%', size: 96, path: 'drift-a', dur: '14.2s', delay: '-2s' },
    { x: '84%', y: '46%', size: 18, path: 'drift-b', dur: '8.6s', delay: '-5.5s' },
    { x: '93%', y: '78%', size: 54, path: 'drift-c', dur: '12.4s', delay: '-3.5s' },
  ],
  arena: [
    { x: '3%', y: '18%', size: 104, path: 'drift-c', dur: '15s', delay: '-4s' },
    { x: '15%', y: '34%', size: 24, path: 'drift-b', dur: '9.4s', delay: '-1s' },
    { x: '7%', y: '74%', size: 42, path: 'drift-a', dur: '11.2s', delay: '-6s' },
    { x: '29%', y: '12%', size: 18, path: 'drift-c', dur: '8.4s', delay: '-3s' },
    { x: '41%', y: '82%', size: 68, path: 'drift-b', dur: '13.6s', delay: '-7s' },
    { x: '68%', y: '8%', size: 32, path: 'drift-a', dur: '10.2s', delay: '-2.2s' },
    { x: '92%', y: '24%', size: 78, path: 'drift-b', dur: '14s', delay: '-5s' },
    { x: '89%', y: '68%', size: 22, path: 'drift-c', dur: '8.9s', delay: '-4.2s' },
    { x: '95%', y: '82%', size: 56, path: 'drift-a', dur: '12.6s', delay: '-1.8s' },
  ],
  founder: [
    { x: '2%', y: '12%', size: 60, path: 'drift-a', dur: '12.2s', delay: '-2.5s' },
    { x: '12%', y: '26%', size: 18, path: 'drift-c', dur: '8.4s', delay: '-4.8s' },
    { x: '5%', y: '62%', size: 116, path: 'drift-b', dur: '16s', delay: '-7.2s' },
    { x: '20%', y: '88%', size: 28, path: 'drift-a', dur: '9.8s', delay: '-1.2s' },
    { x: '49%', y: '6%', size: 38, path: 'drift-b', dur: '10.8s', delay: '-5.5s' },
    { x: '78%', y: '12%', size: 20, path: 'drift-c', dur: '8.6s', delay: '-3.1s' },
    { x: '91%', y: '28%', size: 88, path: 'drift-c', dur: '14.4s', delay: '-6.3s' },
    { x: '86%', y: '62%', size: 34, path: 'drift-a', dur: '10.2s', delay: '-2s' },
    { x: '93%', y: '80%', size: 66, path: 'drift-b', dur: '13.4s', delay: '-4.4s' },
  ],
  india: [
    { x: '3%', y: '10%', size: 84, path: 'drift-b', dur: '14.2s', delay: '-3.4s' },
    { x: '14%', y: '28%', size: 20, path: 'drift-a', dur: '8.5s', delay: '-1.7s' },
    { x: '4%', y: '66%', size: 48, path: 'drift-c', dur: '11.8s', delay: '-6.1s' },
    { x: '16%', y: '88%', size: 102, path: 'drift-a', dur: '15.4s', delay: '-4.9s' },
    { x: '46%', y: '5%', size: 26, path: 'drift-b', dur: '9.6s', delay: '-2.8s' },
    { x: '62%', y: '91%', size: 36, path: 'drift-c', dur: '10.6s', delay: '-5.3s' },
    { x: '88%', y: '14%', size: 62, path: 'drift-a', dur: '12.8s', delay: '-3.9s' },
    { x: '94%', y: '48%', size: 18, path: 'drift-b', dur: '8.3s', delay: '-6.6s' },
    { x: '90%', y: '78%', size: 112, path: 'drift-c', dur: '15.8s', delay: '-2.1s' },
  ],
};

export function SectionBubbles({ variant = 'hero' }) {
  const bubbles = SECTION_BUBBLE_SETS[variant] || SECTION_BUBBLE_SETS.hero;

  return (
    <div className={`sec-bubbles sec-bubbles-${variant}`} aria-hidden="true">
      {bubbles.map((b, idx) => (
        <span
          key={`${variant}-${idx}`}
          className={`sec-bubble ${b.path}`}
          style={{
            left: b.x,
            top: b.y,
            width: `${b.size}px`,
            height: `${b.size}px`,
            animationDuration: b.dur,
            animationDelay: b.delay,
          }}
        />
      ))}
    </div>
  );
}
