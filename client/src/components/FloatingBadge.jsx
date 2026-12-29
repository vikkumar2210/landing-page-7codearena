import React from 'react';
import {
  Layers,
  Trophy,
  Code2,
  BookOpen,
  Briefcase,
  Users,
} from 'lucide-react';

function BadgeIcon({ type, accent }) {
  const colorClass = accent === 'orange' ? 'icon-orange' : 'icon-blue';
  switch (type) {
    case 'layers':
      return <Layers size={30} strokeWidth={2.3} className={`badge-icon ${colorClass}`} fill="currentColor" fillOpacity="0.22" />;
    case 'trophy':
      return <Trophy size={30} strokeWidth={2.2} className={`badge-icon ${colorClass}`} fill="currentColor" fillOpacity="0.24" />;
    case 'code':
      return <Code2 size={32} strokeWidth={2.8} className={`badge-icon ${colorClass}`} />;
    case 'book':
      return <BookOpen size={30} strokeWidth={2.2} className={`badge-icon ${colorClass}`} fill="currentColor" fillOpacity="0.18" />;
    case 'briefcase':
      return <Briefcase size={30} strokeWidth={2.2} className={`badge-icon ${colorClass}`} fill="currentColor" fillOpacity="0.2" />;
    case 'users':
    default:
      return <Users size={30} strokeWidth={2.2} className={`badge-icon ${colorClass}`} fill="currentColor" fillOpacity="0.22" />;
  }
}

export function FloatingBadge({ feature, positionClass, onSelect }) {
  const isOrange = feature.accent === 'orange';

  return (
    <button
      type="button"
      className={`floating-badge ${positionClass} ${isOrange ? 'badge-orange' : 'badge-blue'} badge-slug-${feature.slug}`}
      onClick={() => onSelect(feature)}
      aria-label={`${feature.title} ${feature.subtitle}`}
    >
      <div className="badge-inner">
        <div className="badge-icon-wrap">
          <BadgeIcon type={feature.icon} accent={feature.accent} />
        </div>
        <div className="badge-title">{feature.title}</div>
        <div className="badge-subtitle">{feature.subtitle}</div>
      </div>
    </button>
  );
}
