import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Expand } from 'lucide-react';
import { RESIDENCES } from '../data/estatesData';
import { PageTransition } from '../components/PageTransition';
import { PropertyLightbox } from '../components/PropertyLightbox';
import { EDITORIAL_EASE, RevealBlock } from '../components/RevealMotion';

export function ResidenceDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const residence = useMemo(
    () => RESIDENCES.find((item) => item.slug === slug) || RESIDENCES[0],
    [slug]
  );

  const companions = useMemo(
    () => RESIDENCES.filter((item) => item.id !== residence.id).slice(0, 2),
    [residence.id]
  );

  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setSelectedPhotoIdx(0);
    setLightboxIndex(null);
  }, [slug]);

  const activePhoto = residence.gallery[selectedPhotoIdx] || residence.gallery[0];

  const handleRequestDossier = () => {
    navigate('/', {
      state: { preselectedResidence: residence.title },
    });
  };

  return (
    <PageTransition>
      <main>
        <section className="monograph-hero">
          <img
            src={residence.heroImage}
            alt={residence.title}
            className="monograph-hero__img"
          />
          <div className="monograph-hero__scrim" aria-hidden="true" />

          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <Link
              to="/collection"
              className="link-hairline"
              style={{ marginBottom: '2rem', color: 'var(--accent-champagne-bright)' }}
            >
              <ArrowLeft size={14} strokeWidth={1.5} />
              <span>Return to Collection</span>
            </Link>

            <div className="eyebrow">
              <span className="eyebrow__line" />
              <span>{residence.status} · {residence.location}</span>
            </div>

            <h1
              className="display-serif"
              style={{
                fontSize: 'var(--text-hero)',
                marginTop: '1rem',
                maxWidth: '15ch',
              }}
            >
              {residence.title}
            </h1>

            <div
              style={{
                marginTop: '1.5rem',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1.5rem',
              }}
            >
              <p style={{ fontSize: 'var(--text-lead)', color: 'var(--ink-ivory-muted)' }}>
                {residence.subtitle} — Designed by {residence.architect}
              </p>

              <div
                className="tabular"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.85rem, 3vw, 2.75rem)',
                  color: 'var(--accent-champagne-bright)',
                }}
              >
                {residence.price}
              </div>
            </div>
          </div>
        </section>

        <section className="monograph-body">
          <div className="container">
            <div className="monograph-grid">
              <div>
                <RevealBlock>
                  <div className="eyebrow">
                    <span className="eyebrow__line" />
                    <span>Architectural Monograph</span>
                  </div>
                  <h2
                    className="display-serif"
                    style={{
                      fontSize: 'clamp(2rem, 3.2vw, 3rem)',
                      marginTop: '1rem',
                    }}
                  >
                    Spatial Provenance &amp; Design
                  </h2>
                  <p
                    style={{
                      marginTop: '1.35rem',
                      color: 'var(--ink-ivory-muted)',
                      fontSize: 'var(--text-lead)',
                    }}
                  >
                    {residence.narrative}
                  </p>
                </RevealBlock>

                <div style={{ marginTop: '2.5rem' }}>
                  <div className="hero__telemetry-label">Primary Material Palette</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '0.75rem' }}>
                    {residence.materials.map((mat) => (
                      <span
                        key={mat}
                        style={{
                          padding: '0.45rem 0.95rem',
                          border: '1px solid var(--hairline-dark-strong)',
                          fontSize: '0.72rem',
                          letterSpacing: '0.16em',
                          textTransform: 'uppercase',
                          color: 'var(--ink-ivory)',
                        }}
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="spec-ledger" aria-label="Property Specifications">
                  <div className="spec-ledger__row">
                    <span className="spec-ledger__key">Principal Architect</span>
                    <span className="spec-ledger__val">{residence.architect}</span>
                  </div>
                  <div className="spec-ledger__row">
                    <span className="spec-ledger__key">Completion</span>
                    <span className="spec-ledger__val tabular">{residence.year}</span>
                  </div>
                  <div className="spec-ledger__row">
                    <span className="spec-ledger__key">Interior Area</span>
                    <span className="spec-ledger__val tabular">{residence.specs.interior}</span>
                  </div>
                  <div className="spec-ledger__row">
                    <span className="spec-ledger__key">Land &amp; Grounds</span>
                    <span className="spec-ledger__val tabular">{residence.specs.plot}</span>
                  </div>
                  <div className="spec-ledger__row">
                    <span className="spec-ledger__key">Accommodation</span>
                    <span className="spec-ledger__val">{residence.specs.suites}</span>
                  </div>
                  <div className="spec-ledger__row">
                    <span className="spec-ledger__key">Orientation</span>
                    <span className="spec-ledger__val">{residence.specs.exposure}</span>
                  </div>
                </div>

                <div style={{ marginTop: '2.25rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                  <button
                    type="button"
                    className="btn-editorial"
                    onClick={handleRequestDossier}
                  >
                    <span>Request Private Dossier</span>
                    <ArrowUpRight size={15} strokeWidth={1.5} />
                  </button>

                  <button
                    type="button"
                    className="btn-editorial btn-editorial--ghost"
                    onClick={() => setLightboxIndex(selectedPhotoIdx)}
                  >
                    <span>Fullscreen Plates</span>
                    <Expand size={15} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Multi-Plate Property Gallery */}
            <div style={{ marginTop: 'clamp(4rem, 7vw, 6rem)' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  marginBottom: '1.5rem',
                  flexWrap: 'wrap',
                  gap: '1rem',
                }}
              >
                <div>
                  <div className="eyebrow">
                    <span>Interactive Property Gallery</span>
                  </div>
                  <p style={{ marginTop: '0.45rem', color: 'var(--ink-ivory-muted)' }}>
                    {activePhoto.caption}
                  </p>
                </div>
                <span
                  className="tabular"
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.2em',
                    color: 'var(--accent-champagne)',
                  }}
                >
                  PLATE 0{selectedPhotoIdx + 1} / 0{residence.gallery.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(selectedPhotoIdx)}
                style={{
                  width: '100%',
                  display: 'block',
                  overflow: 'hidden',
                  aspectRatio: '16 / 9',
                  border: '1px solid var(--hairline-dark)',
                  backgroundColor: 'var(--bg-obsidian)',
                }}
                data-cursor="EXPAND"
                aria-label="Open residence image in fullscreen lightbox"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.src}
                    src={activePhoto.src}
                    alt={activePhoto.caption}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    initial={{ opacity: 0.25, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2 }}
                    transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                  />
                </AnimatePresence>
              </button>

              <div className="monograph-gallery">
                {residence.gallery.map((photo, index) => (
                  <button
                    key={photo.caption}
                    type="button"
                    className="monograph-thumb"
                    onClick={() => setSelectedPhotoIdx(index)}
                    style={{
                      borderColor:
                        index === selectedPhotoIdx
                          ? 'var(--accent-champagne)'
                          : 'var(--hairline-dark)',
                    }}
                    aria-label={`Select photo ${index + 1}: ${photo.caption}`}
                  >
                    <img src={photo.src} alt={photo.caption} />
                  </button>
                ))}
              </div>
            </div>

            {/* Companion Estates */}
            <div
              style={{
                marginTop: 'clamp(4.5rem, 8vw, 7rem)',
                paddingTop: '3.5rem',
                borderTop: '1px solid var(--hairline-dark)',
              }}
            >
              <div className="eyebrow">
                <span className="eyebrow__line" />
                <span>Companion Mandates</span>
              </div>
              <h2
                className="display-serif"
                style={{ fontSize: 'clamp(2rem, 3vw, 2.8rem)', marginTop: '0.85rem', marginBottom: '2.5rem' }}
              >
                Further Private <em>Residences</em>
              </h2>

              <div className="property-duo">
                {companions.map((item) => (
                  <article key={item.id} className="property-plate">
                    <Link
                      to={`/residence/${item.slug}`}
                      className="property-plate__frame"
                      data-cursor="VIEW"
                    >
                      <img src={item.heroImage} alt={item.title} className="property-plate__img" />
                      <span className="property-plate__tag">{item.category}</span>
                    </Link>
                    <div className="property-plate__body">
                      <div className="property-plate__meta">
                        <span className="property-plate__location">{item.location}</span>
                        <span className="property-plate__price tabular">{item.price}</span>
                      </div>
                      <h3 className="property-plate__title">
                        <Link to={`/residence/${item.slug}`}>{item.title}</Link>
                      </h3>
                      <div style={{ marginTop: '1rem' }}>
                        <Link to={`/residence/${item.slug}`} className="link-hairline">
                          <span>View Residence</span>
                          <ArrowUpRight size={14} strokeWidth={1.5} />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <PropertyLightbox
          items={residence.gallery}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={(nextIdx) => setLightboxIndex(nextIdx)}
        />
      </main>
    </PageTransition>
  );
}
