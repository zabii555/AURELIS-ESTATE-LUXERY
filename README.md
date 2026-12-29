# AURELIS ESTATES

Ultra-luxury international real estate and architectural advisory showcase built with React, Vite, Framer Motion, Lenis smooth scrolling, and modern CSS.

## Quick Start

```bash
npm install
npm run dev
```

## Live Site

The production site is deployed to [GitHub Pages](https://zabii555.github.io/AURELIS-ESTATE-LUXERY/).
Pushing to `main` builds and deploys the site automatically.

## Production Build

```bash
npm run build
npm run preview
```

## Architecture

- `src/styles/` — Design tokens (`tokens.css`), global editorial typography & cursor styles (`global.css`), and bespoke section stylesheets (`sections.css`)
- `src/data/estatesData.js` — Curated architectural portfolio, enclave dossiers, philosophy pillars, and advisory desks
- `src/components/` — Reusable editorial sections, Framer Motion primitives, custom cursor, page curtain transitions, and interactive lightbox gallery
- `src/pages/` — Full showcase (`HomePage`), searchable archive (`CollectionPage`), and individual residence monographs (`ResidenceDetailPage`)
