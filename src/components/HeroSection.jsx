import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { HERO_ESTATE } from '../data/estatesData';
import { EDITORIAL_EASE, MaskedLineReveal } from './RevealMotion';

export function HeroSection({ onExploreCollection, onPrivateConsultation }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  return (
    <section ref={heroRef} className="hero" aria-label="Luxury Hero Experience">
      <motion.div
        className="hero__media"
        style={{ y: mediaY, scale: mediaScale }}
        initial={{ scale: 1.09, opacity: 0.35 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.65, ease: EDITORIAL_EASE }}
      >
        <img
          src={HERO_ESTATE.image}
          alt={HERO_ESTATE.imageAlt}
          className="hero__img"
          fetchPriority="high"
        />
      </motion.div>

      <div className="hero__scrim" aria-hidden="true" />

      <div className="container hero__content">
        <div>
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: EDITORIAL_EASE }}
          >
            <span className="eyebrow__line" />
            <span>{HERO_ESTATE.eyebrow}</span>
          </motion.div>

          <h1 className="hero__headline">
            {HERO_ESTATE.headlineLines.map((line, idx) => (
              <MaskedLineReveal key={line} delay={0.34 + idx * 0.14}>
                {idx === 1 ? <em>{line}</em> : line}
              </MaskedLineReveal>
            ))}
          </h1>

          <motion.p
            className="hero__sub"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease: EDITORIAL_EASE }}
          >
            {HERO_ESTATE.supportingText}
          </motion.p>

          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8, ease: EDITORIAL_EASE }}
          >
            <button
              type="button"
              className="btn-editorial"
              onClick={onExploreCollection}
            >
              <span>{HERO_ESTATE.primaryCta}</span>
              <ArrowDownRight size={15} strokeWidth={1.5} />
            </button>

            <button
              type="button"
              className="btn-editorial btn-editorial--ghost"
              onClick={onPrivateConsultation}
            >
              <span>{HERO_ESTATE.secondaryCta}</span>
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </button>
          </motion.div>
        </div>

        <motion.aside
          className="hero__aside"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.9, ease: EDITORIAL_EASE }}
          aria-label="Featured Mandate Telemetry"
        >
          <div>
            <div className="hero__telemetry-label">Flagship Mandate</div>
            <div className="hero__telemetry-val tabular">{HERO_ESTATE.telemetry.mandate}</div>
          </div>

          <div>
            <div className="hero__telemetry-label">Coordinates</div>
            <div
              style={{
                fontSize: '0.82rem',
                letterSpacing: '0.16em',
                color: 'var(--ink-ivory-muted)',
              }}
            >
              {HERO_ESTATE.telemetry.coordinates}
            </div>
          </div>

          <button
            type="button"
            className="hero__scroll"
            onClick={onExploreCollection}
            aria-label="Scroll to Featured Architectural Properties"
          >
            <span className="hero__scroll-bar" />
            <span>Scroll Dossier</span>
          </button>
        </motion.aside>
      </div>
    </section>
  );
}
