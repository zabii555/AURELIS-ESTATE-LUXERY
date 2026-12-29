import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { EDITORIAL_EASE } from './RevealMotion';

export function PropertyLightbox({ items, activeIndex, onClose, onChangeIndex, onSelectResidence }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && items[activeIndex];

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          role="dialog"
          aria-modal="true"
          aria-label="Architectural Gallery Viewer"
        >
          <div className="lightbox__header">
            <div>
              <div className="eyebrow">
                <span>Plate 0{activeIndex + 1} / 0{items.length}</span>
              </div>
              {items[activeIndex].kicker ? (
                <div
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.18em',
                    color: 'var(--ink-ivory-subtle)',
                    marginTop: '0.25rem',
                  }}
                >
                  {items[activeIndex].kicker}
                </div>
              ) : null}
            </div>

            <button type="button" className="lightbox__btn" onClick={onClose}>
              <span>Close</span>
              <X size={15} strokeWidth={1.5} />
            </button>
          </div>

          <div className="lightbox__stage">
            <motion.img
              key={items[activeIndex].src || items[activeIndex].image}
              src={items[activeIndex].src || items[activeIndex].image}
              alt={items[activeIndex].caption}
              className="lightbox__img"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            />
          </div>

          <div className="lightbox__footer" style={{ flexWrap: 'wrap' }}>
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.4rem',
                  color: 'var(--ink-ivory)',
                }}
              >
                {items[activeIndex].caption}
              </p>
              {items[activeIndex].residenceSlug && onSelectResidence ? (
                <button
                  type="button"
                  className="link-hairline"
                  style={{ marginTop: '0.5rem', color: 'var(--accent-champagne)' }}
                  onClick={() => {
                    onClose();
                    onSelectResidence(items[activeIndex].residenceSlug);
                  }}
                >
                  View Residence Monograph
                </button>
              ) : null}
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                type="button"
                className="lightbox__btn"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous plate"
              >
                <ArrowLeft size={15} strokeWidth={1.5} />
                <span>Prev</span>
              </button>
              <button
                type="button"
                className="lightbox__btn"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Next plate"
              >
                <span>Next</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
