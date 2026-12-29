import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Search } from 'lucide-react';
import { RESIDENCES } from '../data/estatesData';
import { PageTransition } from '../components/PageTransition';
import { EDITORIAL_EASE, RevealBlock } from '../components/RevealMotion';

const REGIONS = ['All', 'Côte d\'Azur', 'Kyoto', 'Gstaad', 'Mallorca', 'Manhattan', 'Big Sur'];
const CATEGORIES = ['All', 'Coastal', 'Alpine', 'Sanctuary', 'Penthouse'];

export function CollectionPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialRegion = searchParams.get('region') || 'All';

  const [region, setRegion] = useState(
    REGIONS.includes(initialRegion) ? initialRegion : 'All'
  );
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [query, setQuery] = useState('');

  const handleRegionChange = (nextRegion) => {
    setRegion(nextRegion);
    if (nextRegion === 'All') {
      searchParams.delete('region');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ region: nextRegion }, { replace: true });
    }
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = RESIDENCES.filter((item) => {
      const matchRegion = region === 'All' || item.region === region;
      const matchCategory = category === 'All' || item.category === category;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.architect.toLowerCase().includes(q);
      return matchRegion && matchCategory && matchQuery;
    });

    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceNumeric - a.priceNumeric);
    }
    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceNumeric - b.priceNumeric);
    }
    return [...list].sort((a, b) => a.featuredOrder - b.featuredOrder);
  }, [region, category, sortBy, query]);

  const resetFilters = () => {
    handleRegionChange('All');
    setCategory('All');
    setSortBy('featured');
    setQuery('');
  };

  return (
    <PageTransition>
      <main>
        <section className="subpage-hero">
          <div className="container">
            <RevealBlock>
              <div className="eyebrow">
                <span className="eyebrow__line" />
                <span>Private Property Archive</span>
              </div>
              <h1
                className="display-serif"
                style={{
                  fontSize: 'var(--text-hero)',
                  marginTop: '1.1rem',
                  maxWidth: '16ch',
                }}
              >
                The Aurelis <em>Collection</em>
              </h1>
              <p
                style={{
                  marginTop: '1.25rem',
                  color: 'var(--ink-ivory-muted)',
                  maxWidth: '52ch',
                  fontSize: 'var(--text-lead)',
                }}
              >
                Browse active architectural mandates by enclave, spatial typology, or valuation.
              </p>
            </RevealBlock>

            <div
              style={{
                marginTop: '2.75rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1.5rem',
                paddingTop: '1.75rem',
                borderTop: '1px solid var(--hairline-dark)',
              }}
            >
              <div className="field">
                <label htmlFor="archive-search" className="field__label">
                  Search Residence or Architect
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', borderBottom: '1px solid var(--hairline-dark-strong)' }}>
                  <Search size={15} strokeWidth={1.4} style={{ color: 'var(--accent-champagne)' }} />
                  <input
                    id="archive-search"
                    type="text"
                    className="field__input"
                    style={{ borderBottom: 'none' }}
                    placeholder="Kyoto, Gstaad, Vermeer..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="archive-region" className="field__label">
                  Enclave
                </label>
                <select
                  id="archive-region"
                  className="field__select"
                  value={region}
                  onChange={(e) => handleRegionChange(e.target.value)}
                >
                  {REGIONS.map((reg) => (
                    <option key={reg} value={reg}>
                      {reg === 'All' ? 'All Global Enclaves' : reg}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="archive-category" className="field__label">
                  Architectural Typology
                </label>
                <select
                  id="archive-category"
                  className="field__select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === 'All' ? 'All Typologies' : cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="archive-sort" className="field__label">
                  Mandate Order
                </label>
                <select
                  id="archive-sort"
                  className="field__select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Curatorial Order</option>
                  <option value="price-desc">Valuation: Highest First</option>
                  <option value="price-asc">Valuation: Lowest First</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        <section className="featured" style={{ borderTop: 'none' }}>
          <div className="container">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2.5rem',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <span
                className="tabular"
                style={{
                  fontSize: '0.76rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-ivory-subtle)',
                }}
              >
                Showing {results.length} of {RESIDENCES.length} Private Mandates
              </span>

              {(region !== 'All' || category !== 'All' || query) ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="link-hairline"
                  style={{ color: 'var(--accent-champagne)' }}
                >
                  Reset All Filters
                </button>
              ) : null}
            </div>

            {results.length === 0 ? (
              <div
                style={{
                  padding: '4rem 2rem',
                  border: '1px solid var(--hairline-dark)',
                  textAlign: 'center',
                }}
              >
                <h2 className="display-serif" style={{ fontSize: '2.1rem' }}>
                  No matching public mandates.
                </h2>
                <p style={{ marginTop: '0.75rem', color: 'var(--ink-ivory-muted)' }}>
                  Additional off-market assets may exist under confidential family-office brief.
                </p>
                <button
                  type="button"
                  className="btn-editorial"
                  style={{ marginTop: '1.75rem' }}
                  onClick={resetFilters}
                >
                  Restore Full Portfolio
                </button>
              </div>
            ) : (
              <div className="property-duo">
                {results.map((property) => (
                  <motion.article
                    key={property.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                    className="property-plate"
                  >
                    <Link
                      to={`/residence/${property.slug}`}
                      className="property-plate__frame"
                      data-cursor="VIEW"
                    >
                      <img
                        src={property.heroImage}
                        alt={property.title}
                        className="property-plate__img"
                      />
                      <span className="property-plate__tag">
                        {property.status} · {property.category}
                      </span>
                    </Link>

                    <div className="property-plate__body">
                      <div className="property-plate__meta">
                        <span className="property-plate__location">{property.location}</span>
                        <span className="property-plate__price tabular">{property.price}</span>
                      </div>

                      <h2 className="property-plate__title">
                        <Link to={`/residence/${property.slug}`}>{property.title}</Link>
                      </h2>
                      <p className="property-plate__summary">{property.summary}</p>
                      <div className="property-plate__specs tabular">
                        <span>{property.specs.interior}</span>
                        <span>{property.specs.plot}</span>
                        <span>{property.architect}</span>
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
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
