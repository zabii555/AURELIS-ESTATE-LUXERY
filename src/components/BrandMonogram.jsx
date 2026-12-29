import React from 'react';

export function BrandMonogram({ compact = false, tone = 'light' }) {
  const strokeColor = tone === 'dark' ? '#121316' : '#F5F2EB';
  const accentColor = tone === 'dark' ? '#7A6045' : '#D4BF9E';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: compact ? '0.65rem' : '0.9rem',
      }}
    >
      <svg
        width={compact ? 26 : 32}
        height={compact ? 26 : 32}
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          stroke={accentColor}
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path d="M20 8L31.5 31H27.4L20 15.8L12.6 31H8.5L20 8Z" fill={strokeColor} />
        <path d="M14.5 25.5H25.5" stroke={accentColor} strokeWidth="1.25" />
      </svg>

      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
        <span
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: compact ? '1.1rem' : '1.28rem',
            fontWeight: 400,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: strokeColor,
          }}
        >
          Aurelis
        </span>
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.56rem',
            fontWeight: 500,
            letterSpacing: '0.42em',
            textTransform: 'uppercase',
            color: accentColor,
            marginTop: '0.18rem',
          }}
        >
          Estates
        </span>
      </span>
    </span>
  );
}
