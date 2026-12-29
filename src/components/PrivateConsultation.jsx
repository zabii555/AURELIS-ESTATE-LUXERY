import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { ADVISORY_DESKS, RESIDENCES } from '../data/estatesData';
import { EDITORIAL_EASE, RevealBlock } from './RevealMotion';

const INQUIRY_PROTOCOLS = [
  'Private Acquisition',
  'Off-Market Mandate',
  'Private Viewing',
  'Architectural Advisory',
];

export function PrivateConsultation({ preselectedResidence = '' }) {
  const [protocol, setProtocol] = useState(INQUIRY_PROTOCOLS[0]);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    region: 'Côte d\'Azur & Mediterranean',
    budget: '$30M — $60M',
    residence: preselectedResidence || '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    if (preselectedResidence) {
      setForm((prev) => ({ ...prev, residence: preselectedResidence }));
      setProtocol('Private Viewing');
    }
  }, [preselectedResidence]);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name or family office representative.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid confidential email address.';
    }
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      nextErrors.phone = 'Please provide a direct telephone or Signal number.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    setTimeout(() => {
      const code = `AUR-${Math.floor(100000 + Math.random() * 900000)}`;
      setReceipt({
        reference: code,
        name: form.fullName.trim(),
        protocol,
        region: form.region,
        residence: form.residence,
      });
      setSubmitting(false);
    }, 550);
  };

  const handleReset = () => {
    setReceipt(null);
    setForm({
      fullName: '',
      email: '',
      phone: '',
      region: 'Côte d\'Azur & Mediterranean',
      budget: '$30M — $60M',
      residence: '',
      notes: '',
    });
  };

  return (
    <section
      id="consultation"
      className="consultation"
      aria-labelledby="consultation-heading"
    >
      <div className="container">
        <div className="consultation__grid">
          <RevealBlock>
            <div className="eyebrow">
              <span className="eyebrow__line" />
              <span>07 / Private Consultation</span>
            </div>
            <h2
              id="consultation-heading"
              className="section-title"
              style={{ marginTop: '1.15rem' }}
            >
              Initiate a <em>Private Mandate</em>
            </h2>
            <p
              style={{
                marginTop: '1.35rem',
                color: 'var(--ink-ivory-muted)',
                maxWidth: '42ch',
              }}
            >
              Every inquiry is received directly by a Managing Partner under strict mutual NDA.
              Bespoke architectural dossiers and helicopter or yacht transfers are arranged upon
              verification.
            </p>

            <div className="office-list" aria-label="Global Advisory Offices">
              {ADVISORY_DESKS.map((desk) => (
                <div key={desk.city} className="office-row">
                  <div className="office-row__city">{desk.city}</div>
                  <div className="office-row__detail">
                    <div>{desk.address}</div>
                    <div className="tabular" style={{ color: 'var(--accent-champagne)' }}>
                      {desk.phone}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </RevealBlock>

          <RevealBlock delay={0.12}>
            <div className="inquiry-card">
              {receipt ? (
                <motion.div
                  className="receipt-box"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                >
                  <span className="receipt-box__ref tabular">
                    Dossier Reference · {receipt.reference}
                  </span>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'clamp(1.9rem, 3vw, 2.6rem)',
                      fontWeight: 300,
                      lineHeight: 1.1,
                    }}
                  >
                    Mandate Received, <em>{receipt.name}</em>.
                  </h3>
                  <p style={{ marginTop: '1rem', color: 'var(--ink-ivory-muted)' }}>
                    Your {receipt.protocol.toLowerCase()} inquiry covering{' '}
                    <strong style={{ fontWeight: 500, color: 'var(--ink-ivory)' }}>
                      {receipt.residence || receipt.region}
                    </strong>{' '}
                    has been routed to our Geneva Senior Advisory Desk. Expect encrypted dossier
                    credentials within four business hours.
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      marginTop: '1.5rem',
                      color: 'var(--accent-champagne)',
                      fontSize: '0.82rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                    }}
                  >
                    <Check size={16} strokeWidth={1.6} />
                    <span>Confidential NDA Protocol Active</span>
                  </div>

                  <button
                    type="button"
                    className="btn-editorial btn-editorial--ghost"
                    style={{ marginTop: '2.25rem' }}
                    onClick={handleReset}
                  >
                    Submit Another Request
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div>
                    <div className="field__label">Consultation Protocol</div>
                    <div className="interest-pills" role="group" aria-label="Consultation Type">
                      {INQUIRY_PROTOCOLS.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setProtocol(item)}
                          className={`interest-pill ${
                            protocol === item ? 'interest-pill--active' : ''
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-grid form-grid--2col">
                    <div className="field">
                      <label htmlFor="consult-name" className="field__label">
                        Full Name / Principal
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        className="field__input"
                        placeholder="e.g. Julian Vance"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      />
                      {errors.fullName ? (
                        <span className="field__error">{errors.fullName}</span>
                      ) : null}
                    </div>

                    <div className="field">
                      <label htmlFor="consult-email" className="field__label">
                        Confidential Email
                      </label>
                      <input
                        id="consult-email"
                        type="email"
                        className="field__input"
                        placeholder="principal@familyoffice.ch"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                      {errors.email ? <span className="field__error">{errors.email}</span> : null}
                    </div>

                    <div className="field">
                      <label htmlFor="consult-phone" className="field__label">
                        Direct Telephone / Signal
                      </label>
                      <input
                        id="consult-phone"
                        type="tel"
                        className="field__input"
                        placeholder="+41 79 000 00 00"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                      {errors.phone ? <span className="field__error">{errors.phone}</span> : null}
                    </div>

                    <div className="field">
                      <label htmlFor="consult-budget" className="field__label">
                        Acquisition Allocation
                      </label>
                      <select
                        id="consult-budget"
                        className="field__select"
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      >
                        <option value="$15M — $30M">$15M — $30M</option>
                        <option value="$30M — $60M">$30M — $60M</option>
                        <option value="$60M — $120M">$60M — $120M</option>
                        <option value="$120M+ Sovereign">$120M+ Sovereign Trophy</option>
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="consult-region" className="field__label">
                        Preferred Enclave
                      </label>
                      <select
                        id="consult-region"
                        className="field__select"
                        value={form.region}
                        onChange={(e) => setForm({ ...form, region: e.target.value })}
                      >
                        <option value="Côte d'Azur & Mediterranean">
                          Côte d&apos;Azur &amp; Mediterranean
                        </option>
                        <option value="Swiss Alps (Gstaad / St. Moritz)">
                          Swiss Alps (Gstaad / St. Moritz)
                        </option>
                        <option value="Kyoto & Asia-Pacific">Kyoto &amp; Asia-Pacific</option>
                        <option value="New York & California Coast">
                          New York &amp; California Coast
                        </option>
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="consult-residence" className="field__label">
                        Specific Residence (Optional)
                      </label>
                      <select
                        id="consult-residence"
                        className="field__select"
                        value={form.residence}
                        onChange={(e) => setForm({ ...form, residence: e.target.value })}
                      >
                        <option value="">General Portfolio Briefing</option>
                        {RESIDENCES.map((res) => (
                          <option key={res.id} value={res.title}>
                            {res.title} ({res.location})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="field field--full">
                      <label htmlFor="consult-notes" className="field__label">
                        Architectural &amp; Privacy Brief
                      </label>
                      <textarea
                        id="consult-notes"
                        rows={3}
                        className="field__textarea"
                        placeholder="Specify arrival timeline, aviation requirements, or architectural preferences..."
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1.25rem',
                      marginTop: '2.25rem',
                    }}
                  >
                    <span style={{ fontSize: '0.76rem', color: 'var(--ink-ivory-subtle)' }}>
                      Protected by Swiss &amp; EU Strict Confidentiality Standards.
                    </span>

                    <button
                      type="submit"
                      className="btn-editorial"
                      disabled={submitting}
                    >
                      <span>{submitting ? 'Registering Mandate...' : 'Request Private Briefing'}</span>
                      <ArrowUpRight size={15} strokeWidth={1.5} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
