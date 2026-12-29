import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { RESIDENCES } from '../data/estatesData';
import { EDITORIAL_EASE, RevealBlock } from './RevealMotion';

export function SignatureResidences() {
  const signatures = useMemo(() => RESIDENCES.filter((r) => r.isSignature), []);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = signatures[activeIndex];

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % signatures.length);
  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + signatures.length) % signatures.length);

  return (
    <section
      id="signature-residences"
      className="signatures"
      aria-labelledby="signature-heading"
    >
      <div className="container">
        <div className="section-head section-head--split">
          <RevealBlock>
            <div className="eyebrow eyebrow--dark">
              <span className="eyebrow__line" />
              <span>02 / Signature Residences</span>
            </div>
            <h2
              id="signature-heading"
              className="section-title"
              style={{ marginTop: '1.15rem', color: 'var(--ink-charcoal)' }}
            >
              Monographs in <em>Light & Form</em>
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.1}>
            <p className="section-lead" style={{ color: 'var(--ink-charcoal-muted)' }}>
              Four trophy architectural works currently held under bespoke Aurelis private
              mandates across Europe, Asia, and North America.
            </p>
          </RevealBlock>
        </div>

        <div className="signatures__grid">
          <div>
            <div className="signatures__list" role="listbox" aria-label="Signature Residence Selector">
              {signatures.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`signature-row ${isActive ? 'signature-row--active' : ''}`}
                  >
                    <span className="signature-row__idx tabular">0{idx + 1}</span>
                    <span>
                      <span className="signature-row__name">{item.title}</span>
                      <span className="signature-row__place">{item.location}</span>
                    </span>
                    <span className="signature-row__val tabular">{item.price}</span>
                  </button>
                );
              })}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: '2rem',
              }}
            >
              <span
                className="tabular"
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-charcoal-subtle)',
                }}
              >
                0{activeIndex + 1} — 0{signatures.length} · {active.architect}
              </span>

              <div style={{ display: 'flex', gap: '0.65rem' }}>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous Signature Residence"
                  style={{
                    padding: '0.65rem',
                    border: '1px solid var(--hairline-light-strong)',
                    color: 'var(--ink-charcoal)',
                  }}
                >
                  <ArrowLeft size={16} strokeWidth={1.4} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next Signature Residence"
                  style={{
                    padding: '0.65rem',
                    border: '1px solid var(--hairline-light-strong)',
                    color: 'var(--ink-charcoal)',
                  }}
                >
                  <ArrowRight size={16} strokeWidth={1.4} />
                </button>
              </div>
            </div>
          </div>

          <div className="signature-stage">
            <Link
              to={`/residence/${active.slug}`}
              className="signature-stage__frame"
              style={{ display: 'block' }}
              data-cursor="VIEW"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id}
                  src={active.heroImage}
                  alt={active.title}
                  className="signature-stage__img"
                  initial={{ opacity: 0.25, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
                />
              </AnimatePresence>
            </Link>

            <div className="signature-stage__panel">
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.7rem, 2.3vw, 2.2rem)',
                    fontWeight: 400,
                    lineHeight: 1.1,
                  }}
                >
                  {active.subtitle}
                </h3>
                <p
                  style={{
                    marginTop: '0.65rem',
                    color: 'var(--ink-charcoal-muted)',
                    maxWidth: '46ch',
                    fontSize: '0.94rem',
                  }}
                >
                  {active.summary}
                </p>

                <div className="signature-stage__materials">
                  {active.materials.map((mat) => (
                    <span key={mat} className="material-pill">
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                to={`/residence/${active.slug}`}
                className="btn-editorial btn-editorial--dark"
              >
                <span>View Residence</span>
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
