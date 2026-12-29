import React from 'react';
import { Moon, Sun, Star, LogOut, User as UserIcon } from 'lucide-react';
import { BrandLogo } from './BrandLogo.jsx';

const NAV_LINKS = [
  { id: 'explore', label: 'Explore' },
  { id: 'battle-arena', label: 'Battle/Arena' },
  { id: 'about', label: 'About Us' },
  { id: 'feedback', label: 'Feedback' },
];

export function Navbar({
  theme,
  onToggleTheme,
  onOpenAuth,
  onOpenPremium,
  onNavClick,
  user,
  onLogout,
  activeNav,
}) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a
          href="#top"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            onNavClick('home');
          }}
        >
          <BrandLogo size={46} />
          <div className="brand-wordmark">
            <div className="brand-title">
              <span className="brand-code">7CODE</span>
              <span className="brand-arena">ARENA</span>
            </div>
            <div className="brand-sub">PRIVATE LIMITED</div>
          </div>
        </a>

        <nav className="nav-menu" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              className={`nav-link ${activeNav === link.id ? 'is-active' : ''}`}
              onClick={() => onNavClick(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          {user ? (
            <div className="user-pill">
              <UserIcon size={15} />
              <span>{user.username}</span>
              <button
                type="button"
                className="logout-icon-btn"
                onClick={onLogout}
                title="Log out"
                aria-label="Log out"
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn-login"
              onClick={() => onOpenAuth('login')}
            >
              Log In
            </button>
          )}

          <button
            type="button"
            className="btn-premium"
            onClick={onOpenPremium}
          >
            <span className="premium-sparkle s1" aria-hidden="true" />
            <span className="premium-sparkle s2" aria-hidden="true" />
            <Star size={15} fill="currentColor" strokeWidth={1.9} className="premium-star" />
            <span className="premium-label">Premium</span>
          </button>

          <button
            type="button"
            className="btn-theme"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? (
              <Sun size={18} strokeWidth={2.2} />
            ) : (
              <Moon size={18} fill="currentColor" strokeWidth={1.4} />
            )}
            <span className="sr-only">Toggle theme</span>
          </button>
        </div>
      </div>
    </header>
  );
}
