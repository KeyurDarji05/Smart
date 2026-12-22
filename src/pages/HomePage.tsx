import { ArrowRight, Check } from 'lucide-react';
import { CtaBand } from '../components/CtaBand';
import { HeroSection } from '../components/HeroSection';
import { SafeImage } from '../components/SafeImage';
import {
  ADVANTAGES,
  CLIENT_LOGOS,
  MEDIA,
  SERVICES,
  TESTIMONIALS,
} from '../data/siteData';
import { type PagePath, useRouter } from '../lib/router';

const HOMEPAGE_SERVICE_LINKS: { label: string; path: PagePath }[] = [
  { label: 'Hotel and resort marketing', path: '/hotel-resort-marketing' },
  { label: 'Restaurant and cafe promotion', path: '/restaurant-marketing' },
  {
    label: 'Hospitality privilege card programmes',
    path: '/privilege-card-programmes',
  },
  {
    label: 'Customer loyalty marketing',
    path: '/customer-loyalty-programmes',
  },
  { label: 'Direct marketing and brand promotion', path: '/our-services' },
  { label: 'Events and hospitality partnerships', path: '/our-services' },
  { label: 'Lifestyle and entertainment marketing', path: '/our-services' },
];

const FEATURED_SERVICE_ROUTES: Partial<Record<string, PagePath>> = {
  'hotel-resort': '/hotel-resort-marketing',
  'restaurant-fb': '/restaurant-marketing',
  'privilege-cards': '/privilege-card-programmes',
};

export function HomePage() {
  const { navigate } = useRouter();

  const featuredServices = SERVICES.slice(0, 3);
  const featuredAdvantages = ADVANTAGES.slice(0, 3);
  const featuredClients = CLIENT_LOGOS.slice(0, 8);
  const featuredTestimonials = TESTIMONIALS.slice(0, 2);

  return (
    <>
      <HeroSection
        onPartnerClick={() => navigate('/contact-us')}
        onExploreServices={() => navigate('/our-services')}
      />

      {/* Welcome / SEO Introduction */}
      <section className="bg-white text-[#252525] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0C0B0B] mb-3">
              Welcome to Smart Deal Dekho
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-3xl sm:text-[2.35rem] font-medium leading-[1.18] text-[#8D2363] mb-5"
            >
              Helping Hospitality Businesses Grow
            </h2>
            <div className="w-12 h-[2px] bg-[#AB6034] mb-6" aria-hidden="true" />
            <p className="text-[15px] sm:text-base leading-[1.75] text-[#4B5563] mb-4">
              Smart Deal Dekho provides hospitality marketing and promotional
              solutions for hotels, resorts, restaurants, cafes, clubs and
              lifestyle businesses across India. We help hospitality brands
              improve market visibility, connect with potential customers and
              develop customer engagement through customized promotional
              campaigns, privilege card programmes and loyalty marketing
              solutions.
            </p>
            <p className="text-[15px] leading-[1.75] text-[#525C68] mb-4">
              We understand the competitive nature of the hospitality industry.
              Our promotional strategies are designed to help businesses reach
              relevant audiences, increase brand awareness and encourage
              customer engagement.
            </p>
            <p className="text-[15px] leading-[1.75] text-[#525C68] mb-8">
              Our hospitality marketing services focus on building valuable
              business partnerships, improving customer experiences and
              supporting sustainable brand development.
            </p>
            <button
              type="button"
              onClick={() => navigate('/about-us')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#8D2363] border-b-2 border-[#AB6034] pb-1 hover:text-[#0C0B0B] transition-colors cursor-pointer"
            >
              <span>Know More About Us</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[#E7E4DC]">
              <SafeImage
                src={MEDIA.corporateEvents}
                alt="Hospitality event and conference promotion"
                width={800}
                height={600}
                fallbackTitle="Smart Deal Dekho"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Hospitality Marketing Services */}
      <section className="bg-[#F7F7F5] text-[#252525] py-20 lg:py-24 border-t border-[#E7E4DC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0C0B0B] mb-2">
                Our Services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#8D2363]">
                Our Hospitality Marketing Services
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/our-services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#8D2363] hover:text-[#0C0B0B] transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-10">
            {featuredServices.map((service) => {
              const targetPath =
                FEATURED_SERVICE_ROUTES[service.id] || '/our-services';
              return (
                <article
                  key={service.id}
                  className="group bg-white border border-[#E6E3DC] hover:border-[#AB6034] rounded-[2px] overflow-hidden flex flex-col transition-colors"
                >
                  {service.image && (
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#F0EDE6]">
                      <SafeImage
                        src={service.image}
                        alt={service.imageAlt || service.title}
                        width={640}
                        height={400}
                        fallbackTitle={service.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-xl font-medium text-[#8D2363] mb-2.5">
                        {service.title}
                      </h3>
                      <p className="text-sm leading-[1.68] text-[#525C68] mb-5">
                        {service.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate(targetPath)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#8D2363] hover:text-[#0C0B0B] transition-colors cursor-pointer self-start"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Search-friendly service links list */}
          <div className="bg-white border border-[#E6E3DC] rounded-[2px] p-6 sm:p-8">
            <p className="text-sm font-medium text-[#374151] mb-4">
              Smart Deal Dekho offers a full range of hospitality marketing
              services, including:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
              {HOMEPAGE_SERVICE_LINKS.map((item) => (
                <li key={item.label} className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-[#AB6034] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <a
                    href={`#${item.path}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className="text-sm text-[#8D2363] hover:text-[#0C0B0B] hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Why Choose Us Preview */}
      <section className="bg-white text-[#252525] py-20 lg:py-24 border-t border-[#E7E4DC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0C0B0B] mb-2">
                Why Choose Us
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#8D2363]">
                Strategic Hospitality Marketing Built Around You
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-6 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/how-it-works')}
                className="text-sm font-medium text-[#525C68] hover:text-[#8D2363] transition-colors cursor-pointer"
              >
                How It Works
              </button>
              <button
                type="button"
                onClick={() => navigate('/why-choose-us')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8D2363] hover:text-[#0C0B0B] transition-colors cursor-pointer"
              >
                <span>All Advantages</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredAdvantages.map((item) => (
              <div
                key={item.number}
                className="pt-6 border-t border-[#DFDCD4]"
              >
                <span className="font-display text-2xl font-medium text-[#AB6034] block mb-3">
                  {item.number}
                </span>
                <h3 className="font-display text-xl font-medium text-[#8D2363] mb-2">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[1.7] text-[#525C68]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Clients Preview */}
      <section className="bg-[#F7F7F5] text-[#252525] py-20 lg:py-24 border-t border-[#E7E4DC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0C0B0B] mb-2">
                Our Clients
              </p>
              <h2 className="font-display text-3xl sm:text-[2.15rem] font-medium text-[#8D2363]">
                Trusted by Hospitality &amp; Dining Brands
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/our-clients')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#8D2363] hover:text-[#0C0B0B] transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>View All {CLIENT_LOGOS.length} Clients</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredClients.map((client) => (
              <button
                key={client.id}
                type="button"
                onClick={() => navigate('/our-clients')}
                className="group bg-white border border-[#E6E3DC] hover:border-[#AB6034] rounded-[2px] overflow-hidden flex flex-col transition-colors cursor-pointer"
              >
                <div
                  className={`aspect-[4/3] w-full overflow-hidden flex items-center justify-center ${client.tileBg}`}
                >
                  <SafeImage
                    src={client.logo}
                    alt={`${client.name} logo`}
                    width={320}
                    height={240}
                    fallbackTitle={client.name}
                    className={`${client.imgClass} transition-transform duration-300 group-hover:scale-[1.04]`}
                  />
                </div>
                <span className="px-4 py-3 border-t border-[#ECE9E2] bg-[#FAF9F6] text-sm font-semibold text-[#8D2363] text-center leading-snug">
                  {client.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="bg-white text-[#252525] py-20 lg:py-24 border-t border-[#E7E4DC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0C0B0B] mb-2">
                Testimonials
              </p>
              <h2 className="font-display text-3xl sm:text-[2.15rem] font-medium text-[#8D2363]">
                Real Experiences. Trusted Relationships.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/testimonials')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#8D2363] hover:text-[#0C0B0B] transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>View All Member Profiles</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {featuredTestimonials.map((item) => (
              <div
                key={item.id}
                className="bg-[#F7F7F5] border border-[#E7E4DC] rounded-[2px] p-8 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-[#0C0B0B] mb-3">
                    {item.focus}
                  </p>
                  <p className="text-[15px] leading-[1.72] text-[#374151]">
                    {item.note}
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-[#E2DFD7] flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 rounded-[2px] bg-[#AB6034] text-white font-display text-xs font-semibold flex items-center justify-center shrink-0"
                  >
                    {item.initials}
                  </span>
                  <div>
                    <p className="font-display text-base font-medium text-[#8D2363]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#6B7480]">{item.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
