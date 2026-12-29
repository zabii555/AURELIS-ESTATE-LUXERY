/* ==========================================================================
   AURELIS ESTATES — Curated Architectural Portfolio & Advisory Data
   ========================================================================== */

export const estateImage = (filename) => `${import.meta.env.BASE_URL}images/${filename}`;

export const HERO_ESTATE = {
  eyebrow: 'PRIVATE PROPERTY COLLECTION',
  headlineLines: ['Beyond Ordinary.', 'Beyond Expectations.'],
  supportingText: 'Discover exceptional residences designed for extraordinary living.',
  primaryCta: 'EXPLORE COLLECTION',
  secondaryCta: 'PRIVATE CONSULTATION',
  image: estateImage('hero-mansion.jpg'),
  imageAlt:
    'Cantilevered charcoal limestone and bronze cliffside mansion overlooking calm Mediterranean waters at twilight',
  telemetry: {
    mandate: 'Cap Ferrat Sanctuary · $64,000,000',
    coordinates: '43°41\'N · 7°19\'E — CÔTE D\'AZUR',
    status: 'Off-Market Private Release',
  },
};

export const RESIDENCES = [
  {
    id: 'villa-cap-aurelia',
    slug: 'villa-cap-aurelia',
    title: 'Villa Cap Aurelia',
    subtitle: 'Cantilevered Limestone Headland Residence',
    location: 'Saint-Jean-Cap-Ferrat, France',
    region: 'Côte d\'Azur',
    category: 'Coastal',
    price: '$64,000,000',
    priceNumeric: 64,
    status: 'Private Mandate',
    year: '2026',
    architect: 'Atelier Vermeer & Partners',
    specs: {
      interior: '1,420 sqm',
      plot: '6,800 sqm Cliffside',
      suites: '7 Principal Suites',
      exposure: '270° Mediterranean',
    },
    materials: ['Honed Charcoal Limestone', 'Patinated Bronze Louvers', 'Travertine Infinity Basin'],
    summary:
      'Anchored directly into coastal bedrock, Villa Cap Aurelia suspends twin glass-and-limestone pavilions above the Cap Ferrat peninsula.',
    narrative:
      'Conceived as an exercise in horizon erasure, every living volume opens effortlessly onto heated stone terraces and a thirty-two-meter black basalt infinity basin. Subterranean chambers house a private wellness hammam, screening atelier, and climate-controlled collection vault.',
    heroImage: estateImage('hero-mansion.jpg'),
    gallery: [
      {
        src: estateImage('hero-mansion.jpg'),
        caption: 'West elevation cantilevered over coastal limestone headland at dusk',
      },
      {
        src: estateImage('aegean-infinity.jpg'),
        caption: 'Heated Roman travertine terrace with sunken fire hearth',
      },
      {
        src: estateImage('travertine-study.jpg'),
        caption: 'Sculptural travertine gallery stair with patinated bronze rail',
      },
    ],
    featuredOrder: 1,
    isSignature: false,
  },
  {
    id: 'kanso-pavilion',
    slug: 'kanso-pavilion-kyoto',
    title: 'Kanso Pavilion',
    subtitle: 'Charred Cedar & Basalt Moss Sanctuary',
    location: 'Arashiyama, Kyoto, Japan',
    region: 'Kyoto',
    category: 'Sanctuary',
    price: '$28,500,000',
    priceNumeric: 28.5,
    status: 'Signature Residence',
    year: '2025',
    architect: 'Kuroda Spatial Studio',
    specs: {
      interior: '780 sqm',
      plot: '4,200 sqm Forested',
      suites: '5 Private Pavilions',
      exposure: 'Private Maple Valley',
    },
    materials: ['Yakisugi Charred Cedar', 'Hand-Split Basalt', 'Shoji & Bronze Glazing'],
    summary:
      'Elevated basalt plinths hover above a quiet moss garden and spring-fed reflection pond along the misty western ridge of Kyoto.',
    narrative:
      'Inspired by centuries-old tea estate proportions yet engineered for contemporary museum living, Kanso Pavilion choreographs shifting mist, cedar fragrance, and diffused lantern warmth. Acoustic timber joinery isolates every pavilion into complete meditative silence.',
    heroImage: estateImage('kanso-pavilion.jpg'),
    gallery: [
      {
        src: estateImage('kanso-pavilion.jpg'),
        caption: 'Dawn mist rising across the yakisugi cedar wing and reflection basin',
      },
      {
        src: estateImage('reflective-pavilion.jpg'),
        caption: 'Subterranean gallery corridor in board-formed concrete and bronze',
      },
      {
        src: estateImage('interior-atelier.jpg'),
        caption: 'Private listening salon finished in walnut and warm leather',
      },
    ],
    featuredOrder: 2,
    isSignature: true,
  },
  {
    id: 'chalet-aurelia',
    slug: 'chalet-aurelia-gstaad',
    title: 'Chalet Aurelia',
    subtitle: 'Monolithic Slate & Alpine Larch Estate',
    location: 'Oberbort, Gstaad, Switzerland',
    region: 'Gstaad',
    category: 'Alpine',
    price: '$52,000,000',
    priceNumeric: 52,
    status: 'Signature Residence',
    year: '2026',
    architect: 'Zumstein Alpine Atelier',
    specs: {
      interior: '1,180 sqm',
      plot: '5,100 sqm Alpine Slope',
      suites: '6 Panoramic Suites',
      exposure: 'Bernese Oberland',
    },
    materials: ['Valser Quartzite Slate', 'Weathered Alpine Larch', 'Brushed Brass'],
    summary:
      'Rising cleanly from the Oberbort ridge, Chalet Aurelia pairs dark alpine slate cantilevers with hearth-lit double-height glass salons.',
    narrative:
      'Directly accessible via private heated tunnel from the Oberbort ridge road, the residence balances dramatic alpine transparency with enveloping timber warmth. Features include a 22-meter indoor basalt thermal spa, ski-in preparation salon, and private vintage vault.',
    heroImage: estateImage('chalet-aurelia.jpg'),
    gallery: [
      {
        src: estateImage('chalet-aurelia.jpg'),
        caption: 'Blue hour facade overlooking the Gstaad valley and Bernese peaks',
      },
      {
        src: estateImage('penthouse-atelier.jpg'),
        caption: 'Double-height principal salon and travertine hearth',
      },
      {
        src: estateImage('interior-atelier.jpg'),
        caption: 'Winter library lounge in smoked oak and natural bouclé',
      },
    ],
    featuredOrder: 3,
    isSignature: true,
  },
  {
    id: 'casa-mirador',
    slug: 'casa-mirador-mallorca',
    title: 'Casa Mirador',
    subtitle: 'Honey Limestone Loggia & Olive Courtyard',
    location: 'Deià, Mallorca, Spain',
    region: 'Mallorca',
    category: 'Coastal',
    price: '$34,800,000',
    priceNumeric: 34.8,
    status: 'Signature Residence',
    year: '2025',
    architect: 'Estudio Palma Monolith',
    specs: {
      interior: '940 sqm',
      plot: '12,400 sqm Coastal Estate',
      suites: '6 Courtyard Suites',
      exposure: 'Tramuntana Sea View',
    },
    materials: ['Marès Honey Limestone', 'Patinated Bronze Shutters', 'Limewash Plaster'],
    summary:
      'Hand-dressed local limestone arches frame tranquil Mediterranean sea views around a centuries-old solitary olive courtyard.',
    narrative:
      'Designed around Mediterranean shadow play, tall slatted bronze screens filter harsh afternoon light into crisp geometry across honed stone floors. A private limestone footpath descends through wild rosemary terraces toward a secluded sea cove.',
    heroImage: estateImage('casa-mirador.jpg'),
    gallery: [
      {
        src: estateImage('casa-mirador.jpg'),
        caption: 'Arched limestone loggia and solitary olive tree above the Balearic Sea',
      },
      {
        src: estateImage('aegean-infinity.jpg'),
        caption: 'Elevated sea-horizon travertine pool terrace at twilight',
      },
      {
        src: estateImage('travertine-study.jpg'),
        caption: 'Afternoon chiaroscuro across interior monolithic stone stairs',
      },
    ],
    featuredOrder: 4,
    isSignature: true,
  },
  {
    id: 'the-mercer-sky-atelier',
    slug: 'mercer-sky-atelier-manhattan',
    title: 'The Mercer Sky Atelier',
    subtitle: 'Double-Height Curved Bronze Penthouse',
    location: 'Tribeca, New York, USA',
    region: 'Manhattan',
    category: 'Penthouse',
    price: '$46,500,000',
    priceNumeric: 46.5,
    status: 'Private Mandate',
    year: '2026',
    architect: 'Hollis & Brandt Architects',
    specs: {
      interior: '890 sqm + 240 sqm Terrace',
      plot: 'Full Crown Triplex',
      suites: '5 Gallery Suites',
      exposure: '360° Hudson & Skyline',
    },
    materials: ['Curved Bronze Mullions', 'Roman Travertine Monolith', 'Rift-Cut Oak'],
    summary:
      'Crowns a landmark cast-iron and bronze tower with twenty-foot curved glazing, museum climate systems, and panoramic Hudson twilight views.',
    narrative:
      'Private high-speed keyed elevator access opens directly into a sculptural gallery foyer anchored by a monolithic floor-to-ceiling Roman travertine fireplace. Wrap-around loggia terraces transform Manhattan’s skyline into an intimate private horizon.',
    heroImage: estateImage('penthouse-atelier.jpg'),
    gallery: [
      {
        src: estateImage('penthouse-atelier.jpg'),
        caption: 'Double-height curved bronze salon overlooking twilight Manhattan',
      },
      {
        src: estateImage('villa-courtyard.jpg'),
        caption: 'Private dining gallery and sculptural oak architectural wall',
      },
      {
        src: estateImage('interior-atelier.jpg'),
        caption: 'Collector study with custom brass lighting and tailored seating',
      },
    ],
    featuredOrder: 5,
    isSignature: true,
  },
  {
    id: 'solis-eucalyptus-compound',
    slug: 'solis-compound-big-sur',
    title: 'Solis Coastal Compound',
    subtitle: 'Redwood & Dark Steel Ridge Sanctuary',
    location: 'Carmel Highlands, California',
    region: 'Big Sur',
    category: 'Sanctuary',
    price: '$31,200,000',
    priceNumeric: 31.2,
    status: 'Off-Market Advisory',
    year: '2025',
    architect: 'Kerrigan Pacific Workshop',
    specs: {
      interior: '820 sqm',
      plot: '18 Acres Coastal Ridge',
      suites: '5 Ridge Suites',
      exposure: 'Pacific Grove & Ocean',
    },
    materials: ['Reclaimed Old-Growth Redwood', 'Blackened Steel', 'Board-Formed Concrete'],
    summary:
      'Nestled around ancient coastal eucalyptus trees, warm vertical timber volumes open entirely onto dusk-lit dining pavilions.',
    narrative:
      'Built to recede quietly beneath its mature canopy, Solis Compound blurs indoor galleries and outdoor twilight clearings through automated blackened-steel pocket walls.',
    heroImage: estateImage('villa-pacific.jpg'),
    gallery: [
      {
        src: estateImage('villa-pacific.jpg'),
        caption: 'Redwood and blackened-steel courtyard framing ancient eucalyptus',
      },
      {
        src: estateImage('villa-courtyard.jpg'),
        caption: 'Retractable glass courtyard pavilion for indoor-outdoor entertaining',
      },
      {
        src: estateImage('reflective-pavilion.jpg'),
        caption: 'Board-formed concrete arrival ramp with subtle bronze lighting',
      },
    ],
    featuredOrder: 6,
    isSignature: false,
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    number: '01',
    title: 'Architectural Provenance',
    description:
      'Every estate in our private collection is evaluated by our architectural board for tectonic integrity, timeless materiality, and irreplaceable natural siting.',
  },
  {
    number: '02',
    title: 'Discreet Stewardship',
    description:
      'Over ninety percent of our mandates never reach public portals. Transactions occur strictly between vetted family offices, sovereign buyers, and private patrons.',
  },
  {
    number: '03',
    title: 'Bespoke Patronage',
    description:
      'From cross-border structuring and aviation arrival logistics to museum-grade art curation and post-closing estate management, one senior partner oversees every detail.',
  },
];

export const ARCHIVE_METRICS = [
  { value: '$4.2B+', label: 'Private Mandate Volume' },
  { value: '18', label: 'Sovereign Enclaves' },
  { value: '94%', label: 'Off-Market Placements' },
  { value: '1:1', label: 'Dedicated Senior Partner' },
];

export const EXCLUSIVE_LOCATIONS = [
  {
    id: 'cote-dazur',
    name: 'Cap Ferrat & Riviera',
    coordinates: '43°41\'N · 7°19\'E',
    regionFilter: 'Côte d\'Azur',
    activeMandates: '4 Private Estates',
    valuationRange: '$38M — $115M',
    seasonWindow: 'May — October',
    summary:
      'Cliff-carved limestone sanctuaries overlooking deep Mediterranean coves, private yacht moorings, and pine-shaded peninsulas.',
    image: estateImage('hero-mansion.jpg'),
  },
  {
    id: 'kyoto',
    name: 'Kyoto & Arashiyama',
    coordinates: '35°00\'N · 135°40\'E',
    regionFilter: 'Kyoto',
    activeMandates: '3 Private Compounds',
    valuationRange: '$18M — $42M',
    seasonWindow: 'March — November',
    summary:
      'Monastic stillness rendered in charred cedar, mossy spring gardens, and contemporary timber engineering nestled along protected mountain ridges.',
    image: estateImage('kanso-pavilion.jpg'),
  },
  {
    id: 'gstaad',
    name: 'Gstaad & Oberbort',
    coordinates: '46°28\'N · 7°17\'E',
    regionFilter: 'Gstaad',
    activeMandates: '5 Alpine Chalets',
    valuationRange: '$32M — $85M',
    seasonWindow: 'December — April',
    summary:
      'Ultra-discreet ski-in sanctuaries combining Swiss structural mastery, private subterranean spas, and unobstructed Bernese Alps vistas.',
    image: estateImage('chalet-aurelia.jpg'),
  },
  {
    id: 'mallorca',
    name: 'Deià & Balearic Coast',
    coordinates: '39°44\'N · 2°38\'E',
    regionFilter: 'Mallorca',
    activeMandates: '4 Coastal Fincas',
    valuationRange: '$22M — $56M',
    seasonWindow: 'April — October',
    summary:
      'Sun-drenched Marès limestone residences terraced above turquoise coves between ancient olive groves and the Serra de Tramuntana.',
    image: estateImage('casa-mirador.jpg'),
  },
  {
    id: 'manhattan',
    name: 'Manhattan Sky Residences',
    coordinates: '40°43\'N · 74°00\'W',
    regionFilter: 'Manhattan',
    activeMandates: '3 Crown Penthouses',
    valuationRange: '$35M — $92M',
    seasonWindow: 'Year-Round',
    summary:
      'Full-floor architectural triplexes and landmark sky ateliers with private keyed elevators, museum climate control, and sweeping river horizons.',
    image: estateImage('penthouse-atelier.jpg'),
  },
  {
    id: 'big-sur',
    name: 'Carmel & Big Sur',
    coordinates: '36°27\'N · 121°55\'W',
    regionFilter: 'Big Sur',
    activeMandates: '2 Ridge Sanctuaries',
    valuationRange: '$26M — $68M',
    seasonWindow: 'Year-Round',
    summary:
      'Expansive coastal bluff acreage shaped from old-growth redwood, blackened steel, and glass overlooking raw Pacific horizons.',
    image: estateImage('villa-pacific.jpg'),
  },
];

export const ARCHITECTURAL_DISCIPLINES = [
  {
    code: '01 / TECTONICS',
    title: 'Cantilever, Horizon & Daylight',
    description:
      'We champion structural boldness that never shouts. Post-tensioned stone cantilevers, cornerless motorized glazing, and recessed shadow gaps make mass feel weightless above sea, snow, or forest canopy.',
    image: estateImage('travertine-study.jpg'),
    specs: [
      { label: 'Acoustic Isolation', value: 'NC-18 Studio Grade' },
      { label: 'Glazing Profile', value: '18mm Sightline Bronze' },
    ],
  },
  {
    code: '02 / MATERIALITY',
    title: 'Honed Travertine, Slate & Bronze',
    description:
      'Every surface ages with dignity rather than obsolescence. Vein-cut Roman travertine, hand-brushed living bronze, limewash mineral plaster, and kiln-charred cedar acquire deeper patina across decades.',
    image: estateImage('reflective-pavilion.jpg'),
    specs: [
      { label: 'Stone Provenance', value: 'Tivoli & Vals Quarries' },
      { label: 'Metal Finish', value: 'Hand-Waxed Muntz Bronze' },
    ],
  },
  {
    code: '03 / ENVIRONMENT',
    title: 'Microclimate & Seamless Stillness',
    description:
      'True luxury is effortless physical calm: radiant stone floors, silent geothermal conditioning, circadian museum-spectrum lighting, and subterranean wellness sanctuaries tuned to each latitude.',
    image: estateImage('aegean-infinity.jpg'),
    specs: [
      { label: 'Lighting Calibration', value: '98 CRI Circadian' },
      { label: 'Energy Autonomy', value: 'Geothermal + Solar Array' },
    ],
  },
];

export const LIFESTYLE_GALLERY = [
  {
    id: 'gal-1',
    span: 'gallery-card--span-7',
    kicker: 'TWILIGHT HORIZON · AEGEAN & CÔTE D\'AZUR',
    caption: 'Saltwater travertine horizons suspended at sea level',
    residenceSlug: 'villa-cap-aurelia',
    image: estateImage('aegean-infinity.jpg'),
  },
  {
    id: 'gal-2',
    span: 'gallery-card--span-5',
    kicker: 'CHIAROSCURO · ROME & MALLORCA',
    caption: 'Architectural daylight sculpted across Roman travertine',
    residenceSlug: 'casa-mirador-mallorca',
    image: estateImage('travertine-study.jpg'),
  },
  {
    id: 'gal-3',
    span: 'gallery-card--span-4',
    kicker: 'MEDITATIVE STILLNESS · KYOTO',
    caption: 'Morning mist across moss gardens and charred cedar',
    residenceSlug: 'kanso-pavilion-kyoto',
    image: estateImage('kanso-pavilion.jpg'),
  },
  {
    id: 'gal-4',
    span: 'gallery-card--span-8',
    kicker: 'EVENING SALONS · TRIBECA & GSTAAD',
    caption: 'Intimate architectural interiors anchored by warm bronze light',
    residenceSlug: 'mercer-sky-atelier-manhattan',
    image: estateImage('interior-atelier.jpg'),
  },
  {
    id: 'gal-5',
    span: 'gallery-card--span-12',
    kicker: 'INDOOR-OUTDOOR PAVILIONS · PACIFIC & MEDITERRANEAN',
    caption: 'Thresholdless glass salons crafted for unhurried private gatherings',
    residenceSlug: 'solis-compound-big-sur',
    image: estateImage('villa-courtyard.jpg'),
  },
];

export const ADVISORY_DESKS = [
  {
    city: 'Geneva',
    address: 'Rue du Rhône 42 · Private Wealth Desk',
    phone: '+41 22 518 0940',
  },
  {
    city: 'London',
    address: 'Mount Street, Mayfair · European Advisory',
    phone: '+44 20 7946 0821',
  },
  {
    city: 'New York',
    address: 'Madison Avenue · Americas Mandate Office',
    phone: '+1 212 555 0194',
  },
  {
    city: 'Dubai',
    address: 'DIFC Gate Village 08 · Sovereign Acquisitions',
    phone: '+971 4 519 0420',
  },
];
