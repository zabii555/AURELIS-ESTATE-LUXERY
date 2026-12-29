import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ARCHITECTURAL_DISCIPLINES } from '../data/estatesData';
import { EDITORIAL_EASE, RevealBlock } from './RevealMotion';

export function ArchitecturalExcellence() {
  const [activeTab, setActiveTab] = useState(0);
  const active = ARCHITECTURAL_DISCIPLINES[activeTab];

  return (
    <section
      id="architecture"
      className="excellence"
      aria-labelledby="architecture-heading"
    >
      <div className="container">
        <div className="excellence__grid">
          <div>
            <RevealBlock>
              <div className="eyebrow eyebrow--dark">
                <span className="eyebrow__line" />
                <span>05 / Architectural Excellence</span>
              </div>
              <h2
                id="architecture-heading"
                className="section-title"
                style={{ marginTop: '1.15rem', color: 'var(--ink-charcoal)' }}
              >
                Tectonic Craft &amp; <em>Material Honesty</em>
              </h2>
              <p
                style={{
                  marginTop: '1.25rem',
                  color: 'var(--ink-charcoal-muted)',
                  maxWidth: '46ch',
                }}
              >
                Before any residence enters the Aurelis portfolio, our architectural council
                audits its structural precision, acoustic silence, and material longevity.
              </p>
            </RevealBlock>

            <div className="discipline-tabs" role="tablist" aria-label="Architectural Disciplines">
              {ARCHITECTURAL_DISCIPLINES.map((item, idx) => {
                const isActive = idx === activeTab;
                return (
                  <button
                    key={item.code}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(idx)}
                    className={`discipline-tab ${isActive ? 'discipline-tab--active' : ''}`}
                  >
                    <div className="discipline-tab__header">
                      <h3 className="discipline-tab__title">{item.title}</h3>
                      <span className="discipline-tab__code tabular">{item.code}</span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isActive ? (
                        <motion.p
                          key="desc"
                          className="discipline-tab__desc"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                        >
                          {item.description}
                        </motion.p>
                      ) : null}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="excellence-showcase">
            <div className="excellence-showcase__frame">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.code}
                  src={active.image}
                  alt={active.title}
                  className="excellence-showcase__img"
                  initial={{ opacity: 0.25, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                />
              </AnimatePresence>
            </div>

            <div className="excellence-showcase__specs">
              {active.specs.map((spec) => (
                <div key={spec.label}>
                  <div className="hero__telemetry-label">{spec.label}</div>
                  <div
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.35rem',
                      color: 'var(--ink-ivory)',
                    }}
                  >
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
