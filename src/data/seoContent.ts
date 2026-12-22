import { MEDIA } from './siteData';
import type { PagePath } from '../lib/router';

export interface ServiceLandingContent {
  slug: PagePath;
  breadcrumb: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  introParagraphs: string[];
  offeringsTitle: string;
  offerings: { title: string; description: string }[];
  audiencesTitle: string;
  audiences: string[];
  highlights: string[];
  relatedServiceLinks: { label: string; path: PagePath; description: string }[];
  enquiryServiceName: string;
  enquiryCategory: string;
}

export const SERVICE_LANDING_PAGES: Record<string, ServiceLandingContent> = {
  '/hotel-resort-marketing': {
    slug: '/hotel-resort-marketing',
    breadcrumb: 'Hotel & Resort Marketing',
    eyebrow: 'Hotel Marketing Services in India',
    h1: 'Hotel & Resort Marketing Services in India',
    subtitle:
      'Tailored promotional programmes helping luxury hotels, boutique properties, business hotels and holiday resorts strengthen brand visibility and guest engagement.',
    image: MEDIA.heroResort,
    imageAlt: 'Hotel and resort marketing services',
    introParagraphs: [
      'Smart Deal Dekho provides customized hotel and resort marketing solutions to help hospitality businesses improve brand visibility, attract potential guests and strengthen customer relationships.',
      'Our promotional services are designed for luxury hotels, boutique hotels, business hotels, holiday resorts and hospitality groups across Gujarat and India.',
      'Rather than generic advertising, we combine structured promotional offers, direct relationship outreach and curated privilege programmes that reflect the quality of your property.',
    ],
    offeringsTitle: 'What Our Hotel & Resort Marketing Covers',
    offerings: [
      {
        title: 'Hotel Promotional Campaigns',
        description:
          'Structured seasonal and year-round campaigns presenting your rooms, dining venues and banquet facilities to relevant audiences.',
      },
      {
        title: 'Resort Marketing Programmes',
        description:
          'Experience-focused promotion for destination retreats, coastal resorts and weekend getaways targeting families and corporate groups.',
      },
      {
        title: 'Guest Engagement Initiatives',
        description:
          'Privilege benefits and curated stay offers designed to turn first-time guests into returning patrons.',
      },
      {
        title: 'Corporate Hotel Partnerships',
        description:
          'Direct outreach programmes connecting business hotels and conference venues with local companies and organizers.',
      },
    ],
    audiencesTitle: 'Hospitality Properties We Support',
    audiences: [
      'Luxury Hotels & City Landmarks',
      'Boutique Hotels & Heritage Stays',
      'Business & Conference Hotels',
      'Beach & Holiday Resorts',
      'Villas & Destination Retreats',
      'Hospitality Groups & Multi-Property Brands',
    ],
    highlights: [
      'Customized hotel promotion strategies aligned with brand standards',
      'Clear communication of room stays, dining and event offerings',
      'Privilege card integration to encourage repeat visits',
      'Dedicated team coordination from Surat supporting brands across India',
    ],
    relatedServiceLinks: [
      {
        label: 'Restaurant Marketing',
        path: '/restaurant-marketing',
        description: 'Promote on-property dining rooms, cafes and F&B venues.',
      },
      {
        label: 'Privilege Card Programmes',
        path: '/privilege-card-programmes',
        description: 'Create curated hotel and dining membership benefits.',
      },
      {
        label: 'Customer Loyalty Programmes',
        path: '/customer-loyalty-programmes',
        description: 'Build repeat guest engagement and lasting relationships.',
      },
    ],
    enquiryServiceName: 'Hotel & Resort Marketing',
    enquiryCategory: 'Luxury Hotel / Resort',
  },
  '/restaurant-marketing': {
    slug: '/restaurant-marketing',
    breadcrumb: 'Restaurant Marketing',
    eyebrow: 'Restaurant Marketing Services',
    h1: 'Restaurant Marketing & Promotion Services',
    subtitle:
      'Dining promotions, customer engagement campaigns and privilege offers helping restaurants, cafes and culinary brands welcome more diners.',
    image: MEDIA.fineDining,
    imageAlt: 'Restaurant marketing and customer promotion',
    introParagraphs: [
      'Smart Deal Dekho helps restaurants, cafes and dining establishments connect with potential customers through customized promotional campaigns, dining privileges and customer loyalty initiatives.',
      'Our restaurant marketing solutions focus on improving brand awareness, customer engagement and repeat visits while preserving your culinary positioning.',
      'Whether you operate a fine-dining destination, family restaurant, specialty kitchen, quick-service outlet or café, our team structures practical promotional programmes suited to your venue.',
    ],
    offeringsTitle: 'Restaurant & F&B Promotional Solutions',
    offerings: [
      {
        title: 'Restaurant Promotional Programmes',
        description:
          'Targeted local outreach and promotional visibility helping new diners discover your menu and ambiance.',
      },
      {
        title: 'Dining Privilege Offers',
        description:
          'Curated dining offers integrated into hospitality membership catalogues that encourage weekday and family visits.',
      },
      {
        title: 'F&B Loyalty Programmes',
        description:
          'Membership structures that give diners compelling reasons to revisit and recommend your restaurant.',
      },
      {
        title: 'Special Dining Experiences',
        description:
          'Promotional support for seasonal menus, festive celebrations and group dining bookings.',
      },
    ],
    audiencesTitle: 'Dining Venues We Work With',
    audiences: [
      'Fine-Dining Restaurants',
      'Family & Multi-Cuisine Restaurants',
      'Cafes & Dessert Bistros',
      'Quick Service & Pizza Brands',
      'Themed Restaurants & Lounges',
      'Hotel Restaurants & Banquets',
    ],
    highlights: [
      'Structured dining privilege offers tailored to your average order profile',
      'Relationship-led promotion that strengthens neighborhood awareness',
      'Coordinated presentation within Smart Deal Dekho member networks',
      'Honest partnership terms without unrealistic volume promises',
    ],
    relatedServiceLinks: [
      {
        label: 'Hotel & Resort Marketing',
        path: '/hotel-resort-marketing',
        description: 'Integrated promotion for hotels, resorts and stays.',
      },
      {
        label: 'Privilege Card Programmes',
        path: '/privilege-card-programmes',
        description: 'Feature your venue in exclusive membership catalogues.',
      },
      {
        label: 'Customer Loyalty Programmes',
        path: '/customer-loyalty-programmes',
        description: 'Encourage repeat dining visits and brand advocacy.',
      },
    ],
    enquiryServiceName: 'Restaurant & F&B Promotion',
    enquiryCategory: 'Restaurant / Cafe',
  },
  '/privilege-card-programmes': {
    slug: '/privilege-card-programmes',
    breadcrumb: 'Privilege Card Programmes',
    eyebrow: 'Hospitality Privilege Cards',
    h1: 'Hospitality Privilege Cards & Membership Programmes',
    subtitle:
      'Curated membership cards connecting discerning guests with exclusive dining, stay and lifestyle benefits across participating hospitality partners.',
    image: MEDIA.privilegeCard,
    imageAlt: 'Hospitality privilege card membership programme',
    introParagraphs: [
      'Discover hospitality privilege card programmes designed to connect customers with participating hotels, restaurants, resorts and lifestyle destinations.',
      'Smart Deal Dekho helps hospitality businesses develop promotional membership opportunities that provide eligible members with exclusive offers and benefits.',
      'For members, privilege cards simplify discovering trusted hospitality venues. For partner brands, they offer a structured channel to welcome engaged, experience-focused guests.',
    ],
    offeringsTitle: 'Privilege Card Programme Structure',
    offerings: [
      {
        title: 'Hotel Privilege Cards',
        description:
          'Exclusive membership programmes featuring curated stay, dining and venue privileges aligned with your property’s calendar.',
      },
      {
        title: 'Restaurant Discount Benefits',
        description:
          'Clear, transparent dining privileges that incentivize members to explore participating restaurants and cafes.',
      },
      {
        title: 'Membership Offer Catalogues',
        description:
          'Thoughtfully designed promotional materials clearly outlining eligible partner benefits and redemption terms.',
      },
      {
        title: 'Cross-Category Hospitality Access',
        description:
          'Multi-brand connectivity linking stays, dining, wellness spas, clubs and family entertainment centres.',
      },
    ],
    audiencesTitle: 'Ideal For Partners Offering',
    audiences: [
      'Hotel Stays & Weekend Packages',
      'Restaurant & Café Dining',
      'Resort Day-Out & Leisure Access',
      'Salon, Spa & Fitness Memberships',
      'Clubs & Recreational Venues',
      'Entertainment & Trampoline Parks',
    ],
    highlights: [
      'Clear benefit presentation and transparent redemption guidelines',
      'Direct marketing outreach introducing members to participating brands',
      'Designed to protect partner brand image and pricing integrity',
      'Flexible structure tailored to individual property objectives',
    ],
    relatedServiceLinks: [
      {
        label: 'Customer Loyalty Programmes',
        path: '/customer-loyalty-programmes',
        description: 'Build sustained engagement beyond initial visits.',
      },
      {
        label: 'Hotel & Resort Marketing',
        path: '/hotel-resort-marketing',
        description: 'Strategic promotion for hotels and holiday resorts.',
      },
      {
        label: 'Restaurant Marketing',
        path: '/restaurant-marketing',
        description: 'Connect dining brands with engaged local customers.',
      },
    ],
    enquiryServiceName: 'Privilege & Membership Cards',
    enquiryCategory: 'Luxury Hotel / Resort',
  },
  '/customer-loyalty-programmes': {
    slug: '/customer-loyalty-programmes',
    breadcrumb: 'Customer Loyalty Programmes',
    eyebrow: 'Hospitality Loyalty Solutions',
    h1: 'Customer Loyalty & Engagement Solutions for Hospitality Businesses',
    subtitle:
      'Relationship-led loyalty marketing helping hotels, resorts, restaurants and lifestyle brands encourage repeat visits and long-term trust.',
    image: MEDIA.spaLifestyle,
    imageAlt: 'Customer loyalty and engagement solutions for hospitality venues',
    introParagraphs: [
      'Building customer relationships is essential for hospitality businesses. Smart Deal Dekho offers customer engagement and loyalty marketing solutions that help businesses encourage repeat visits and develop long-term customer relationships.',
      'In a competitive market where guests have abundant choices, consistent engagement after the first visit makes a meaningful difference in how a brand is remembered.',
      'We work closely with hospitality teams to design structured membership experiences, clear promotional value and thoughtful follow-through that turn occasional visitors into loyal advocates.',
    ],
    offeringsTitle: 'Core Loyalty & Engagement Components',
    offerings: [
      {
        title: 'Hospitality Loyalty Programmes',
        description:
          'Tailored member benefit frameworks aligned with your guest profile, visit cadence and service mix.',
      },
      {
        title: 'Hotel Loyalty Marketing',
        description:
          'Initiatives encouraging returning corporate travelers, families and event hosts to choose your property again.',
      },
      {
        title: 'Restaurant Loyalty Programmes',
        description:
          'Dining reward structures and privilege access motivating guests to visit regularly across occasions.',
      },
      {
        title: 'Ongoing Engagement & Review',
        description:
          'Regular collaboration with your management team to review participation and refine member communication.',
      },
    ],
    audiencesTitle: 'Sectors Benefiting From Loyalty Marketing',
    audiences: [
      'Hotels & Destination Resorts',
      'Restaurants & Specialty Cafes',
      'Clubs & Banquet Halls',
      'Salons, Spas & Gyms',
      'Water & Amusement Parks',
      'Multiplex & Family Entertainment Centres',
    ],
    highlights: [
      'Focus on meaningful guest relationships instead of one-time discounting',
      'Clear alignment between marketing promises and on-ground venue service',
      'Supports multi-visit habits across dining, leisure and celebrations',
      'Dedicated partnership team based in Surat serving brands across India',
    ],
    relatedServiceLinks: [
      {
        label: 'Privilege Card Programmes',
        path: '/privilege-card-programmes',
        description: 'Deliver loyalty value through structured membership cards.',
      },
      {
        label: 'Hotel & Resort Marketing',
        path: '/hotel-resort-marketing',
        description: 'Grow visibility for stays, retreats and banquets.',
      },
      {
        label: 'Restaurant Marketing',
        path: '/restaurant-marketing',
        description: 'Increase local awareness and dining engagement.',
      },
    ],
    enquiryServiceName: 'Privilege & Membership Cards',
    enquiryCategory: 'Other Hospitality Business',
  },
};
