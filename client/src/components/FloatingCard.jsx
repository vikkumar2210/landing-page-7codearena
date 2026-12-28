export function CardIcon({ type }) {
  switch (type) {
    case 'problems':
      return (
        <svg viewBox="0 0 36 32" className="fcard-svg blue" aria-hidden="true">
          <polygon points="18,2 33,9.5 18,17 3,9.5" />
          <path d="M3,15.5 L18,23 L33,15.5 L33,19 L18,26.5 L3,19 Z" />
          <path d="M3,22 L18,29.5 L33,22 L33,25.5 L18,33 L3,25.5 Z" transform="translate(0,-2)" />
        </svg>
      );
    case 'battle':
      return (
        <svg viewBox="0 0 36 32" className="fcard-svg orange" aria-hidden="true">
          <path d="M10,3 H26 V12 C26,17.2 22.4,21 18,21 C13.6,21 10,17.2 10,12 Z" />
          <path d="M10,6 H5 C5,12 7.5,14.8 11,15" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M26,6 H31 C31,12 28.5,14.8 25,15" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="16" y="20" width="4" height="5" />
          <rect x="11" y="25" width="14" height="4" rx="1.5" />
          <polygon
            points="18,7 19.3,10 22.5,10.2 20,12.2 20.8,15.2 18,13.6 15.2,15.2 16,12.2 13.5,10.2 16.7,10"
            fill="var(--card-icon-cut)"
          />
        </svg>
      );
    case 'code':
      return (
        <svg viewBox="0 0 40 30" className="fcard-svg orange" aria-hidden="true">
          <path
            d="M12,7 L4,15 L12,23 M28,7 L36,15 L28,23 M22.5,4 L17.5,26"
            fill="none"
            stroke="currentColor"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'course':
      return (
        <svg viewBox="0 0 38 30" className="fcard-svg blue" aria-hidden="true">
          <path
            d="M4,6 C9,4 14.5,5 19,8.5 C23.5,5 29,4 34,6 V24 C29,22 23.5,23 19,26.5 C14.5,23 9,22 4,24 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <line x1="19" y1="8.5" x2="19" y2="26" stroke="currentColor" strokeWidth="2.8" />
          <line x1="8" y1="12" x2="14.5" y2="12.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="8" y1="17" x2="14.5" y2="17.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="23.5" y1="12.5" x2="30" y2="12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="23.5" y1="17.5" x2="30" y2="17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'jobs':
      return (
        <svg viewBox="0 0 36 32" className="fcard-svg orange" aria-hidden="true">
          <path
            d="M12,8 V6 C12,4.3 13.3,3 15,3 H21 C22.7,3 24,4.3 24,6 V8"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <rect x="3" y="8" width="30" height="20" rx="3.5" />
          <path d="M3,15 Q18,20 33,15" fill="none" stroke="var(--card-icon-cut)" strokeWidth="2.4" />
          <rect x="15.5" y="14.5" width="5" height="4.5" rx="1" fill="var(--card-icon-cut)" />
        </svg>
      );
    case 'community':
      return (
        <svg viewBox="0 0 42 32" className="fcard-svg blue" aria-hidden="true">
          <circle cx="21" cy="9" r="5" />
          <circle cx="10" cy="12" r="3.8" />
          <circle cx="32" cy="12" r="3.8" />
          <path d="M12.5,27 C12.5,20.5 16,16.5 21,16.5 C26,16.5 29.5,20.5 29.5,27 Z" />
          <path d="M2.5,26 C2.5,21 5.2,17.8 9.2,17.8 C11.2,17.8 12.6,18.5 13.6,19.7 C11.5,21.5 10.6,23.8 10.5,26 Z" />
          <path d="M39.5,26 C39.5,21 36.8,17.8 32.8,17.8 C30.8,17.8 29.4,18.5 28.4,19.7 C30.5,21.5 31.4,23.8 31.5,26 Z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function FloatingCard({
  accent = 'blue',
  icon,
  title,
  subtitle,
  className = '',
  onClick,
  style,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`floating-card ${accent} ${className}`}
      style={style}
      aria-label={`${title} ${subtitle}`}
    >
      <span className="floating-card-inner">
        <CardIcon type={icon} />
        <span className="fcard-title">{title}</span>
        <span className="fcard-subtitle">{subtitle}</span>
      </span>
    </button>
  );
}
