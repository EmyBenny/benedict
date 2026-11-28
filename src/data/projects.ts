export type ProjectCategory =
  | 'Hospitality'
  | 'AI & SaaS'
  | 'Fintech'
  | 'Logistics'
  | 'E-Commerce'
  | 'Social & Dating';

export type PreviewArchetype =
  | 'hotel-booking'
  | 'ai-workspace'
  | 'trading-terminal'
  | 'gps-logistics'
  | 'retail-storefront'
  | 'dating-cards';

export interface ProjectScreenshot {
  src: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  deployedDate: string;
  sortDate: string;
  featuredImage?: string;
  homepageScreenshots: ProjectScreenshot[];
  previewArchetype: PreviewArchetype;
  locationOrScope: string;
}

export const CATEGORY_ORDER: Array<'All' | ProjectCategory> = [
  'All',
  'Hospitality',
  'AI & SaaS',
  'Fintech',
  'Logistics',
  'E-Commerce',
  'Social & Dating',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'winnershotel-suites',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/winnershotel-suites_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/winnershotel-suites_2.jpg', label: 'Page Overview' },
    ],
    index: '01',
    title: 'Winners Hotel & Suites',
    subtitle: 'Hospitality Booking & Operations Suite',
    category: 'Hospitality',
    description:
      'Real-time room reservations, secure payment processing, guest loyalty rewards, and an integrated hotel operations dashboard built for Winners Hotel and Suites in Agbor, Delta State.',
    highlights: [
      'Real-time room availability and instant reservation flow',
      'Guest loyalty tier tracking and member perks',
      'Back-office room occupancy and operations dashboard',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://winnershotel-suites.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-27',
    featuredImage: '/src/assets/images/showcase_hospitality_hotel_1795853025933.jpg',
    previewArchetype: 'hotel-booking',
    locationOrScope: 'Agbor, Delta State',
  },
  {
    id: 'jokerhotel',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/jokerhotel_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/jokerhotel_2.jpg', label: 'Page Overview' },
    ],
    index: '02',
    title: 'Joker Hotel & Suites',
    subtitle: 'Luxury Suite Reservations & Guest Portal',
    category: 'Hospitality',
    description:
      'End-to-end hospitality web platform featuring real-time suite reservations, secure payment checkout, guest rewards, and streamlined property management for Benin City.',
    highlights: [
      'Interactive suite gallery with instant date availability',
      'Integrated guest rewards and checkout confirmation',
      'Responsive staff operations overview panel',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://jokerhotel.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-26',
    previewArchetype: 'hotel-booking',
    locationOrScope: 'Benin City, Edo',
  },
  {
    id: 'same',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/same_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/same_2.jpg', label: 'Page Overview' },
    ],
    index: '03',
    title: 'Same — Coaching Platform',
    subtitle: 'Employee Growth & Professional Coaching',
    category: 'AI & SaaS',
    description:
      'B2B SaaS product design concept for employee development, executive coaching workflows, goal alignment, and privacy-preserving team capability insights.',
    highlights: [
      'Privacy-preserving team health and coaching analytics',
      'Structured 1-on-1 session planning and growth milestones',
      'Clean enterprise typography and warm workspace hierarchy',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://same-wine.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-25',
    featuredImage: '/src/assets/images/showcase_ai_saas_1795853027227.jpg',
    previewArchetype: 'ai-workspace',
    locationOrScope: 'B2B SaaS Concept',
  },
  {
    id: 'youglob',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/youglob_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/youglob_2.jpg', label: 'Page Overview' },
    ],
    index: '04',
    title: 'YouGlob Technology',
    subtitle: 'Hardware & Workstation E-Commerce',
    category: 'E-Commerce',
    description:
      'Modern commerce storefront for high-performance laptops, custom desktop workstations, 4K monitors, mechanical keyboards, and storage with live stock and Naira checkout.',
    highlights: [
      'Real-time inventory indicators across hardware categories',
      'Naira-native cart and streamlined checkout drawer',
      'Specification comparison and accessory filtering',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://youglob.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-23',
    previewArchetype: 'retail-storefront',
    locationOrScope: 'Hardware Retail',
  },
  {
    id: 'metroparcels',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/metroparcels_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/metroparcels_2.jpg', label: 'Page Overview' },
    ],
    index: '05',
    title: 'Metro Parcel Service',
    subtitle: 'Real-Time GPS Parcel Tracking & PWA',
    category: 'Logistics',
    description:
      'Real-time GPS parcel tracking platform with geofencing arrival and deviation alerts, historical route playback, delivery analytics, and stamped receipts with offline PWA support.',
    highlights: [
      'Live GPS corridor tracking with geofence alert triggers',
      'Historical route playback and delivery telemetry',
      'Stamped digital waybill receipts and offline PWA mode',
    ],
    stack: ['React', 'TypeScript', 'PWA', 'Vercel'],
    liveUrl: 'https://metroparcels.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-22',
    featuredImage: '/src/assets/images/showcase_logistics_gps_1795853028035.jpg',
    previewArchetype: 'gps-logistics',
    locationOrScope: 'Global Logistics PWA',
  },
  {
    id: 'vinco',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/vinco_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/vinco_2.jpg', label: 'Page Overview' },
    ],
    index: '06',
    title: 'Vinco & More',
    subtitle: 'Home Linen & Apparel Storefront',
    category: 'E-Commerce',
    description:
      'Curated marketplace for organic cotton towels, bathrobes, pyjamas, bedcovers, and blankets featuring live stock management and smooth Naira checkout.',
    highlights: [
      'Editorial product catalog with variant selection',
      'Real-time stock sync and slide-out shopping bag',
      'Localized Naira pricing and order summary flow',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://vinco-tawny.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-21',
    featuredImage: '/src/assets/images/showcase_ecommerce_retail_1795853028056.jpg',
    previewArchetype: 'retail-storefront',
    locationOrScope: 'Home & Lifestyle Retail',
  },
  {
    id: 'golden',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/golden_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/golden_2.jpg', label: 'Page Overview' },
    ],
    index: '07',
    title: 'Golden Courier',
    subtitle: 'GPS Parcel & Geofence Alert Platform',
    category: 'Logistics',
    description:
      'Express logistics tracking portal with live GPS coordinates, arrival and route-deviation geofence alerts, historical playback, and verifiable digital receipts.',
    highlights: [
      'Instant consignment lookup and milestone timeline',
      'Deviation and hub arrival notification engine',
      'Offline-resilient Progressive Web App architecture',
    ],
    stack: ['React', 'TypeScript', 'PWA', 'Vercel'],
    liveUrl: 'https://golden-seven-sandy.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-21',
    previewArchetype: 'gps-logistics',
    locationOrScope: 'Express Courier',
  },
  {
    id: 'express-courier',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/express-courier_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/express-courier_2.jpg', label: 'Page Overview' },
    ],
    index: '08',
    title: 'EDEX Express',
    subtitle: 'Consignment Tracking & Dispatch Hub',
    category: 'Logistics',
    description:
      'Real-time courier tracking dashboard with live shipment updates, instant dispatch notifications, rate quote estimation, and an interactive global hub finder.',
    highlights: [
      'Live WebSocket-style shipment status updates',
      'Interactive shipping rate calculator and hub directory',
      'Multi-leg parcel dispatch and customs timeline',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://express-courier-puce.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-20',
    previewArchetype: 'gps-logistics',
    locationOrScope: 'Global Dispatch',
  },
  {
    id: 'courier',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/courier_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/courier_2.jpg', label: 'Page Overview' },
    ],
    index: '09',
    title: 'Global Courier',
    subtitle: 'International Air Express & Customs',
    category: 'Logistics',
    description:
      'Door-to-door international express parcel delivery portal covering dedicated air cargo corridors and bonded customs clearance across 195+ countries worldwide.',
    highlights: [
      '195+ country corridor estimator and transit planner',
      'Bonded customs clearance checkpoint visibility',
      'Air cargo booking inquiry and tracking console',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://courier-khaki-zeta.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-18',
    previewArchetype: 'gps-logistics',
    locationOrScope: '195+ Countries',
  },
  {
    id: 'primesystem',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/primesystem_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/primesystem_2.jpg', label: 'Page Overview' },
    ],
    index: '10',
    title: 'Prime System Group',
    subtitle: 'Architectural Systems & Industrial Commerce',
    category: 'E-Commerce',
    description:
      'Japanese manufacturing and architectural systems showcase covering fabrication, security glass, aluminium doors and windows, ceilings, heavy machinery, and pool systems.',
    highlights: [
      'Multi-vertical industrial catalog and spec sheets',
      'Quote request and architectural project consultation flow',
      'Precision-engineered technical product taxonomy',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://primesystem-lilac.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-13',
    previewArchetype: 'retail-storefront',
    locationOrScope: 'Industrial & Architecture',
  },
  {
    id: 'amora',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/amora_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/amora_2.jpg', label: 'Page Overview' },
    ],
    index: '11',
    title: 'Amora',
    subtitle: 'Cross-Platform Dating & Matchmaking',
    category: 'Social & Dating',
    description:
      'Cross-platform dating and matchmaking web experience with fluid swipe interactions, compatibility chemistry scoring, profile filters, real-time messaging, and Flutter code export.',
    highlights: [
      'Fluid card swiping and compatibility chemistry engine',
      'Real-time chat thread simulation and match alerts',
      'Companion Flutter/Dart architecture blueprint',
    ],
    stack: ['React', 'TypeScript', 'Flutter Spec', 'Vercel'],
    liveUrl: 'https://amora-delta-sepia.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-12',
    featuredImage: '/src/assets/images/showcase_social_matchmaking_1795853028554.jpg',
    previewArchetype: 'dating-cards',
    locationOrScope: 'Cross-Platform Social',
  },
  {
    id: 'ten9ja',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/ten9ja_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/ten9ja_2.jpg', label: 'Page Overview' },
    ],
    index: '12',
    title: 'Ten9ja',
    subtitle: 'Naija Mobile-First Dating Platform',
    category: 'Social & Dating',
    description:
      'Warm, confident mobile-first dating experience crafted for Nigeria featuring interactive card swiping, OTP onboarding, verified profiles, real-time chat, and a community feed.',
    highlights: [
      'OTP verification flow and identity trust badges',
      'Gesture-friendly discovery deck and community stream',
      'Culturally resonant visual identity and micro-copy',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://ten9ja.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-09',
    previewArchetype: 'dating-cards',
    locationOrScope: 'Nigeria Social',
  },
  {
    id: '9jadating',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/9jadating_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/9jadating_2.jpg', label: 'Page Overview' },
    ],
    index: '13',
    title: 'Tender — 9jaDating',
    subtitle: 'Verified Matchmaking & Community App',
    category: 'Social & Dating',
    description:
      'Modern mobile-first Nigerian dating application with tactile card swiping, OTP phone onboarding, real-time messaging, verified profile checks, and full MVP architecture.',
    highlights: [
      'Clean mobile-first touch targets and swipe mechanics',
      'Verified member onboarding and safety controls',
      'Integrated chat inbox and match notifications',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://9jadating.vercel.app/',
    deployedDate: 'Nov 2026',
    sortDate: '2026-11-08',
    previewArchetype: 'dating-cards',
    locationOrScope: 'Nigeria Social MVP',
  },
  {
    id: 'invoicy',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/invoicy_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/invoicy_2.jpg', label: 'Page Overview' },
    ],
    index: '14',
    title: 'Invoicy',
    subtitle: 'SME Business Receipt & Order Manager',
    category: 'Fintech',
    description:
      'Commercial receipt and customer order management system for SMEs featuring offline local persistence, automated tax and total calculations, and instant PDF receipt generation.',
    highlights: [
      'Instant client-side PDF invoice and receipt export',
      'Offline-ready local storage for uninterrupted retail',
      'Automated line-item tax, discount, and balance math',
    ],
    stack: ['React', 'TypeScript', 'PDF Export', 'Vercel'],
    liveUrl: 'https://invoicy-olive.vercel.app/',
    deployedDate: 'Oct 2026',
    sortDate: '2026-10-28',
    previewArchetype: 'trading-terminal',
    locationOrScope: 'SME Business Suite',
  },
  {
    id: 'unity-core-bank',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/unity-core-bank_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/unity-core-bank_2.jpg', label: 'Page Overview' },
    ],
    index: '15',
    title: 'Unity Core Bank',
    subtitle: 'Digital Banking & Admin Platform',
    category: 'Fintech',
    description:
      'Modern online banking interface featuring customizable user and admin dashboards, multi-account balances, transaction ledgers, virtual card controllers, and financial charts.',
    highlights: [
      'Dual user and administrator banking control views',
      'Virtual debit card freeze, limit, and PIN controls',
      'Interactive cashflow visualization and ledger filters',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://unity-core-bank.vercel.app/',
    deployedDate: 'Jun 2026',
    sortDate: '2026-06-22',
    previewArchetype: 'trading-terminal',
    locationOrScope: 'Digital Banking',
  },
  {
    id: 'apextrade',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/apextrade_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/apextrade_2.jpg', label: 'Page Overview' },
    ],
    index: '16',
    title: 'ApexTrade Brokerages',
    subtitle: 'Multi-Asset Terminal & AI Co-Pilot',
    category: 'Fintech',
    description:
      'Multi-asset brokerage dashboard with precision real-time SVG candlestick charting, customizable leverage controls, open positions ledger, copy-trading, and an AI Market Co-pilot.',
    highlights: [
      'Custom SVG candlestick engine with live order book',
      'Gemini-powered AI Market Co-pilot for trade context',
      'Institutional copy-trading and leverage risk sliders',
    ],
    stack: ['React', 'TypeScript', 'Gemini API', 'Vercel'],
    liveUrl: 'https://apex-trade-gold.vercel.app/',
    deployedDate: 'Jun 2026',
    sortDate: '2026-06-21',
    featuredImage: '/src/assets/images/showcase_fintech_trading_1795853026848.jpg',
    previewArchetype: 'trading-terminal',
    locationOrScope: 'Trading & AI Co-Pilot',
  },
  {
    id: 'africal',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/africal_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/africal_2.jpg', label: 'Page Overview' },
    ],
    index: '17',
    title: 'AfriCall',
    subtitle: 'AI-Powered Low-Bandwidth Collaboration',
    category: 'AI & SaaS',
    description:
      'AI communication and collaboration platform engineered for African businesses—delivering low-bandwidth voice/video calls, live transcription, translation, and automated meeting notes.',
    highlights: [
      'Adaptive low-bandwidth call resilience architecture',
      'Real-time speech transcription and multilingual translation',
      'Automated action-item extraction and meeting summaries',
    ],
    stack: ['React', 'TypeScript', 'Gemini API', 'Vercel'],
    liveUrl: 'https://afri-cal-amber.vercel.app/',
    deployedDate: 'Jun 2026',
    sortDate: '2026-06-17',
    previewArchetype: 'ai-workspace',
    locationOrScope: 'Enterprise Comms AI',
  },
  {
    id: 'danvillahotel',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/danvillahotel_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/danvillahotel_2.jpg', label: 'Page Overview' },
    ],
    index: '18',
    title: 'DanVilla Hotel',
    subtitle: 'Full-Stack Hotel Reservation Platform',
    category: 'Hospitality',
    description:
      'Full-stack hotel booking platform for DanVilla Hotel featuring real-time room availability checks, persistent reservation records, and a seamless checkout gateway.',
    highlights: [
      'Date-range room availability and rate calculation',
      'Persistent booking confirmation and guest itinerary',
      'Clean hospitality layout built for mobile bookings',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://dan-villa-hotel.vercel.app/',
    deployedDate: 'Jun 2026',
    sortDate: '2026-06-11',
    previewArchetype: 'hotel-booking',
    locationOrScope: 'Hotel Reservations',
  },
  {
    id: 'matchmaking',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/matchmaking_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/matchmaking_2.jpg', label: 'Page Overview' },
    ],
    index: '19',
    title: 'International Matchmaking',
    subtitle: 'Cross-Border Relationships Editorial Hub',
    category: 'Social & Dating',
    description:
      'Editorial resource and matchmaking portal focused on cross-cultural relationships, international dating guidance, and thoughtful insights for meaningful global connections.',
    highlights: [
      'Editorial story layout with readable typographic rhythm',
      'Cross-cultural relationship guides and matching tips',
      'Lightweight, fast-loading responsive static architecture',
    ],
    stack: ['HTML', 'CSS', 'Responsive UI', 'Vercel'],
    liveUrl: 'https://matchmaking-tawny.vercel.app/',
    deployedDate: 'Jun 2026',
    sortDate: '2026-06-02',
    previewArchetype: 'dating-cards',
    locationOrScope: 'Global Matchmaking',
  },
  {
    id: 'rias-scale-ai',
    homepageScreenshots: [
      { src: '/src/assets/screenshots/rias-scale-ai_1.jpg', label: 'Homepage Hero' },
      { src: '/src/assets/screenshots/rias-scale-ai_2.jpg', label: 'Page Overview' },
    ],
    index: '20',
    title: "Ria's Scale AI",
    subtitle: 'AI Business Growth Operating System',
    category: 'AI & SaaS',
    description:
      'AI-powered growth operating system for service professionals and agencies—generating qualified leads, outreach campaigns, tailored proposals, and managing prospects in an intelligent CRM.',
    highlights: [
      'AI lead generation and personalized outreach writer',
      'Automated client proposal drafting and pipeline CRM',
      'Unified agency workflow dashboard',
    ],
    stack: ['React', 'TypeScript', 'Gemini API', 'Vercel'],
    liveUrl: 'https://ria-s-scale-ai.vercel.app/',
    deployedDate: 'Jun 2026',
    sortDate: '2026-06-01',
    previewArchetype: 'ai-workspace',
    locationOrScope: 'Agency Growth AI',
  },
];
