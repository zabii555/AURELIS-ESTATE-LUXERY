import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ARCHIVE_METRICS, estateImage, PHILOSOPHY_PILLARS } from '../data/estatesData';
import { RevealBlock } from './RevealMotion';

export function PhilosophySection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const subParallaxY = useTransform(scrollYProgress, [0, 1], [32, -48]);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="philosophy"
      aria-labelledby="philosophy-heading"
    >
      <div className="container">
        <div className="philosophy__top">
          <RevealBlock>
            <div className="eyebrow">
              <span className="eyebrow__line" />
              <span>03 / Our Philosophy</span>
            </div>
            <h2 id="philosophy-heading" className="philosophy__quote">
              We do not broker square footage. We steward <em>habitable works of art</em>.
            </h2>
            <p
              style={{
                marginTop: '1.85rem',
                maxWidth: '48ch',
                color: 'var(--ink-ivory-muted)',
                fontSize: 'var(--text-lead)',
              }}
            >
              Founded in Geneva by architectural historians and private-wealth advisors, Aurelis
              Estates represents fewer than twenty-five estates globally each year—ensuring
              uncompromised curation, strict confidentiality, and sovereign-grade execution.
            </p>
          </RevealBlock>

          <div className="philosophy__collage">
            <img
              src={estateImage('travertine-study.jpg')}
              alt="Sculptural honed Roman travertine staircase illuminated by late-afternoon chiaroscuro light"
              className="philosophy__img-main"
              decoding="async"
            />
            <motion.img
              src={estateImage('reflective-pavilion.jpg')}
              alt="Monolithic black basalt and board-formed concrete gallery corridor with patinated bronze rail"
              className="philosophy__img-sub"
              style={{ y: subParallaxY }}
              decoding="async"
            />
          </div>
        </div>

        <div className="philosophy__pillars">
          {PHILOSOPHY_PILLARS.map((pillar, index) => (
            <RevealBlock key={pillar.number} delay={index * 0.1} className="philosophy-pillar">
              <div className="philosophy-pillar__num tabular">{pillar.number}</div>
              <h3 className="philosophy-pillar__title">{pillar.title}</h3>
              <p className="philosophy-pillar__copy">{pillar.description}</p>
            </RevealBlock>
          ))}
        </div>

        <div className="philosophy__metrics" aria-label="Aurelis Advisory Track Record">
          {ARCHIVE_METRICS.map((item, idx) => (
            <RevealBlock key={item.label} delay={idx * 0.08}>
              <div className="metric__value tabular">{item.value}</div>
              <div className="metric__label">{item.label}</div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
