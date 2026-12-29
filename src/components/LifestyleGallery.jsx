import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { LIFESTYLE_GALLERY } from '../data/estatesData';
import { PhotoReveal, RevealBlock } from './RevealMotion';
import { PropertyLightbox } from './PropertyLightbox';

export function LifestyleGallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const navigate = useNavigate();

  return (
    <section id="gallery" className="gallery-section" aria-labelledby="gallery-heading">
      <div className="container">
        <div className="section-head section-head--split">
          <RevealBlock>
            <div className="eyebrow">
              <span className="eyebrow__line" />
              <span>06 / Luxury Lifestyle Gallery</span>
            </div>
            <h2 id="gallery-heading" className="section-title" style={{ marginTop: '1.15rem' }}>
              Private Living, <em>Unhurried</em>
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.1}>
            <p className="section-lead">
              Select any photographic plate to inspect spatial details at full resolution or enter
              its accompanying residence monograph.
            </p>
          </RevealBlock>
        </div>

        <div className="gallery-mosaic">
          {LIFESTYLE_GALLERY.map((plate, index) => (
            <button
              key={plate.id}
              type="button"
              className={`gallery-card ${plate.span}`}
              onClick={() => setLightboxIndex(index)}
              data-cursor="EXPAND"
              aria-label={`Inspect gallery plate: ${plate.caption}`}
            >
              <PhotoReveal className="gallery-card__media">
                <img
                  src={plate.image}
                  alt={plate.caption}
                  className="gallery-card__img"
                  decoding="async"
                />
                <div className="gallery-card__overlay">
                  <div className="gallery-card__kicker">{plate.kicker}</div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'space-between',
                      gap: '1rem',
                    }}
                  >
                    <div className="gallery-card__caption">{plate.caption}</div>
                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.3}
                      style={{ color: 'var(--accent-champagne)', flexShrink: 0 }}
                    />
                  </div>
                </div>
              </PhotoReveal>
            </button>
          ))}
        </div>
      </div>

      <PropertyLightbox
        items={LIFESTYLE_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(nextIdx) => setLightboxIndex(nextIdx)}
        onSelectResidence={(slug) => navigate(`/residence/${slug}`)}
      />
    </section>
  );
}
