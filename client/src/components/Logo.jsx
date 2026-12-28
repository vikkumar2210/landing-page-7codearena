export function Logo({ compact = false }) {
  return (
    <span className="brand-link">
      <img
        src="/assets/7ca-logo.png"
        alt="7CodeArena logo"
        className="brand-mark"
        width="50"
        height="50"
      />
      <span className="brand-wordmark">
        <span className="brand-title">
          <span className="brand-title-lead">7CODE</span>
          <span className="brand-title-accent">ARENA</span>
        </span>
        {!compact && <span className="brand-subtitle">Private Limited</span>}
      </span>
    </span>
  );
}
