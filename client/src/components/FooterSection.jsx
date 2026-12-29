import React from 'react';
import {
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Instagram,
  Facebook,
  Linkedin,
  Twitter,
  ArrowUpRight,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo.jsx';

const EXPLORE_LINKS = [
  { label: '7Problems', target: '#explore' },
  { label: '7Course', target: '#explore' },
  { label: 'Battle/Arena', target: '#battle-arena' },
  { label: '7Jobs', target: '#india-analytics' },
];

const LEGAL_LINKS = [
  { label: 'Terms of Service', action: 'Terms of Service' },
  { label: 'Privacy Policy', action: 'Privacy Policy' },
  { label: 'Refund Policy', action: 'Refund Policy' },
  { label: 'Cookie Policy', action: 'Cookie Policy' },
];

const SUPPORT_LINKS = [
  { label: 'Help Center', action: 'Help Center' },
  { label: 'Students', action: 'Students Program' },
  { label: 'Bug Bounty', action: 'Bug Bounty' },
  { label: 'Careers', action: 'Careers' },
];

export function FooterSection({ onNavClick, onActionClick }) {
  return (
    <footer className="site-footer" aria-label="7CodeArena footer">
      <div className="footer-container">
        <div className="footer-glass-card">
          <div className="footer-top-grid">
            {/* Brand & Contact Column */}
            <div className="footer-brand-col">
              <a
                href="#top"
                className="footer-brand"
                onClick={(e) => {
                  e.preventDefault();
                  onNavClick?.('home');
                }}
              >
                <BrandLogo size={44} />
                <div className="footer-wordmark">
                  <span className="footer-code">7CODE</span>
                  <span className="footer-arena">ARENA</span>
                  <small>PRIVATE LIMITED</small>
                </div>
              </a>

              <p className="footer-mission">
                Building communities, skills, and opportunities for the next generation of coders,
                creators, and problem solvers.
              </p>

              <div className="footer-contact-list">
                <div className="footer-contact-item">
                  <MapPin size={15} strokeWidth={2} className="footer-c-icon" />
                  <span>Nawab Ganj, Katra, Patna City, Sampatchak, Patna - 800008, Bihar</span>
                </div>
                <a href="mailto:support@7codearena.com" className="footer-contact-item footer-contact-link">
                  <Mail size={15} strokeWidth={2} className="footer-c-icon" />
                  <span>support@7codearena.com</span>
                </a>
                <a
                  href="https://wa.me/919279666140"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-contact-item footer-contact-link"
                >
                  <MessageCircle size={15} strokeWidth={2} className="footer-c-icon" />
                  <span>WhatsApp Only: +91 92796 66140</span>
                </a>
              </div>
            </div>

            {/* Explore Links */}
            <div className="footer-links-col">
              <h4 className="footer-col-title">Explore</h4>
              <ul className="footer-links-list">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.target}
                      onClick={(e) => {
                        e.preventDefault();
                        const el = document.querySelector(item.target);
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div className="footer-links-col">
              <h4 className="footer-col-title">Legal</h4>
              <ul className="footer-links-list">
                {LEGAL_LINKS.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      className="footer-link-btn"
                      onClick={() => onActionClick?.(`${item.action} page coming soon — contact support@7codearena.com.`)}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Links */}
            <div className="footer-links-col">
              <h4 className="footer-col-title">Support</h4>
              <ul className="footer-links-list">
                {SUPPORT_LINKS.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      className="footer-link-btn"
                      onClick={() => onActionClick?.(`${item.action} — reach out at support@7codearena.com.`)}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Socials & Channels Column */}
            <div className="footer-social-col">
              <h4 className="footer-col-title">Follow us On</h4>
              <div className="footer-socials-row">
                <a
                  href="#top"
                  aria-label="Instagram"
                  className="footer-social-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    onActionClick?.('Follow 7CodeArena on Instagram.');
                  }}
                >
                  <Instagram size={17} strokeWidth={2} />
                </a>
                <a
                  href="#top"
                  aria-label="Facebook"
                  className="footer-social-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    onActionClick?.('Follow 7CodeArena on Facebook.');
                  }}
                >
                  <Facebook size={17} strokeWidth={2} />
                </a>
                <a
                  href="#top"
                  aria-label="LinkedIn"
                  className="footer-social-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    onActionClick?.('Connect with 7CodeArena on LinkedIn.');
                  }}
                >
                  <Linkedin size={17} strokeWidth={2} />
                </a>
                <a
                  href="#top"
                  aria-label="X (Twitter)"
                  className="footer-social-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    onActionClick?.('Follow 7CodeArena on X (Twitter).');
                  }}
                >
                  <Twitter size={17} strokeWidth={2} />
                </a>
              </div>

              <h4 className="footer-col-title footer-channels-heading">Join Our Channels</h4>
              <div className="footer-channels-list">
                <button
                  type="button"
                  className="footer-channel-chip"
                  onClick={() => onActionClick?.('Telegram channel — Get latest updates.')}
                >
                  <Send size={15} strokeWidth={2} />
                  <span>
                    <strong>Telegram</strong>
                    <small>Get latest updates</small>
                  </span>
                  <ArrowUpRight size={14} className="footer-ch-arrow" />
                </button>
                <a
                  href="https://wa.me/919279666140"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-channel-chip"
                >
                  <MessageCircle size={15} strokeWidth={2} />
                  <span>
                    <strong>WhatsApp</strong>
                    <small>Community Support</small>
                  </span>
                  <ArrowUpRight size={14} className="footer-ch-arrow" />
                </a>
              </div>
            </div>
          </div>

          <div className="footer-divider" aria-hidden="true" />

          <div className="footer-bottom-bar">
            <p className="footer-copy">
              &copy; 2026 7CodeArena Private Limited. All Rights Reserved.
            </p>
            <p className="footer-slogan">
              <span>Battle Today</span>
              <span className="footer-slogan-sep">|</span>
              <strong>Hired Tomorrow.</strong>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
