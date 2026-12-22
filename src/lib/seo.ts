export const SITE_URL = 'https://smartdealdekho.com';

export interface RouteSeoMeta {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  breadcrumbLabel?: string;
  serviceType?: string;
  isContactPage?: boolean;
  isNotFound?: boolean;
}

export const SEO_META: Record<string, RouteSeoMeta> = {
  '/': {
    title: 'Smart Deal Dekho | Hospitality Marketing Company in India',
    description:
      'Discover Smart Deal Dekho, your partner for hospitality marketing, hotel promotion, restaurant marketing and customer loyalty solutions across India.',
    keywords:
      'Hospitality Marketing Company in India, Hospitality Promotion, Marketing Solutions, Hotel Marketing, Restaurant Promotion, Hospitality Privilege Cards, Customer Loyalty Programmes',
    canonicalPath: '/',
    ogType: 'website',
  },
  '/about-us': {
    title: 'About Smart Deal Dekho | Hospitality Marketing Experts',
    description:
      'Learn about Smart Deal Dekho and our approach to hospitality marketing, customer engagement, promotional campaigns and business partnerships.',
    keywords:
      'Smart Deal Dekho Company, Hospitality Marketing Agency, Company Profile, Hospitality Marketing Company in Surat',
    canonicalPath: '/about-us/',
    breadcrumbLabel: 'About Us',
  },
  '/our-services': {
    title: 'Hospitality Marketing Services | Smart Deal Dekho',
    description:
      'Explore hotel marketing, resort promotion, restaurant marketing, privilege cards, customer loyalty programmes and brand promotion services.',
    keywords:
      'Hospitality Marketing Services, Hotel Promotion, Restaurant Marketing, Hospitality Brand Promotion, Hospitality Business Development',
    canonicalPath: '/our-services/',
    breadcrumbLabel: 'Our Services',
    serviceType: 'Hospitality Marketing Services',
  },
  '/hotel-resort-marketing': {
    title: 'Hotel & Resort Marketing Services in India | Smart Deal Dekho',
    description:
      'Customized hotel and resort marketing solutions in India to boost brand visibility, attract guests and build lasting hospitality relationships.',
    keywords:
      'Hotel Marketing Company, Hotel Promotion Services, Resort Marketing Company India, Hotel Advertising Solutions, Hotel Customer Engagement, Hotel Marketing Company in Gujarat',
    canonicalPath: '/hotel-resort-marketing/',
    breadcrumbLabel: 'Hotel & Resort Marketing',
    serviceType: 'Hotel & Resort Marketing Services',
  },
  '/restaurant-marketing': {
    title: 'Restaurant Marketing & Promotion Services | Smart Deal Dekho',
    description:
      'Restaurant marketing, dining privilege offers and customer loyalty solutions designed to increase awareness and repeat visits across India.',
    keywords:
      'Restaurant Marketing Company, Restaurant Promotion Services, Restaurant Customer Loyalty, Restaurant Marketing Agency India, Dining Privilege Offers, Restaurant Marketing Agency in Surat',
    canonicalPath: '/restaurant-marketing/',
    breadcrumbLabel: 'Restaurant Marketing',
    serviceType: 'Restaurant Marketing & Promotion Services',
  },
  '/privilege-card-programmes': {
    title: 'Hospitality Privilege Cards & Membership | Smart Deal Dekho',
    description:
      'Explore hospitality privilege cards and membership programmes connecting guests with participating hotels, resorts, restaurants and lifestyle venues.',
    keywords:
      'Hospitality Privilege Cards, Hotel Membership Cards, Restaurant Discount Cards, Hospitality Membership Programmes, Exclusive Dining Privileges',
    canonicalPath: '/privilege-card-programmes/',
    breadcrumbLabel: 'Privilege Card Programmes',
    serviceType: 'Hospitality Privilege Card Programmes',
  },
  '/customer-loyalty-programmes': {
    title: 'Customer Loyalty Programmes for Hospitality | Smart Deal Dekho',
    description:
      'Customer engagement and loyalty marketing solutions helping hotels, resorts and restaurants encourage repeat visits and long-term relationships.',
    keywords:
      'Hospitality Loyalty Programmes, Customer Loyalty Solutions, Hotel Loyalty Marketing, Restaurant Loyalty Programmes, Customer Engagement Marketing',
    canonicalPath: '/customer-loyalty-programmes/',
    breadcrumbLabel: 'Customer Loyalty Programmes',
    serviceType: 'Customer Loyalty & Engagement Solutions',
  },
  '/why-choose-us': {
    title: 'Why Choose Smart Deal Dekho | Marketing Solutions',
    description:
      'Discover customized hospitality marketing solutions designed to improve brand visibility, customer engagement and business relationships.',
    keywords:
      'Hospitality Marketing Solutions, Customized Hospitality Marketing, Brand Visibility, Customer Engagement',
    canonicalPath: '/why-choose-us/',
    breadcrumbLabel: 'Why Choose Us',
  },
  '/how-it-works': {
    title: 'How Our Hospitality Privilege Programme Works',
    description:
      'Learn how Smart Deal Dekho connects customers with hospitality brands through membership benefits and promotional programmes.',
    keywords:
      'Hospitality Privilege Programme, How Privilege Cards Work, Membership Benefits, Partner Onboarding',
    canonicalPath: '/how-it-works/',
    breadcrumbLabel: 'How It Works',
  },
  '/our-clients': {
    title: 'Our Hospitality Partners | Smart Deal Dekho',
    description:
      'Explore the hospitality and lifestyle businesses partnering with Smart Deal Dekho for marketing and promotional solutions.',
    keywords:
      'Hospitality Business Partners, Hotel Partners, Restaurant Partners, Smart Deal Dekho Clients',
    canonicalPath: '/our-clients/',
    breadcrumbLabel: 'Our Clients',
  },
  '/testimonials': {
    title: 'Customer Reviews | Smart Deal Dekho',
    description:
      "Read customer feedback and experiences with Smart Deal Dekho's hospitality promotions and membership programmes.",
    keywords:
      'Smart Deal Dekho Reviews, Privilege Card Members, Hospitality Marketing Testimonials',
    canonicalPath: '/testimonials/',
    breadcrumbLabel: 'Testimonials',
  },
  '/contact-us': {
    title: 'Contact Smart Deal Dekho | Hospitality Marketing India',
    description:
      'Contact Smart Deal Dekho for hotel marketing, restaurant promotion, hospitality partnerships and customer loyalty solutions.',
    keywords:
      'Hospitality Marketing Company Contact, Marketing Consultation, Business Enquiry, Smart Deal Dekho Surat',
    canonicalPath: '/contact-us/',
    breadcrumbLabel: 'Contact Us',
    isContactPage: true,
  },
  '/404': {
    title: 'Page Not Found | Smart Deal Dekho',
    description:
      'The page you requested could not be found. Explore Smart Deal Dekho hospitality marketing, privilege cards and contact options.',
    keywords: 'Smart Deal Dekho, Hospitality Marketing Company in India',
    canonicalPath: '/',
    isNotFound: true,
  },
};

function upsertMetaTag(
  selector: string,
  attributes: Record<string, string>,
  content: string,
) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attributes).forEach(([k, v]) => el!.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function buildRouteJsonLd(meta: RouteSeoMeta) {
  if (meta.isNotFound) return null;

  const pageUrl = `${SITE_URL}${meta.canonicalPath}`;
  const graph: Record<string, unknown>[] = [];

  if (meta.breadcrumbLabel) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: meta.breadcrumbLabel,
          item: pageUrl,
        },
      ],
    });
  }

  if (meta.serviceType) {
    graph.push({
      '@type': 'Service',
      name: meta.serviceType,
      serviceType: meta.serviceType,
      description: meta.description,
      url: pageUrl,
      provider: {
        '@id': `${SITE_URL}/#organization`,
      },
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
    });
  }

  if (meta.isContactPage) {
    graph.push({
      '@type': 'ContactPage',
      name: meta.title,
      description: meta.description,
      url: pageUrl,
      mainEntity: {
        '@id': `${SITE_URL}/#localbusiness`,
      },
    });
  }

  if (graph.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function applyRouteSeo(routeKey: string) {
  const meta = SEO_META[routeKey] || SEO_META['/404'];
  const canonicalUrl = `${SITE_URL}${meta.canonicalPath}`;

  document.title = meta.title;

  upsertMetaTag('meta[name="description"]', { name: 'description' }, meta.description);
  upsertMetaTag('meta[name="keywords"]', { name: 'keywords' }, meta.keywords);
  upsertMetaTag(
    'meta[name="robots"]',
    { name: 'robots' },
    meta.isNotFound ? 'noindex, follow' : 'index, follow',
  );
  upsertLinkTag('canonical', canonicalUrl);

  upsertMetaTag('meta[property="og:title"]', { property: 'og:title' }, meta.title);
  upsertMetaTag(
    'meta[property="og:description"]',
    { property: 'og:description' },
    meta.description,
  );
  upsertMetaTag('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
  upsertMetaTag(
    'meta[property="og:type"]',
    { property: 'og:type' },
    meta.ogType || 'website',
  );

  upsertMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }, meta.title);
  upsertMetaTag(
    'meta[name="twitter:description"]',
    { name: 'twitter:description' },
    meta.description,
  );

  const existingScript = document.getElementById('route-jsonld');
  const structuredData = buildRouteJsonLd(meta);
  if (structuredData) {
    const script = existingScript || document.createElement('script');
    script.id = 'route-jsonld';
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(structuredData);
    if (!existingScript) {
      document.head.appendChild(script);
    }
  } else if (existingScript) {
    existingScript.remove();
  }
}
