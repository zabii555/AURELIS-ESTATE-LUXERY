import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { RESIDENCES } from '../data/estatesData';
import { EDITORIAL_EASE, PhotoReveal, RevealBlock } from './RevealMotion';

const CATEGORIES = ['All', 'Coastal', 'Alpine', 'Sanctuary', 'Penthouse'];

function PropertyPlate({ property, variant = 'standard', portrait = false }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      className="property-plate"
    >
      <Link
        to={`/residence/${property.slug}`}
        className={`property-plate__frame ${portrait ? 'property-plate__frame--portrait' : ''} ${
          variant === 'lead' ? 'property-plate__frame--cinema' : ''
        }`}
        data-cursor="VIEW"
      >
        <PhotoReveal>
          <img
            src={property.heroImage}
            alt={`${property.title} — ${property.location}`}
            className="property-plate__img"
            decoding="async"
          />
        </PhotoReveal>
        <span className="property-plate__tag">{property.category}</span>
      </Link>

      <div className="property-plate__body">
        <div className="property-plate__meta">
          <span className="property-plate__location">{property.location}</span>
          <span className="property-plate__price tabular">{property.price}</span>
        </div>

        <h3 className="property-plate__title">
          <Link to={`/residence/${property.slug}`}>{property.title}</Link>
        </h3>

        <p className="property-plate__summary">{property.summary}</p>

        <div className="property-plate__specs tabular">
          <span>{property.specs.interior}</span>
          <span>{property.specs.plot}</span>
          <span>{property.specs.suites}</span>
        </div>

        <Link
          to={`/residence/${property.slug}`}
          className="link-hairline"
        >
          <span>View Residence</span>
          <ArrowUpRight size={14} strokeWidth={1.5} />
        </Link>
      </div>
    </motion.article>
  );
}

export function FeaturedProperties() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return RESIDENCES;
    return RESIDENCES.filter((r) => r.category === activeCategory);
  }, [activeCategory]);

  const leadProperty = filtered[0];
  const secondaryPair = filtered.slice(1, 3);
  const tertiaryPair = filtered.slice(3, 5);
  const extraProperties = filtered.slice(5);

  return (
    <section id="featured-properties" className="featured" aria-labelledby="featured-heading">
      <div className="container">
        <div className="section-head section-head--split">
          <RevealBlock>
            <div className="eyebrow">
              <span className="eyebrow__line" />
              <span>01 / Curated Portfolio</span>
            </div>
            <h2 id="featured-heading" className="section-title" style={{ marginTop: '1.15rem' }}>
              Architectural <em>Landmarks</em>
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.12}>
            <p className="section-lead">
              A select portfolio of architect-authored estates chosen for spatial clarity, rare
              topography, and enduring material craft.
            </p>
            <div style={{ marginTop: '1.25rem' }}>
              <Link to="/collection" className="link-hairline">
                <span>View Complete Archive</span>
                <ArrowUpRight size={14} strokeWidth={1.5} />
              </Link>
            </div>
          </RevealBlock>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Property Typology Filter">
          {CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`filter-tab ${isActive ? 'filter-tab--active' : ''}`}
              >
                <span>{category}</span>
                {isActive ? (
                  <motion.span
                    layoutId="featured-filter-underline"
                    className="filter-tab__underline"
                    transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="editorial-spread"
          >
            {leadProperty ? (
              <div className="property-lead">
                <Link
                  to={`/residence/${leadProperty.slug}`}
                  className="property-plate__frame property-plate__frame--cinema"
                  data-cursor="VIEW"
                >
                  <img
                    src={leadProperty.heroImage}
                    alt={`${leadProperty.title} — ${leadProperty.location}`}
                    className="property-plate__img"
                  />
                  <span className="property-plate__tag">Flagship Mandate · {leadProperty.category}</span>
                </Link>

                <div className="property-plate__body" style={{ paddingTop: 0 }}>
                  <div className="property-plate__meta">
                    <span className="property-plate__location">{leadProperty.location}</span>
                    <span className="property-plate__price tabular">{leadProperty.price}</span>
                  </div>
                  <h3 className="property-plate__title" style={{ fontSize: 'clamp(2rem, 3.2vw, 3.1rem)' }}>
                    <Link to={`/residence/${leadProperty.slug}`}>{leadProperty.title}</Link>
                  </h3>
                  <p
                    style={{
                      marginTop: '0.5rem',
                      fontSize: '0.82rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'var(--ink-ivory-subtle)',
                    }}
                  >
                    {leadProperty.architect}
                  </p>
                  <p className="property-plate__summary">{leadProperty.narrative}</p>
                  <div className="property-plate__specs tabular">
                    <span>{leadProperty.specs.interior}</span>
                    <span>{leadProperty.specs.plot}</span>
                    <span>{leadProperty.specs.exposure}</span>
                  </div>
                  <Link
                    to={`/residence/${leadProperty.slug}`}
                    className="btn-editorial"
                  >
                    <span>View Residence</span>
                    <ArrowUpRight size={15} strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            ) : null}

            {secondaryPair.length > 0 ? (
              <div className="property-duo">
                {secondaryPair.map((prop, idx) => (
                  <div key={prop.id} className={idx === 1 ? 'property-duo__offset' : ''}>
                    <PropertyPlate property={prop} portrait={idx === 0} />
                  </div>
                ))}
              </div>
            ) : null}

            {tertiaryPair.length > 0 ? (
              <div className="property-duo property-duo--reverse">
                {tertiaryPair.map((prop, idx) => (
                  <div key={prop.id} className={idx === 0 ? 'property-duo__offset' : ''}>
                    <PropertyPlate property={prop} portrait={idx === 0} />
                  </div>
                ))}
              </div>
            ) : null}

            {extraProperties.length > 0 ? (
              <div className="property-duo">
                {extraProperties.map((prop) => (
                  <PropertyPlate key={prop.id} property={prop} />
                ))}
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
