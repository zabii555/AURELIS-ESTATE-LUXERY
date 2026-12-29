import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EXCLUSIVE_LOCATIONS } from '../data/estatesData';
import { EDITORIAL_EASE, RevealBlock } from './RevealMotion';

export function ExclusiveLocations() {
  const [selectedId, setSelectedId] = useState(EXCLUSIVE_LOCATIONS[0].id);
  const current = EXCLUSIVE_LOCATIONS.find((l) => l.id === selectedId) || EXCLUSIVE_LOCATIONS[0];

  return (
    <section id="locations" className="locations" aria-labelledby="locations-heading">
      <div className="container">
        <div className="section-head section-head--split">
          <RevealBlock>
            <div className="eyebrow">
              <span className="eyebrow__line" />
              <span>04 / Exclusive Locations</span>
            </div>
            <h2 id="locations-heading" className="section-title" style={{ marginTop: '1.15rem' }}>
              Sovereign <em>Enclaves</em>
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.1}>
            <p className="section-lead">
              Select a global destination to inspect active private mandates, seasonal windows, and
              prevailing architectural valuations.
            </p>
          </RevealBlock>
        </div>

        <div className="locations__grid">
          <div className="location-ledger" role="listbox" aria-label="Exclusive Locations Index">
            {EXCLUSIVE_LOCATIONS.map((loc) => {
              const isActive = loc.id === selectedId;
              return (
                <button
                  key={loc.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => setSelectedId(loc.id)}
                  onMouseEnter={() => setSelectedId(loc.id)}
                  className={`location-item ${isActive ? 'location-item--active' : ''}`}
                >
                  <span className="location-item__name">{loc.name}</span>
                  <span className="location-item__coords tabular">{loc.coordinates}</span>
                </button>
              );
            })}
          </div>

          <div className="location-dossier">
            <div className="location-dossier__media">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.name}
                  className="location-dossier__img"
                  initial={{ opacity: 0.2, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                />
              </AnimatePresence>
            </div>

            <div className="location-dossier__content">
              <div className="eyebrow">
                <span>{current.coordinates}</span>
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '2rem',
                  fontWeight: 300,
                  marginTop: '0.65rem',
                }}
              >
                {current.name}
              </h3>
              <p style={{ marginTop: '0.75rem', color: 'var(--ink-ivory-muted)', fontSize: '0.94rem' }}>
                {current.summary}
              </p>

              <div className="location-dossier__stats">
                <div>
                  <div className="hero__telemetry-label">Active Portfolio</div>
                  <div style={{ fontSize: '0.95rem', color: 'var(--ink-ivory)' }}>
                    {current.activeMandates}
                  </div>
                </div>
                <div>
                  <div className="hero__telemetry-label">Valuation Band</div>
                  <div className="tabular" style={{ fontSize: '0.95rem', color: 'var(--ink-ivory)' }}>
                    {current.valuationRange}
                  </div>
                </div>
                <div>
                  <div className="hero__telemetry-label">Prime Season</div>
                  <div style={{ fontSize: '0.95rem', color: 'var(--ink-ivory)' }}>
                    {current.seasonWindow}
                  </div>
                </div>
                <div>
                  <div className="hero__telemetry-label">Advisory Status</div>
                  <div style={{ fontSize: '0.95rem', color: 'var(--accent-champagne)' }}>
                    Private Viewing
                  </div>
                </div>
              </div>

              <Link
                to={`/collection?region=${encodeURIComponent(current.regionFilter)}`}
                className="link-hairline"
              >
                <span>Explore {current.regionFilter} Residences</span>
                <ArrowUpRight size={14} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
