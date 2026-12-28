import React from 'react';

export function BrandLogo({ size = 48, className = '' }) {
  return (
    <img
      src="/logo-7ca.png"
      alt="7CodeArena logo"
      width={size}
      height={size}
      className={`brand-logo-img ${className}`.trim()}
      style={{ width: size, height: size }}
      draggable="false"
    />
  );
}
