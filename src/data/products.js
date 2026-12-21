const DEFAULT_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const CATEGORY_SPECS = {
  rashguard: [
    { label: 'Fabric', value: '240 GSM Poly-Spandex Compression' },
    { label: 'Fit', value: 'Athletic Second-Skin' },
    { label: 'Hem', value: 'Silicone-Locked Anti-Ride Waistband' },
    { label: 'Graphics', value: 'Full Sublimation (Zero Crack / Peel)' },
    { label: 'Care', value: 'Cold Wash Inside-Out, Hang Dry' },
  ],
  shorts: [
    { label: 'Fabric', value: '4-Way Stretch Ripstop + Lycra Gusset' },
    { label: 'Closure', value: 'Velcro-Free Internal Drawcord' },
    { label: 'Pockets', value: 'None (Tournament Compliant)' },
    { label: 'Construction', value: 'Reinforced Flatlock Seams' },
    { label: 'Care', value: 'Cold Wash, Hang Dry' },
  ],
  spats: [
    { label: 'Fabric', value: '240 GSM Poly-Spandex Compression' },
    { label: 'Fit', value: 'Full-Length Matte Compression' },
    { label: 'Waistband', value: 'High-Retention Elasticated Band' },
    { label: 'Protection', value: 'Mat-Burn & Friction Shield' },
    { label: 'Care', value: 'Cold Wash Inside-Out, Hang Dry' },
  ],
  kit: [
    { label: 'Set Includes', value: 'Short-Sleeve Rashguard + No-Gi Shorts' },
    { label: 'Top Fabric', value: '240 GSM Poly-Spandex Compression' },
    { label: 'Shorts Fabric', value: '4-Way Stretch Ripstop + Velcro-Free Waistband' },
    { label: 'Graphics', value: 'Full Sublimation (Zero Crack / Peel)' },
    { label: 'Care', value: 'Cold Wash Inside-Out, Hang Dry' },
  ],
};

const COLLECTION_LABELS = {
  core: '00 · Core Collection',
  kits: 'Limited Edition · No-Gi Kits',
  ranked: '02 · IBJJF Ranked Series',
};

const RAW_PRODUCTS = [
  {
    id: 'apex-ls',
    collection: 'core',
    category: 'rashguard',
    tags: ['new'],
    name: 'Apex Long Sleeve Rashguard',
    price: '$68',
    image: '/images/wulf_black_rashguard_product.jpg',
    alt: 'Apex Long Sleeve Rashguard',
    description:
      'Matte-black competition rashguard engineered from 240 GSM compression knit with reinforced flatlock seams and a silicone-locked hem that stays anchored through heavy scrambles.',
  },
  {
    id: 'chevron-pink',
    collection: 'core',
    category: 'rashguard',
    tags: ['new'],
    name: 'Chevron Pink Rashguard',
    price: '$64',
    image: '/images/wulf_black_pink_chevron_rashguard.jpg',
    alt: 'Chevron Pink Rashguard',
    description:
      'High-contrast pink chevron paneling over our signature 240 GSM compression base. Built for daily No-Gi rounds with breathable moisture-wicking stretch.',
  },
  {
    id: 'chevron-gold',
    collection: 'core',
    category: 'rashguard',
    tags: ['sale'],
    name: 'Chevron Gold Rashguard',
    price: '$64',
    image: '/images/wulf_blue_yellow_chevron_rashguard.jpg',
    alt: 'Chevron Gold Rashguard',
    description:
      'Deep navy compression chassis paired with gold chevron accents. Sublimated graphics stay sharp session after session without cracking or fading.',
  },
  {
    id: 'vale-tudo-shorts',
    collection: 'core',
    category: 'shorts',
    tags: ['sale'],
    name: 'Vale Tudo No-Gi Shorts',
    price: '$66',
    image: '/images/wulf_black_nogi_shorts_product.jpg',
    alt: 'Vale Tudo No-Gi Shorts',
    description:
      'Minimalist mid-thigh No-Gi grappling shorts with zero pockets or exposed hardware. 4-way stretch panels move effortlessly through guard retention and takedowns.',
  },
  {
    id: 'pack-spats',
    collection: 'core',
    category: 'spats',
    tags: ['new'],
    name: 'Pack Grappling Spats',
    price: '$74',
    image: '/images/wulf_black_white_accent_spats.jpg',
    alt: 'Pack Grappling Spats',
    description:
      'Full-length compression spats with stark monochrome side striping. Designed to guard against mat burn while keeping muscles warm between rounds.',
  },
  {
    id: 'ranked-white',
    collection: 'ranked',
    category: 'rashguard',
    tags: ['sale'],
    name: 'Competitor White Belt Rashguard',
    price: '$64',
    image: '/images/wulf_black_white_belt_rashguard.jpg',
    alt: 'Competitor White Belt Rashguard',
    description:
      'IBJJF No-Gi compliant white belt ranked rashguard. Clean matte black body with regulation white sleeve accents on our 240 GSM competition cut.',
  },
  {
    id: 'ranked-blue',
    collection: 'ranked',
    category: 'rashguard',
    tags: ['sale'],
    name: 'Competitor Blue Belt Rashguard',
    price: '$64',
    image: '/images/wulf_black_blue_belt_rashguard.jpg',
    alt: 'Competitor Blue Belt Rashguard',
    description:
      'IBJJF No-Gi compliant blue belt ranked rashguard. Built for tournament weigh-ins and high-output sparring with locked-in compression fit.',
  },
  {
    id: 'ranked-purple',
    collection: 'ranked',
    category: 'rashguard',
    name: 'Competitor Purple Belt Rashguard',
    price: '$64',
    image: '/images/wulf_black_purple_belt_rashguard.jpg',
    alt: 'Competitor Purple Belt Rashguard',
    description:
      'IBJJF No-Gi compliant purple belt ranked rashguard. Features sublimated purple rank paneling, flatlock stitching, and anti-ride silicone waistband.',
  },
  {
    id: 'ranked-brown',
    collection: 'ranked',
    category: 'rashguard',
    name: 'Competitor Brown Belt Rashguard',
    price: '$64',
    image: '/images/wulf_black_brown_belt_rashguard.jpg',
    alt: 'Competitor Brown Belt Rashguard',
    description:
      'IBJJF No-Gi compliant brown belt ranked rashguard. Engineered for relentless pressure passing and long tournament brackets.',
  },
  {
    id: 'ranked-black',
    collection: 'ranked',
    category: 'rashguard',
    tags: ['new'],
    name: 'Competitor Black Belt Rashguard',
    price: '$64',
    image: '/images/wulf_black_red_belt_rashguard.jpg',
    alt: 'Competitor Black Belt Rashguard',
    description:
      'IBJJF No-Gi compliant black belt ranked rashguard with crimson rank bar detail. Our flagship 240 GSM competition compression silhouette.',
  },
  {
    id: 'blue-wave-kit',
    collection: 'kits',
    category: 'kit',
    tags: ['new'],
    name: 'Blue Ocean Wave No-Gi Kit',
    price: '$118',
    image: '/images/wulf_blue_wave_d39_nogi_kit.jpg',
    alt: 'WULF Blue Ocean Wave No-Gi Kit featuring white-sleeved rashguard and matching wave-patterned grappling shorts',
    description:
      'Two-piece competition No-Gi set pairing a white-sleeve 240 GSM compression rashguard and matching 4-way stretch grappling shorts in our Blue Ocean Wave sublimated artwork.',
  },
  {
    id: 'crane-peony-kit',
    collection: 'kits',
    category: 'kit',
    tags: ['new'],
    name: 'Crane & Peony No-Gi Kit',
    price: '$118',
    image: '/images/wulf_tengu_crane_nogi_kit.jpg',
    alt: 'WULF Crane & Peony No-Gi Kit featuring matte-black sleeved rashguard and matching crane and peony grappling shorts',
    description:
      'Two-piece competition No-Gi set pairing a matte-black sleeve 240 GSM compression rashguard and matching 4-way stretch grappling shorts with midnight Crane & Peony sublimated graphics.',
  },
];

export const PRODUCTS = RAW_PRODUCTS.map((product) => {
  const baseSpecs = CATEGORY_SPECS[product.category] || [];
  const specs =
    product.collection === 'ranked'
      ? [{ label: 'Compliance', value: 'IBJJF No-Gi Ranked Legal' }, ...baseSpecs]
      : baseSpecs;

  return {
    ...product,
    tags: product.tags || [],
    collectionLabel: COLLECTION_LABELS[product.collection] || '',
    sizes: DEFAULT_SIZES,
    specs,
  };
});

export const getProductsByCollection = (collection) =>
  PRODUCTS.filter((product) => product.collection === collection);

export const getProductById = (id) =>
  PRODUCTS.find((product) => product.id === id) || null;

export const getRelatedProducts = (product, limit = 4) => {
  if (!product) return [];
  const sameCollection = PRODUCTS.filter(
    (item) => item.id !== product.id && item.collection === product.collection
  );
  if (sameCollection.length >= limit) {
    return sameCollection.slice(0, limit);
  }
  const others = PRODUCTS.filter(
    (item) => item.id !== product.id && item.collection !== product.collection
  );
  return [...sameCollection, ...others].slice(0, limit);
};

export const CORE_PRODUCTS = getProductsByCollection('core');
export const NO_GI_KITS = getProductsByCollection('kits');
export const RANKED_PRODUCTS = getProductsByCollection('ranked');
