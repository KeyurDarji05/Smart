export const MEDIA = {
  heroResort: '/src/assets/images/hero_luxury_resort_1797840426108.jpg',
  fineDining: '/src/assets/images/service_fine_dining_1797840425534.jpg',
  privilegeCard: '/src/assets/images/service_privilege_card_1797840424976.jpg',
  corporateEvents: '/src/assets/images/service_corporate_events_1797840436889.jpg',
  spaLifestyle: '/src/assets/images/service_spa_lifestyle_1797840428041.jpg',
  entertainment: '/src/assets/images/service_entertainment_1797840427478.jpg',
} as const;

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  label: string;
  caption: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'resort',
    image: MEDIA.heroResort,
    alt: 'Minimalist cantilevered luxury resort pavilions glowing warmly over a calm twilight infinity pool',
    label: 'Hotels & Resorts',
    caption: 'Architectural brand positioning & guest loyalty programmes',
  },
  {
    id: 'dining',
    image: MEDIA.fineDining,
    alt: 'Contemporary fine-dining restaurant interior featuring deep navy walls and sculptural champagne gold lighting',
    label: 'Dining & F&B',
    caption: 'Curated dining privileges that cultivate repeat patronage',
  },
  {
    id: 'events',
    image: MEDIA.corporateEvents,
    alt: 'Grand futuristic hotel banquet hall and executive conference gallery illuminated by linear gold ceiling lights',
    label: 'Banquets & Events',
    caption: 'Executive gala, corporate retreat & celebration marketing',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  deliverables: string[];
  image?: string;
  imageAlt?: string;
  spanClass: string;
  sectorTag: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'hotel-resort',
    number: '01',
    title: 'Hotel & Resort Marketing',
    shortTitle: 'Hotel Marketing',
    summary:
      'Strategic promotional programmes designed to increase brand visibility, attract guests, and encourage repeat bookings.',
    description:
      'We craft tailored hospitality marketing campaigns for luxury hotels and destination resorts across India, uniting direct brand outreach with long-term guest retention.',
    deliverables: [
      'Hotel promotional campaigns',
      'Resort marketing programmes',
      'Guest engagement initiatives',
      'Corporate hotel partnerships',
      'Seasonal promotional offers',
    ],
    image: MEDIA.heroResort,
    imageAlt: 'Luxury resort pavilions illuminated at twilight overlooking an infinity pool',
    spanClass: 'lg:col-span-7',
    sectorTag: 'Stays & Destinations',
  },
  {
    id: 'restaurant-fb',
    number: '02',
    title: 'Restaurant & F&B Promotion',
    shortTitle: 'Restaurant Marketing',
    summary:
      'Customer engagement campaigns, dining privilege offers, and loyalty initiatives that encourage more table visits.',
    description:
      'From flagship fine-dining venues to contemporary cafes, our food and beverage promotions position your culinary identity in front of high-value local diners.',
    deliverables: [
      'Restaurant promotional programmes',
      'Dining privilege offers',
      'Food and beverage loyalty programmes',
      'Customer acquisition campaigns',
      'Special dining experiences',
    ],
    image: MEDIA.fineDining,
    imageAlt: 'Contemporary fine-dining restaurant with warm brushed gold lighting',
    spanClass: 'lg:col-span-5',
    sectorTag: 'Culinary & Dining',
  },
  {
    id: 'privilege-cards',
    number: '03',
    title: 'Privilege & Membership Cards',
    shortTitle: 'Privilege Cards',
    summary:
      'Exclusive membership benefits and curated offers that connect discerning customers with participating hospitality brands.',
    description:
      'We architect end-to-end membership ecosystems and bespoke privilege card programmes that deliver tangible value to members while driving repeat visits to partners.',
    deliverables: [
      'Exclusive membership programmes',
      'Hotel privilege cards',
      'Restaurant discount benefits',
      'Membership offer catalogues',
      'Customer loyalty initiatives',
    ],
    image: MEDIA.privilegeCard,
    imageAlt: 'Matte obsidian-navy metal privilege card with brushed champagne-gold border accents',
    spanClass: 'lg:col-span-5',
    sectorTag: 'Customer Loyalty',
  },
  {
    id: 'events-conferences',
    number: '04',
    title: 'Events & Conference Promotion',
    shortTitle: 'Event Management',
    summary:
      'Promotional support for corporate events, celebrations, conferences, and curated group hospitality experiences.',
    description:
      'We help banquet halls, clubs, and business hotels maximize venue occupancy through focused promotional outreach for conferences, weddings, and private gatherings.',
    deliverables: [
      'Corporate event promotion',
      'Conference marketing',
      'Business gathering coordination',
      'Group booking promotion',
      'Event-related hospitality partnerships',
    ],
    image: MEDIA.corporateEvents,
    imageAlt: 'Grand hotel banquet and conference hall with soaring illuminated ceiling ribs',
    spanClass: 'lg:col-span-7',
    sectorTag: 'Venues & Gatherings',
  },
  {
    id: 'lifestyle-entertainment',
    number: '05',
    title: 'Lifestyle & Entertainment Promotion',
    shortTitle: 'Lifestyle Promotion',
    summary:
      'Marketing programmes for salons, spas, gyms, water parks, amusement parks, and multiplex entertainment venues.',
    description:
      'Beyond hotels and dining, we connect wellness sanctuaries, fitness clubs, and family entertainment destinations with new members seeking memorable experiences.',
    deliverables: [
      'Salon and spa promotions',
      'Gym membership campaigns',
      'Water park promotions',
      'Amusement park marketing',
      'Multiplex and entertainment promotions',
    ],
    image: MEDIA.spaLifestyle,
    imageAlt: 'Dark slate indoor luxury thermal spa illuminated by subtle champagne-gold light strips',
    spanClass: 'lg:col-span-7',
    sectorTag: 'Wellness & Leisure',
  },
  {
    id: 'direct-marketing',
    number: '06',
    title: 'Direct Marketing & Brand Promotion',
    shortTitle: 'Direct Marketing',
    summary:
      'Personalized relationship-led outreach initiatives that build brand awareness and lasting customer connections.',
    description:
      'Hospitality thrives on human connection. Our direct marketing specialists represent partner venues thoughtfully—presenting offerings clearly through personal engagement.',
    deliverables: [
      'Face-to-face marketing',
      'Business-to-customer engagement',
      'Promotional campaigns',
      'Brand awareness activities',
      'Customer relationship development',
    ],
    spanClass: 'lg:col-span-5',
    sectorTag: 'Personal Outreach',
  },
];

export const VALUES = [
  'Customer Satisfaction',
  'Business Integrity',
  'Innovation & Creativity',
  'Professional Excellence',
  'Long-Term Partnerships',
  'Commitment to Quality',
];

export interface AdvantageItem {
  number: string;
  title: string;
  description: string;
}

export const ADVANTAGES: AdvantageItem[] = [
  {
    number: '01',
    title: 'Customized Solutions',
    description:
      'Every business has different promotional requirements. We develop marketing strategies built around individual business objectives.',
  },
  {
    number: '02',
    title: 'Hospitality Industry Focus',
    description:
      'Our services are specifically designed around the operational rhythm and guest expectations of hotels, resorts, restaurants, and lifestyle venues.',
  },
  {
    number: '03',
    title: 'Customer Loyalty Programmes',
    description:
      'We help brands structure attractive membership and privilege programmes that encourage repeat visits and sustained engagement.',
  },
  {
    number: '04',
    title: 'Relationship-Based Marketing',
    description:
      'We emphasize direct communication and thoughtful representation, building dependable relationships with both business partners and guests.',
  },
  {
    number: '05',
    title: 'Strategic Brand Promotion',
    description:
      'We communicate your venue’s facilities, dining atmosphere, and curated privileges clearly to audiences that value quality experiences.',
  },
  {
    number: '06',
    title: 'Dedicated Support',
    description:
      'Our team works alongside business partners throughout each campaign to align priorities and support promotional execution.',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const BUSINESS_PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: 'Understanding Your Business',
    description:
      'We study your services, property positioning, target audience, and promotional goals before recommending any programme.',
  },
  {
    number: '02',
    title: 'Developing the Strategy',
    description:
      'We structure a tailored promotional and customer engagement roadmap aligned with your brand standards.',
  },
  {
    number: '03',
    title: 'Campaign Execution',
    description:
      'Our team coordinates marketing activities, privilege offer catalogues, promotional materials, and direct outreach.',
  },
  {
    number: '04',
    title: 'Customer Engagement',
    description:
      'We connect your hospitality venue with prospective guests through relevant, value-driven promotional programmes.',
  },
  {
    number: '05',
    title: 'Review & Improvement',
    description:
      'We review campaign participation alongside your team and refine messaging to strengthen ongoing engagement.',
  },
];

export const MEMBER_JOURNEY: ProcessStep[] = [
  {
    number: '01',
    title: 'Explore Membership Benefits',
    description:
      'Discover available Smart Deal Dekho membership programmes and participating hospitality partners.',
  },
  {
    number: '02',
    title: 'Choose Your Membership',
    description:
      'Select the privilege card or membership programme that aligns with your dining, travel, or lifestyle preferences.',
  },
  {
    number: '03',
    title: 'Receive Your Benefits',
    description:
      'Gain access to curated offers, dining privileges, and member benefits associated with your chosen tier.',
  },
  {
    number: '04',
    title: 'Visit Partner Locations',
    description:
      'Plan visits across participating hotels, restaurants, resorts, clubs, spas, and entertainment destinations.',
  },
  {
    number: '05',
    title: 'Enjoy Your Experience',
    description:
      'Present your membership card at the venue and redeem eligible benefits according to applicable terms.',
  },
];

export type PartnerFilter = 'all' | 'stay' | 'dining' | 'wellness';

export interface PartnerCategory {
  id: string;
  title: string;
  group: Exclude<PartnerFilter, 'all'>;
  groupLabel: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export const PARTNER_CATEGORIES: PartnerCategory[] = [
  {
    id: 'luxury-hotels',
    title: 'Luxury Hotels',
    group: 'stay',
    groupLabel: 'Stay & Events',
    description: 'City landmarks, boutique hotels, and business properties seeking stronger room and F&B engagement.',
    image: MEDIA.heroResort,
    imageAlt: 'Modern luxury hotel exterior glowing softly at twilight',
  },
  {
    id: 'resorts',
    title: 'Resorts',
    group: 'stay',
    groupLabel: 'Stay & Events',
    description: 'Destination retreats, coastal escapes, and weekend resorts promoting seasonal stays and family experiences.',
  },
  {
    id: 'restaurants-cafes',
    title: 'Restaurants & Cafes',
    group: 'dining',
    groupLabel: 'Dining & Clubs',
    description: 'Fine-dining rooms, specialty kitchens, and lounges cultivating loyal neighborhood and corporate diners.',
    image: MEDIA.fineDining,
    imageAlt: 'Upscale restaurant interior with ambient gold lighting',
  },
  {
    id: 'banquet-halls',
    title: 'Banquet Halls',
    group: 'stay',
    groupLabel: 'Stay & Events',
    description: 'Grand celebration spaces and convention galleries hosting weddings, galas, and business conferences.',
    image: MEDIA.corporateEvents,
    imageAlt: 'Architectural banquet gallery prepared for an evening event',
  },
  {
    id: 'clubs',
    title: 'Clubs',
    group: 'dining',
    groupLabel: 'Dining & Clubs',
    description: 'Private social clubs, sports lounges, and recreational member venues expanding community reach.',
  },
  {
    id: 'water-amusement',
    title: 'Water & Amusement Parks',
    group: 'wellness',
    groupLabel: 'Wellness & Leisure',
    description: 'Family leisure destinations and attraction parks driving seasonal group and weekend footfall.',
  },
  {
    id: 'salons-spas',
    title: 'Salons, Spas & Gyms',
    group: 'wellness',
    groupLabel: 'Wellness & Leisure',
    description: 'Wellness sanctuaries, grooming studios, and fitness clubs building recurring membership habits.',
    image: MEDIA.spaLifestyle,
    imageAlt: 'Serene indoor thermal pool and luxury wellness sanctuary',
  },
  {
    id: 'entertainment',
    title: 'Entertainment Centres',
    group: 'wellness',
    groupLabel: 'Wellness & Leisure',
    description: 'Multiplex cinemas, private screening lounges, and indoor lifestyle hubs elevating repeat visits.',
    image: MEDIA.entertainment,
    imageAlt: 'Luxury private cinema lounge with midnight-navy acoustic panels',
  },
];

export type ClientGroup = 'all' | 'hotels' | 'dining' | 'entertainment';

export interface ClientLogoItem {
  id: string;
  name: string;
  sector: string;
  group: Exclude<ClientGroup, 'all'>;
  logo: string;
  tileBg: string;
  imgClass: string;
}

export const CLIENT_LOGOS: ClientLogoItem[] = [
  {
    id: 'tgb',
    name: 'TGB',
    sector: 'Hotels & Hospitality',
    group: 'hotels',
    logo: '/assets/aistudio/10_78787db8.jpg',
    tileBg: 'bg-white',
    imgClass: 'w-full h-full object-contain p-2',
  },
  {
    id: 'cidade-de-daman',
    name: 'Cidade De Daman Beach Resort',
    sector: 'Beach Resort',
    group: 'hotels',
    logo: '/assets/aistudio/15_5ff114dc.jpg',
    tileBg: 'bg-white',
    imgClass: 'w-full h-full object-contain p-2',
  },
  {
    id: 'gold-beach-resort',
    name: 'The Gold Beach Resort',
    sector: 'Hotels & Resorts',
    group: 'hotels',
    logo: '/assets/aistudio/17_75b76fc4.jpg',
    tileBg: 'bg-white',
    imgClass: 'w-full h-full object-contain p-2',
  },
  {
    id: 'gold-beach-villa',
    name: 'Gold Beach Villa',
    sector: 'Boutique Resort & Villa',
    group: 'hotels',
    logo: '/assets/aistudio/16_48f1b584.jpg',
    tileBg: 'bg-white',
    imgClass: 'w-full h-full object-contain p-2',
  },
  {
    id: 'sea-rock-inn',
    name: 'Sea Rock Inn',
    sector: 'Hotel & Hospitality',
    group: 'hotels',
    logo: '/assets/aistudio/14_12e65fe6.jpg',
    tileBg: 'bg-white',
    imgClass: 'w-full h-full object-contain p-2',
  },
  {
    id: '7-colours',
    name: '7 Colours',
    sector: 'Hospitality & Dining',
    group: 'hotels',
    logo: '/assets/aistudio/1_6024a0c3.jpg',
    tileBg: 'bg-[#192D36]',
    imgClass: 'w-full h-full object-cover',
  },
  {
    id: 'dominos-pizza',
    name: "Domino's Pizza",
    sector: 'Quick Service Dining',
    group: 'dining',
    logo: '/assets/aistudio/CITYPNG.COMDomino039s-Pizza-Brand-Logo-HD-Transparent-Background-1080x1080-1_9bd512c7.png',
    tileBg: 'bg-white',
    imgClass: 'w-full h-full object-contain p-3',
  },
  {
    id: 'subway',
    name: 'Subway',
    sector: 'Quick Service Dining',
    group: 'dining',
    logo: '/assets/aistudio/Subway-Hi-Res-Logo.png_c6887620.png',
    tileBg: 'bg-white',
    imgClass: 'w-full h-full object-contain p-3.5',
  },
  {
    id: 'the-chocolate-room',
    name: 'The Chocolate Room',
    sector: 'Bistro & Cafe',
    group: 'dining',
    logo: '/assets/aistudio/4_26f3483b.jpg',
    tileBg: 'bg-white',
    imgClass: 'w-full h-full object-contain p-2.5',
  },
  {
    id: 'urban-punjab',
    name: 'Urban Punjab',
    sector: 'Family Restaurant',
    group: 'dining',
    logo: '/assets/aistudio/2_df4b9e6a.jpg',
    tileBg: 'bg-[#FCFCFA]',
    imgClass: 'w-full h-full object-contain p-2.5',
  },
  {
    id: 'london-yard-pizza',
    name: 'London Yard Pizza',
    sector: 'Pizza & Dining',
    group: 'dining',
    logo: '/assets/aistudio/3_4ade29ea.jpg',
    tileBg: 'bg-white',
    imgClass: 'w-full h-full object-contain p-2.5',
  },
  {
    id: 'coffee-king',
    name: 'Coffee King',
    sector: 'Cafe & Beverages',
    group: 'dining',
    logo: '/assets/aistudio/5_76e60eec.jpg',
    tileBg: 'bg-white',
    imgClass: 'w-full h-full object-contain p-2.5',
  },
  {
    id: 'mexican-rodeo',
    name: 'Mexican Rodeo',
    sector: 'Specialty Restaurant',
    group: 'dining',
    logo: '/assets/aistudio/6_9d569b41.jpg',
    tileBg: 'bg-[#FCE386]',
    imgClass: 'w-full h-full object-contain p-1',
  },
  {
    id: 'cc-reserve',
    name: 'CC Reserve',
    sector: 'Artisanal Coffee & Kitchen',
    group: 'dining',
    logo: '/assets/aistudio/7_696610f3.jpg',
    tileBg: 'bg-white',
    imgClass: 'w-full h-full object-contain p-2.5',
  },
  {
    id: 'cafe-beats',
    name: 'Café Beats Restaurant',
    sector: 'Cafe & Restaurant',
    group: 'dining',
    logo: '/assets/aistudio/8_c6d7b7ac.jpg',
    tileBg: 'bg-black',
    imgClass: 'w-full h-full object-contain p-2',
  },
  {
    id: 'us-pizza',
    name: 'U.S. Pizza',
    sector: 'Pizza & Dining',
    group: 'dining',
    logo: '/assets/aistudio/9_9a4819a1.jpg',
    tileBg: 'bg-[#DC1E28]',
    imgClass: 'w-full h-full object-cover',
  },
  {
    id: 'ny-pizza',
    name: 'N.Y. Pizza',
    sector: 'Pizza & Dining',
    group: 'dining',
    logo: '/assets/aistudio/12_0c123b61.jpg',
    tileBg: 'bg-white',
    imgClass: 'w-full h-full object-contain p-1.5',
  },
  {
    id: 'dosa-charcoal',
    name: 'Dosa Charcoal',
    sector: 'The Garden Restaurant',
    group: 'dining',
    logo: '/assets/aistudio/13_e33c65d5.jpg',
    tileBg: 'bg-white',
    imgClass: 'w-full h-full object-contain p-2.5',
  },
  {
    id: 'jungle-restaurant',
    name: 'Jungle',
    sector: 'Themed Restaurant',
    group: 'dining',
    logo: '/assets/aistudio/11_a0e679e5.jpg',
    tileBg: 'bg-[#1D3B1D]',
    imgClass: 'w-full h-full object-cover object-[50%_38%]',
  },
  {
    id: 'woop',
    name: 'WOOP!',
    sector: 'Entertainment Centre',
    group: 'entertainment',
    logo: '/assets/aistudio/images-1_e7b2bd75.png',
    tileBg: 'bg-white',
    imgClass: 'w-full h-full object-contain p-2.5',
  },
  {
    id: 're-bounce',
    name: 'Re Bounce',
    sector: 'Entertainment & Trampoline Park',
    group: 'entertainment',
    logo: '/assets/aistudio/images_271c8450.jpeg',
    tileBg: 'bg-[#201F4D]',
    imgClass: 'w-full h-full object-contain p-2',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  label: string;
  focus: string;
  note: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'bhavesh-patel',
    name: 'Bhavesh Patel',
    initials: 'BP',
    label: 'Privilege Card Member',
    focus: 'Hospitality & Dining Privileges',
    note: 'Smart Deal Dekho member exploring curated hotel stays, dining experiences, and seasonal hospitality privileges across participating partner venues.',
  },
  {
    id: 'hitesh-ghandhi',
    name: 'Hitesh Ghandhi',
    initials: 'HG',
    label: 'Privilege Card Member',
    focus: 'Hotel & Lifestyle Offers',
    note: 'Smart Deal Dekho member connecting with partner hotels, restaurants, and lifestyle destinations through dedicated membership benefits.',
  },
  {
    id: 'bawna-seth',
    name: 'Bawna Seth',
    initials: 'BS',
    label: 'Privilege Card Member',
    focus: 'Family Dining & Leisure',
    note: 'Smart Deal Dekho member enjoying privilege offers tailored for family dining, resort getaways, and entertainment outings.',
  },
  {
    id: 'shams-pawel',
    name: 'Shams W. Pawel',
    initials: 'SP',
    label: 'Privilege Card Member',
    focus: 'Curated Partner Experiences',
    note: 'Smart Deal Dekho member participating in exclusive hospitality and wellness privileges across the partner network.',
  },
];

export const BUSINESS_CATEGORIES = [
  'Luxury Hotel / Resort',
  'Restaurant / Cafe',
  'Club / Banquet Hall',
  'Water Park / Amusement Park',
  'Salon / Spa / Gym',
  'Multiplex / Entertainment Centre',
  'Corporate / Event Venue',
  'Other Hospitality Business',
];

export const SERVICE_OPTIONS = [
  'Hotel & Resort Marketing',
  'Restaurant & F&B Promotion',
  'Privilege & Membership Cards',
  'Events & Conference Promotion',
  'Direct Marketing',
  'Lifestyle & Entertainment Promotion',
];

export const CONTACT_INFO = {
  company: 'Smart Deal Dekho Pvt. Ltd.',
  website: 'https://www.smartdealdekho.com',
  email: 'info@smartdealdekho.com',
  phoneDisplay: '+91 91572 86641',
  phoneHref: 'tel:+919157286641',
  whatsappDisplay: '+91 97231 72366',
  whatsappHref:
    'https://wa.me/919723172366?text=Hello%20Smart%20Deal%20Dekho%2C%20I%20would%20like%20to%20discuss%20hospitality%20marketing%20and%20partnership%20solutions.',
  address:
    'A-307, Fortune Mall, Pal Adajan, Near Galaxy Circle, Surat, Gujarat, India.',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Fortune+Mall+Pal+Adajan+Galaxy+Circle+Surat+Gujarat+India',
};
