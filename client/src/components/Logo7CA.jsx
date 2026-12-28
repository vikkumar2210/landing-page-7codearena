import logo7ca from '../assets/logo-7ca.png';

export default function Logo7CA({ onClick, compact = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="brand-logo"
      aria-label="7CODEARENA Private Limited home"
    >
      <img
        src={logo7ca}
        alt="7CA Logo"
        className={`brand-emblem ${compact ? 'compact' : ''}`}
      />
      <span className="brand-text">
        <span className="brand-wordmark">
          <span className="brand-7code">7CODE</span>
          <span className="brand-arena">ARENA</span>
        </span>
        <span className="brand-subtitle">PRIVATE LIMITED</span>
      </span>
    </button>
  );
}
