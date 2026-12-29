import React from 'react';

const BUBBLE_LAYOUT = [
  'b-tl-giant',
  'b-tl-small',
  'b-ml-med',
  'b-bl-large',
  'b-bl-tiny',
  'b-tr-tiny',
  'b-tr-large',
  'b-mr-med',
  'b-br-small',
  'b-br-giant',
];

export function AmbientBubbles() {
  return (
    <div className="ambient-bg" aria-hidden="true">
      <div className="ambient-gradient" />
      <div className="ambient-bubbles">
        {BUBBLE_LAYOUT.map((cls) => (
          <span key={cls} className={`ambient-bubble ${cls}`} />
        ))}
      </div>
    </div>
  );
}
