import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { BrandMonogram } from './BrandMonogram';

export function Footer({ onNavigateSection }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const jumpTo = (e, id) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => onNavigateSection(id), 320);
    } else {
      onNavigateSection(id);
    }
  };

  const handleDispatchSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer" aria-label="Footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" aria-label="Aurelis Estates Top">
              <BrandMonogram />
            </Link>
            <p
              style={{
                marginTop: '1.35rem',
                color: 'var(--ink-ivory-muted)',
                fontSize: '0.92rem',
                maxWidth: '34ch',
              }}
            >
              Curating rare architectural residences and discreet sovereign mandates across Europe,
              Kyoto, and North America.
            </p>
          </div>

          <div>
            <div className="footer-col__title">Collection</div>
            <div className="footer-links">
              <Link to="/collection" className="footer-link">
                Complete Portfolio
              </Link>
              <Link to="/residence/villa-cap-aurelia" className="footer-link">
                Villa Cap Aurelia
              </Link>
              <Link to="/residence/kanso-pavilion-kyoto" className="footer-link">
                Kanso Pavilion, Kyoto
              </Link>
              <Link to="/residence/chalet-aurelia-gstaad" className="footer-link">
                Chalet Aurelia, Gstaad
              </Link>
              <Link to="/residence/casa-mirador-mallorca" className="footer-link">
                Casa Mirador, Mallorca
              </Link>
            </div>
          </div>

          <div>
            <div className="footer-col__title">The Practice</div>
            <div className="footer-links">
              <a
                href="/#philosophy"
                className="footer-link"
                onClick={(e) => jumpTo(e, 'philosophy')}
              >
                Our Philosophy
              </a>
              <a
                href="/#locations"
                className="footer-link"
                onClick={(e) => jumpTo(e, 'locations')}
              >
                Sovereign Enclaves
              </a>
              <a
                href="/#architecture"
                className="footer-link"
                onClick={(e) => jumpTo(e, 'architecture')}
              >
                Architectural Standards
              </a>
              <a
                href="/#gallery"
                className="footer-link"
                onClick={(e) => jumpTo(e, 'gallery')}
              >
                Lifestyle Gallery
              </a>
              <a
                href="/#consultation"
                className="footer-link"
                onClick={(e) => jumpTo(e, 'consultation')}
              >
                Private Consultation
              </a>
            </div>
          </div>

          <div>
            <div className="footer-col__title">Private Dispatch</div>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-ivory-muted)' }}>
              Receive seasonal monographs of newly commissioned and off-market residences.
            </p>

            {subscribed ? (
              <div
                style={{
                  marginTop: '1.2rem',
                  padding: '0.9rem 1rem',
                  border: '1px solid var(--hairline-dark-strong)',
                  fontSize: '0.82rem',
                  color: 'var(--accent-champagne-bright)',
                }}
              >
                Subscribed to the Aurelis Quarterly Monograph.
              </div>
            ) : (
              <form className="dispatch-form" onSubmit={handleDispatchSubmit} noValidate>
                <label htmlFor="dispatch-email" className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden' }}>
                  Private Dispatch Email
                </label>
                <input
                  id="dispatch-email"
                  type="email"
                  placeholder="Enter email for private monograph"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button
                  type="submit"
                  aria-label="Subscribe to Private Dispatch"
                  style={{
                    color: 'var(--accent-champagne)',
                    paddingInline: '0.45rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                >
                  <ArrowRight size={16} strokeWidth={1.5} />
                </button>
              </form>
            )}
            {error ? (
              <span style={{ display: 'block', marginTop: '0.4rem', fontSize: '0.75rem', color: '#e39b89' }}>
                {error}
              </span>
            ) : null}
          </div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          AURELIS ESTATES
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Aurelis Estates AG · Geneva · London · New York · Dubai</span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <span>All mandates subject to private verification &amp; NDA</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="link-hairline"
              style={{ color: 'var(--ink-ivory-muted)' }}
              aria-label="Return to top of page"
            >
              <span>Return to Zenith</span>
              <ArrowUp size={13} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
