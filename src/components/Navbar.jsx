import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandMonogram } from './BrandMonogram';
import { EDITORIAL_EASE } from './RevealMotion';

const NAV_ITEMS = [
  { label: 'Collection', path: '/collection', sectionId: 'featured-properties' },
  { label: 'Residences', path: '/#signature-residences', sectionId: 'signature-residences' },
  { label: 'Philosophy', path: '/#philosophy', sectionId: 'philosophy' },
  { label: 'Locations', path: '/#locations', sectionId: 'locations' },
  { label: 'Architecture', path: '/#architecture', sectionId: 'architecture' },
  { label: 'Gallery', path: '/#gallery', sectionId: 'gallery' },
];

export function Navbar({ onNavigateSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 42);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleItemClick = (e, item) => {
    setMobileOpen(false);
    if (item.path === '/collection') {
      return;
    }
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => onNavigateSection(item.sectionId), 320);
    } else {
      onNavigateSection(item.sectionId);
    }
  };

  const handleConsultationClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => onNavigateSection('consultation'), 320);
    } else {
      onNavigateSection('consultation');
    }
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container site-header__inner">
          <Link to="/" aria-label="Aurelis Estates Home">
            <BrandMonogram />
          </Link>

          <nav className="site-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isCollectionActive =
                item.path === '/collection' && location.pathname === '/collection';
              if (item.path === '/collection') {
                return (
                  <Link
                    key={item.label}
                    to="/collection"
                    className={`site-nav__link ${isCollectionActive ? 'site-nav__link--active' : ''}`}
                  >
                    {item.label}
                  </Link>
                );
              }
              return (
                <a
                  key={item.label}
                  href={item.path}
                  onClick={(e) => handleItemClick(e, item)}
                  className="site-nav__link"
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="site-header__actions">
            <a
              href="/#consultation"
              onClick={handleConsultationClick}
              className="header-cta"
            >
              <span>Private Consultation</span>
              <ArrowUpRight size={14} strokeWidth={1.4} />
            </a>

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <span>Menu</span>
              <Menu size={18} strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: '-4%' }}
            animate={{ opacity: 1, y: '0%' }}
            exit={{ opacity: 0, y: '-4%' }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="mobile-drawer__top">
              <Link to="/" onClick={() => setMobileOpen(false)}>
                <BrandMonogram compact />
              </Link>
              <button
                type="button"
                className="menu-toggle"
                style={{ display: 'inline-flex' }}
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
              >
                <span>Close</span>
                <X size={20} strokeWidth={1.4} />
              </button>
            </div>

            <nav className="mobile-drawer__links" aria-label="Mobile Links">
              {NAV_ITEMS.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.08 + index * 0.05, ease: EDITORIAL_EASE }}
                >
                  {item.path === '/collection' ? (
                    <Link
                      to="/collection"
                      className="mobile-drawer__item"
                      onClick={() => setMobileOpen(false)}
                    >
                      <span className="mobile-drawer__num">0{index + 1}</span>
                      <span>{item.label}</span>
                    </Link>
                  ) : (
                    <a
                      href={item.path}
                      className="mobile-drawer__item"
                      onClick={(e) => handleItemClick(e, item)}
                    >
                      <span className="mobile-drawer__num">0{index + 1}</span>
                      <span>{item.label}</span>
                    </a>
                  )}
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.42, ease: EDITORIAL_EASE }}
              >
                <a
                  href="/#consultation"
                  className="mobile-drawer__item"
                  onClick={handleConsultationClick}
                >
                  <span className="mobile-drawer__num">07</span>
                  <span style={{ color: 'var(--accent-champagne)' }}>Private Consultation</span>
                </a>
              </motion.div>
            </nav>

            <div className="mobile-drawer__meta">
              <div>
                <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>
                  Geneva Desk
                </div>
                <div>Rue du Rhône 42 · +41 22 518 0940</div>
              </div>
              <div>
                <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>
                  Private Advisory
                </div>
                <div>concierge@aurelis-estates.com</div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
