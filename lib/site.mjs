// Site-wide settings and navigation. Brand values that are not colours/fonts live here;
// colours and fonts live in src/css/tokens.css.

export const SITE = {
  name: 'GROW Agency',
  legalName: '[ΕΠΩΝΥΜΙΑ]',
  domain: 'https://marketingagencygreece.online',
  internationalSite: 'https://growagency.online',
  tagline: 'Media that matters.',
  phone: '210 9713335',
  tel: '+302109713335',
  email: 'hello@growagency.online',
  street: 'Κολοκοτρώνη 64Α',
  postcode: '173 43',
  city: 'Άγιος Δημήτριος',
  region: 'Αττική',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Κολοκοτρώνη 64Α, 173 43 Άγιος Δημήτριος'),
  // Where the forms (contact, creators, free audit) POST: the Formspree form's endpoint,
  // 'https://formspree.io/f/<id>', whose notifications go to hello@growagency.online. Formspree
  // reads _subject (set per form, with the sender's name) and _gotcha (the honeypot) itself.
  // Left empty, the forms fall back to opening the visitor's email app with the message filled in.
  formEndpoint: 'https://formspree.io/f/mjyrbqwn',
  // Google Analytics 4 Measurement ID (property "GROW Greece" in the GROW Agency account,
  // ads@growdigital.gr). Loaded only after cookie consent: src/js/analytics.js. Empty = off.
  gaId: 'G-JX1T5FJLX3',
  // While true, [ΣΥΜΠΛΗΡΩΣΤΕ]/[DEMO] slots are highlighted and editorial notes are shown.
  // Set to false for launch (after every slot is filled).
  showDrafts: true,
};

export const SERVICE_GROUPS = [
  { label: 'Διαφήμιση', items: [
    ['Google Ads', '/ypiresies/google-ads/'],
    ['Facebook & Instagram ads', '/ypiresies/facebook-instagram-ads/'],
    ['TikTok ads', '/ypiresies/tiktok-ads/'],
    ['ChatGPT ads', '/ypiresies/chatgpt-ads/'],
  ] },
  { label: 'SEO & Content', items: [
    ['Προώθηση ιστοσελίδων (SEO)', '/ypiresies/proothisi-istoselidon/'],
    ['Content marketing', '/ypiresies/content-marketing/'],
  ] },
  { label: 'Ιστοσελίδες & eshop', items: [
    ['Κατασκευή ιστοσελίδων', '/ypiresies/kataskevi-istoselidon/'],
    ['Κατασκευή eshop', '/ypiresies/kataskevi-eshop/'],
    ['Εφαρμογή κρατήσεων', '/ypiresies/efarmogi-kratiseon/'],
    ['Εφαρμογή επιβράβευσης', '/ypiresies/efarmogi-epivraveusis/'],
  ] },
  { label: 'Social & Influencers', items: [
    ['Διαχείριση social media', '/ypiresies/diaxeirisi-social-media/'],
    ['Influencer marketing', '/ypiresies/influencer-marketing/'],
  ] },
  { label: 'Εκθέσεις', items: [
    ['Εκθεσιακά περίπτερα', '/ypiresies/ekthesiaka-periptera/'],
  ] },
];

export const SOLUTIONS = [
  ['Για eshop', '/lyseis/eshop/'],
  ['Για τοπικές επιχειρήσεις', '/lyseis/topikes-epixeiriseis/'],
  ['Για B2B', '/lyseis/b2b/'],
];

export const MAIN_NAV = [
  ['Υπηρεσίες', '/ypiresies/', 'services'],
  ['Λύσεις', null, 'solutions'],
  ['Έργα', '/erga/'],
  ['Η εταιρεία', '/etaireia/'],
  ['Blog', '/blog/'],
  ['Επικοινωνία', '/epikoinonia/'],
];

// Pages with an English twin on the international site: listed as the hreflang="en" (and
// x-default) alternate in the page head (build.mjs doc()). The twin must link back with hreflang="el".
export const EN_TWINS = {
  '/dorean-audit/': 'https://growagency.online/free-audit/',
};

// The free audit page's form (lib/layout.mjs auditForm); its buttons jump to it (lib/render.mjs).
export const AUDIT_FORM_ID = 'audit-form';

export const CASES = {
  1: '/erga/demo-eshop/',
  2: '/erga/demo-topiki-epixeirisi/',
  3: '/erga/demo-b2b/',
};

// 3D hero scene per page (src/js/three/scenes/<name>.js). Pages not listed get no WebGL scene.
export const SCENES = {
  '/': 'helix',
  '/ypiresies/': 'blocks',
  '/ypiresies/google-ads/': 'bars',
  '/ypiresies/facebook-instagram-ads/': 'orb',
  '/ypiresies/tiktok-ads/': 'orb',
  '/ypiresies/chatgpt-ads/': 'globe',
  '/ypiresies/proothisi-istoselidon/': 'bars',
  '/ypiresies/content-marketing/': 'panels',
  '/ypiresies/kataskevi-istoselidon/': 'panels',
  '/ypiresies/kataskevi-eshop/': 'panels',
  '/ypiresies/diaxeirisi-social-media/': 'orb',
  '/ypiresies/influencer-marketing/': 'orb',
  '/ypiresies/ekthesiaka-periptera/': 'blocks',
  '/lyseis/eshop/': 'bars',
  '/lyseis/topikes-epixeiriseis/': 'globe',
  '/lyseis/b2b/': 'blocks',
  '/erga/': 'bars',
  '/erga/demo-eshop/': 'bars',
  '/erga/demo-topiki-epixeirisi/': 'globe',
  '/erga/demo-b2b/': 'blocks',
  '/erga/sk-advisors/': 'bars',
  '/etaireia/': 'helix',
  '/etaireia/omada/': 'globe',
  '/epikoinonia/': 'globe',
  '/blog/': 'panels',
  '/creators/': 'orb',
  '/dorean-audit/': 'bars',
};

// Scroll-story set per page ([data-story="<set>"], three/story.js). Pages not listed: 'growth'
// (case studies: 'case'). Contract: docs/ARCHITECTURE.md, "Story sets".
export const STORIES = {
  '/': 'growth',
  '/ypiresies/google-ads/': 'ads',
  '/ypiresies/facebook-instagram-ads/': 'ads',
  '/ypiresies/tiktok-ads/': 'ads',
  '/ypiresies/chatgpt-ads/': 'ads',
  '/ypiresies/proothisi-istoselidon/': 'seo',
  '/ypiresies/content-marketing/': 'seo',
  '/ypiresies/kataskevi-istoselidon/': 'build',
  '/ypiresies/kataskevi-eshop/': 'build',
  '/ypiresies/diaxeirisi-social-media/': 'social',
  '/ypiresies/influencer-marketing/': 'social',
  '/ypiresies/ekthesiaka-periptera/': 'booth',
  '/etaireia/': 'company',
  '/epikoinonia/': 'contact',
  '/creators/': 'social',
  '/dorean-audit/': 'seo',
};
export const storySet = (url = '') => STORIES[url] ?? (/^\/erga\/.+/.test(url) ? 'case' : 'growth');

// SVG product shot per page (lib/illustrations.mjs), shown in the first section after the hero.
export const ARTS = {
  '/': 'dashboard',
  '/ypiresies/': 'dashboard',
  '/ypiresies/google-ads/': 'search',
  '/ypiresies/facebook-instagram-ads/': 'meta',
  '/ypiresies/tiktok-ads/': 'tiktok',
  '/ypiresies/chatgpt-ads/': 'chat',
  '/ypiresies/proothisi-istoselidon/': 'seo',
  '/ypiresies/content-marketing/': 'content',
  '/ypiresies/kataskevi-istoselidon/': 'web',
  '/ypiresies/kataskevi-eshop/': 'shop',
  '/ypiresies/diaxeirisi-social-media/': 'calendar',
  '/ypiresies/influencer-marketing/': 'influencer',
  '/ypiresies/ekthesiaka-periptera/': 'booth',
  '/lyseis/eshop/': 'shop',
  '/lyseis/topikes-epixeiriseis/': 'map',
  '/lyseis/b2b/': 'booth',
  '/erga/demo-eshop/': 'shop',
  '/erga/demo-topiki-epixeirisi/': 'map',
  '/erga/demo-b2b/': 'booth',
  '/erga/sk-advisors/': 'seo',
  '/etaireia/': 'dashboard',
  '/blog/': 'content',
  '/creators/': 'influencer',
  '/dorean-audit/': 'answer',
};
// Home services reel: one shot per service group (Διαφήμιση, SEO, Ιστοσελίδες, Social, Εκθέσεις).
export const HOME_ARTS = ['search', 'seo', 'shop', 'calendar', 'booth'];
// Project cards by type.
export const PROJECT_ARTS = { Eshop: 'shop', 'Τοπικές επιχειρήσεις': 'map', B2B: 'booth' };

// Short names for breadcrumbs and cards, keyed by URL.
export const SHORT = {
  '/': 'Αρχική',
  '/ypiresies/': 'Υπηρεσίες',
  '/erga/': 'Έργα',
  '/etaireia/': 'Η εταιρεία',
  '/etaireia/omada/': 'Η ομάδα',
  '/epikoinonia/': 'Επικοινωνία',
  '/blog/': 'Blog',
  '/creators/': 'Για creators',
  '/dorean-audit/': 'Δωρεάν audit',
  '/erga/demo-eshop/': 'Case study: eshop',
  '/erga/demo-topiki-epixeirisi/': 'Case study: τοπική επιχείρηση',
  '/erga/demo-b2b/': 'Case study: B2B',
  '/erga/sk-advisors/': 'Case study: SK Advisors',
  '/politiki-aporritou/': 'Πολιτική απορρήτου',
  '/oroi-xrisis/': 'Όροι χρήσης',
  '/cookies/': 'Πολιτική cookies',
};
for (const g of SERVICE_GROUPS) for (const [l, u] of g.items) SHORT[u] = l;
for (const [l, u] of SOLUTIONS) SHORT[u] = l;
