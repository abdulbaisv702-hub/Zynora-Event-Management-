export type EventCategory =
  | 'Weddings & Celebrations'
  | 'Corporate Events & Conferences'
  | 'Stage Shows & Live Entertainment'
  | 'Private Parties & Brand Launches'
  | string;

export type PortfolioFilter =
  | 'All'
  | 'Weddings'
  | 'Corporate'
  | 'Stage & Live'
  | 'Launches';

export type InquiryStatus =
  | 'New'
  | 'Contacted'
  | 'Quoted'
  | 'Booked'
  | 'Archived';

export interface InquiryRecord {
  id: string;
  refCode: string;
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  tentativeDate: string;
  guestCount: string;
  budgetRange: string;
  location: string;
  message: string;
  status: InquiryStatus;
  internalNotes: string;
  createdAt: string;
}

export interface HeroContent {
  badgeText: string;
  headlineStart: string;
  headlineHighlight: string;
  headlineEnd: string;
  subheadline: string;
  availabilityHeadline: string;
  availabilitySubtext: string;
  metrics: { value: string; label: string }[];
}

export interface ServiceItem {
  id: string;
  title: EventCategory;
  shortLabel: string;
  tagline: string;
  description: string;
  highlights: string[];
  typicalScale: string;
  image: string;
  imageAlt: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioFilter, 'All'>;
  serviceCategory: EventCategory;
  location: string;
  theme: string;
  scale: string;
  highlights: string[];
  outcome: string;
  image: string;
  imageAlt: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface TrustPillar {
  title: string;
  description: string;
  metric: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  roleOrRelation: string;
  eventType: string;
  location: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BrandInfo {
  name: string;
  fullName: string;
  tagline: string;
  city: string;
  state: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  hours: string;
  serviceAreas: string[];
  socials: {
    instagram: string;
    facebook: string;
    youtube: string;
    linkedin: string;
  };
}

export const AVAILABLE_ASSET_IMAGES = [
  { label: 'Luxury Wedding Stage', path: '/images/hero-wedding.jpg' },
  { label: 'Corporate Summit', path: '/images/corporate-summit.jpg' },
  { label: 'Live Stage Concert', path: '/images/stage-concert.jpg' },
  { label: 'Twilight Garden Launch', path: '/images/private-launch.jpg' },
  { label: 'Heritage Mandapam', path: '/images/traditional-mandap.jpg' },
];

export const BRAND_INFO: BrandInfo = {
  name: 'Zynora',
  fullName: 'Zynora Events & Experiences',
  tagline: 'Bespoke Celebrations & Precision Event Production',
  city: 'Manjeri, Malappuram',
  state: 'Kerala',
  address:
    '2nd Floor, Calicut Road, Near Korambayil Hospital, Manjeri, Malappuram, Kerala 676121',
  phoneDisplay: '+91 98470 54321',
  phoneHref: 'tel:+919847054321',
  whatsappNumber: '919847054321',
  email: 'hello@zynoraevents.in',
  hours: 'Mon – Sun: 9:30 AM – 8:00 PM IST',
  serviceAreas: [
    'Manjeri',
    'Malappuram',
    'Perinthalmanna',
    'Kottakkal',
    'Tirur',
    'Kondotty',
    'Kozhikode (Calicut)',
    'Thrissur & Across Kerala',
  ],
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
    linkedin: 'https://linkedin.com',
  },
};

export const HERO_METRICS = [
  { value: '250+', label: 'Events Delivered Across Kerala' },
  { value: '100%', label: 'On-Time Stage & Venue Readiness' },
  { value: '1-to-1', label: 'Dedicated Lead Coordinator' },
];

export const DEFAULT_HERO_CONTENT: HeroContent = {
  badgeText: 'Based in Manjeri, Malappuram, Kerala',
  headlineStart: 'Unforgettable Moments.',
  headlineHighlight: 'Seamlessly',
  headlineEnd: 'Executed.',
  subheadline:
    'Zynora is Malappuram’s all-in-one event production partner—blending celebratory Kerala warmth with corporate-grade precision for weddings, leadership summits, live concerts, and private brand launches.',
  availabilityHeadline: '2026–27 Dates Open',
  availabilitySubtext: 'Manjeri, Kottakkal, Perinthalmanna & Calicut',
  metrics: HERO_METRICS,
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'weddings',
    title: 'Weddings & Celebrations',
    shortLabel: 'Weddings',
    tagline: 'Nikah, Walima, Temple & Church Weddings Crafted With Soul',
    description:
      'From intimate heritage Nikah ceremonies and floral mandaps to grand 1,500-guest receptions, we orchestrate decor, hospitality, culinary flow, and photography timelines effortlessly.',
    highlights: [
      'Custom architectural floral stages & lighting',
      'Mehendi, Haldi, Sangeet & Oppana curation',
      'Guest hospitality, welcome desks & valet flow',
      'End-to-end catering & vendor synchronization',
    ],
    typicalScale: '150 – 2,500 Guests',
    image: '/images/hero-wedding.jpg',
    imageAlt:
      'Luxury Kerala wedding reception stage with warm lighting and floral arches',
  },
  {
    id: 'corporate',
    title: 'Corporate Events & Conferences',
    shortLabel: 'Corporate',
    tagline: 'High-Impact Summits, Dealer Meets & Leadership Galas',
    description:
      'Precision-run business gatherings with crisp AV production, branded environments, seamless speaker cues, and executive hospitality tailored for growing Kerala enterprises.',
    highlights: [
      'Conference staging, LED walls & wireless audio',
      'Delegate registration, badging & lounge zones',
      'Annual award nights & dealer conventions',
      'Run-of-show scripting & technical rehearsal',
    ],
    typicalScale: '50 – 1,200 Delegates',
    image: '/images/corporate-summit.jpg',
    imageAlt:
      'Modern corporate conference stage with emerald and gold backdrop and seated audience',
  },
  {
    id: 'stage',
    title: 'Stage Shows & Live Entertainment',
    shortLabel: 'Stage & Live',
    tagline: 'Concert-Grade Production, Sound & Crowd Architecture',
    description:
      'Full technical and creative direction for college fests, cultural nights, Mappila Paattu concerts, and musical evenings—engineered for electric energy and ironclad safety.',
    highlights: [
      'Line-array sound & concert truss lighting rigs',
      'Artist hospitality, backstage & green-room ops',
      'High-brightness outdoor LED screen walls',
      'Barricading, crowd flow & safety compliance',
    ],
    typicalScale: '500 – 8,000+ Audience',
    image: '/images/stage-concert.jpg',
    imageAlt:
      'Outdoor live concert stage with golden and emerald spotlight beams over excited audience',
  },
  {
    id: 'launches',
    title: 'Private Parties & Brand Launches',
    shortLabel: 'Launches & Soirées',
    tagline: 'Showroom Openings, Milestone Dinners & VIP Unveilings',
    description:
      'Editorial styling and buzz-worthy reveal moments for flagship retail openings in Malappuram, milestone anniversaries, and curated private garden dinners.',
    highlights: [
      'Showroom & flagship brand reveal choreography',
      'Bespoke tablescapes, candlelit lounges & styling',
      'Influencer/media coordination & reel capture',
      'Curated live acoustic or culinary pop-ups',
    ],
    typicalScale: '30 – 400 Invitees',
    image: '/images/private-launch.jpg',
    imageAlt:
      'Candlelit outdoor garden dinner table with warm string lights under palm trees',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'royal-emerald-walima',
    title: 'The Emerald Courtyard Walima',
    category: 'Weddings',
    serviceCategory: 'Weddings & Celebrations',
    location: 'Manjeri, Malappuram',
    theme: 'Botanical Ivory & Antique Brass',
    scale: '1,400 Guests • 2-Day Celebration',
    highlights: [
      '36-ft custom arched jasmine & orchid stage',
      'Dedicated family hospitality concierge & valet',
      'Zero-queue multi-counter Malabar banquet flow',
    ],
    outcome:
      'Stage handed over 3 hours ahead of schedule with seamless guest dining turnover.',
    image: '/images/hero-wedding.jpg',
    imageAlt: 'Emerald and warm gold Kerala wedding reception stage at twilight',
  },
  {
    id: 'malabar-heritage-mandap',
    title: 'Sunlit Heritage Mandapam',
    category: 'Weddings',
    serviceCategory: 'Weddings & Celebrations',
    location: 'Kottakkal, Malappuram',
    theme: 'Traditional Kerala Pastel & Fresh Marigold',
    scale: '650 Guests • Morning Muhurtham',
    highlights: [
      'Handwoven ivory drapes & brass nilavilakku aisle',
      'Live Nadaswaram acoustics & shade cooling',
      'Synchronized Sadhya seating for 3 batches',
    ],
    outcome:
      '100% timeline adherence across rituals, photography, and Sadhya service.',
    image: '/images/traditional-mandap.jpg',
    imageAlt:
      'Daytime Kerala heritage wedding mandap decorated with marigolds, banana leaves, and ivory drapes',
  },
  {
    id: 'malappuram-growth-summit',
    title: 'Malabar Retail & Growth Summit',
    category: 'Corporate',
    serviceCategory: 'Corporate Events & Conferences',
    location: 'Perinthalmanna, Malappuram',
    theme: 'Editorial Forest & Architectural Minimalism',
    scale: '420 Founders & Delegates',
    highlights: [
      '24-ft seamless P2.6 LED backdrop with live slides',
      'QR express check-in & VIP speaker lounge',
      'Multi-camera livestream & same-day highlight cut',
    ],
    outcome:
      '98% attendee satisfaction score and zero technical latency across 9 keynote sessions.',
    image: '/images/corporate-summit.jpg',
    imageAlt: 'Corporate summit auditorium stage with clean architectural lighting',
  },
  {
    id: 'nilambur-cultural-fiesta',
    title: 'Malabar Rhythm & Cultural Night',
    category: 'Stage & Live',
    serviceCategory: 'Stage Shows & Live Entertainment',
    location: 'Nilambur – Manjeri Corridor',
    theme: 'High-Contrast Gold & Emerald Concert Rig',
    scale: '4,500+ Live Audience',
    highlights: [
      '40-ft box truss with synchronized moving heads',
      'Dual delay-tower line-array acoustic setup',
      'Dedicated VIP enclosure & emergency lane plan',
    ],
    outcome:
      'Flawless 4-hour live concert execution with full local authority compliance.',
    image: '/images/stage-concert.jpg',
    imageAlt: 'Live stage show with concert lighting beams and large crowd',
  },
  {
    id: 'aurelia-flagship-launch',
    title: 'Aurelia Flagship Showroom Reveal',
    category: 'Launches',
    serviceCategory: 'Private Parties & Brand Launches',
    location: 'Bypass Road, Manjeri',
    theme: 'Twilight Soirée & Kinetic Curtain Drop',
    scale: '180 VIP Guests, Media & Creators',
    highlights: [
      'Synchronized kinetic ribbon & lighting reveal',
      'Artisanal mocktail bar & twilight palm lounge',
      'Dedicated creator photo-walk & press kit desk',
    ],
    outcome:
      'Generated 140K+ organic regional social views within 48 hours of launch night.',
    image: '/images/private-launch.jpg',
    imageAlt: 'Private evening brand launch garden dinner with warm string lights',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Share Your Vision',
    description:
      'Tell us your occasion, tentative date, venue ideas, and budget comfort via a quick call, WhatsApp, or our inquiry form.',
    deliverable: 'Discovery call within 4 business hours',
  },
  {
    step: '02',
    title: 'Custom Concept & Proposal',
    description:
      'We craft moodboards, spatial layouts, and an itemized, transparent package tailored to your taste—zero hidden markups.',
    deliverable: 'Visual deck + clear line-by-line quote',
  },
  {
    step: '03',
    title: 'Curation & Logistics Prep',
    description:
      'Your dedicated Zynora coordinator locks in vetted Malappuram & Kerala vendors, run-of-show timelines, and technical checks.',
    deliverable: 'Single point-of-contact & master schedule',
  },
  {
    step: '04',
    title: 'Seamless Execution',
    description:
      'Our on-site crew sets up ahead of schedule, manages every cue quietly behind the scenes, and lets you stay fully present.',
    deliverable: 'Early handover & end-to-end floor command',
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    title: 'On-Time Readiness Guarantee',
    description:
      'Stages, lighting, and hospitality desks are tested and handed over hours before your first guest arrives.',
    metric: '3+ Hrs Early Handover',
  },
  {
    title: 'Dedicated Lead Coordinator',
    description:
      'One accountable senior producer stays with you from first moodboard to final pack-up—no handoff confusion.',
    metric: '1 Single Point of Contact',
  },
  {
    title: 'Transparent Itemized Packages',
    description:
      'Clear breakdowns for decor, AV, hospitality, and production so you control every rupee with confidence.',
    metric: 'Zero Hidden Charges',
  },
  {
    title: 'Trusted Kerala Vendor Network',
    description:
      'Direct partnerships with top florists, sound engineers, caterers, and auditoriums across Malappuram & Calicut.',
    metric: '80+ Vetted Partners',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Faisal & Shabana K.',
    roleOrRelation: 'Groom & Family',
    eventType: 'Nikah & 1,200-Guest Walima',
    location: 'Manjeri, Malappuram',
    quote:
      'Zynora turned a busy convention hall into a calm, breathtaking garden courtyard. Every elder in our family felt cared for, and the stage was ready hours before guests walked in.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Dr. Harishankar Menon',
    roleOrRelation: 'Managing Director, Malabar MedTech',
    eventType: 'Annual Healthcare Summit',
    location: 'Perinthalmanna',
    quote:
      'As organizers, we never had to chase an AV technician or registration desk once. Their run-of-show discipline matched the best corporate agencies in Kochi or Bengaluru.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Riyas & Nihala P.',
    roleOrRelation: 'Retail Brand Founders',
    eventType: 'Flagship Showroom Launch',
    location: 'Kottakkal',
    quote:
      'From the itemized budget sheet to the twilight reveal lighting, Zynora delivered beyond what we imagined—without pushing unnecessary add-ons.',
    rating: 5,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question:
      'How far in advance should we book Zynora for a wedding or major event?',
    answer:
      'For peak Kerala wedding seasons (December–May and August–September), we recommend booking 3 to 6 months ahead to lock in your preferred decor team and venue dates. For corporate events, launches, or intimate celebrations, we regularly execute full productions within 2 to 4 weeks.',
  },
  {
    id: 'faq-2',
    question: 'Do you offer customizable packages or fixed tiers?',
    answer:
      'Every Zynora proposal is modular and itemized. Whether you need full turnkey management (venue, decor, catering coordination, AV, hospitality) or specialized stage/decor production alongside your family’s preferred caterer, we tailor the scope to your exact priorities and budget.',
  },
  {
    id: 'faq-3',
    question: 'Which locations do you cover beyond Manjeri and Malappuram?',
    answer:
      'Our operations hub is in Manjeri, Malappuram, and we frequently produce events across Perinthalmanna, Kottakkal, Tirur, Kondotty, Nilambur, Kozhikode (Calicut), Palakkad, and Thrissur, as well as destination venues across Kerala.',
  },
  {
    id: 'faq-4',
    question:
      'Can Zynora coordinate with venues and vendors we have already booked?',
    answer:
      'Yes, happily. If you have already reserved an auditorium, resort, or caterer, our team steps in seamlessly to align floor plans, power loads, setup timings, and vendor cues into one unified production schedule.',
  },
  {
    id: 'faq-5',
    question: 'How does pricing and payment work once we share an inquiry?',
    answer:
      'After a quick discovery call, we share a clear, itemized proposal with zero hidden costs. Once you approve the concept and scope, a booking retainer secures your event date and production crew, with milestone-based payments up to the event week.',
  },
];

export const SAMPLE_INQUIRIES: InquiryRecord[] = [
  {
    id: 'inq-seed-1',
    refCode: 'ZYN-261042',
    fullName: 'Shameer & Aysha',
    phone: '+91 98471 22334',
    email: 'shameer.k@example.com',
    eventType: 'Weddings & Celebrations',
    tentativeDate: '2027-02-14',
    guestCount: '750 – 1,500 Guests',
    budgetRange: '₹5 Lakhs – ₹12 Lakhs',
    location: 'Manjeri Convention Centre',
    message:
      'Looking for an emerald-and-ivory floral Nikah & Walima stage setup plus guest welcome desk.',
    status: 'New',
    internalNotes: 'Pending initial discovery call.',
    createdAt: '2026-12-30T11:20:00.000Z',
  },
  {
    id: 'inq-seed-2',
    refCode: 'ZYN-261038',
    fullName: 'Anand Krishnan (Malabar Tech)',
    phone: '+91 94470 88912',
    email: 'anand@malabartech.example',
    eventType: 'Corporate Events & Conferences',
    tentativeDate: '2027-01-22',
    guestCount: '300 – 750 Guests',
    budgetRange: '₹5 Lakhs – ₹12 Lakhs',
    location: 'Kottakkal',
    message:
      'Annual dealer summit with 24ft LED wall, registration desks, and executive dinner.',
    status: 'Quoted',
    internalNotes: 'Itemized AV + stage quote sent on WhatsApp.',
    createdAt: '2026-12-28T15:45:00.000Z',
  },
  {
    id: 'inq-seed-3',
    refCode: 'ZYN-261019',
    fullName: 'Nabeel Rahman',
    phone: '+91 97450 33110',
    email: '',
    eventType: 'Private Parties & Brand Launches',
    tentativeDate: '2027-01-10',
    guestCount: '100 – 300 Guests',
    budgetRange: '₹2 Lakhs – ₹5 Lakhs',
    location: 'Bypass Road, Manjeri',
    message:
      'Flagship jewelry & boutique launch evening with lighting reveal and creator photo lounge.',
    status: 'Booked',
    internalNotes: 'Retainer confirmed. Site visit scheduled Monday 4 PM.',
    createdAt: '2026-12-24T09:10:00.000Z',
  },
];

export const BUDGET_RANGES = [
  'Under ₹2 Lakhs',
  '₹2 Lakhs – ₹5 Lakhs',
  '₹5 Lakhs – ₹12 Lakhs',
  '₹12 Lakhs – ₹25 Lakhs',
  '₹25 Lakhs+',
  'Flexible / Need Guidance',
];

export const GUEST_COUNTS = [
  'Under 100 Guests',
  '100 – 300 Guests',
  '300 – 750 Guests',
  '750 – 1,500 Guests',
  '1,500+ Guests',
];
