import { ArrowRight, Check } from 'lucide-react';
import { CtaBand } from '../components/CtaBand';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { type ServiceLandingContent } from '../data/seoContent';
import { useRouter } from '../lib/router';

interface ServiceLandingPageProps {
  content: ServiceLandingContent;
}

export function ServiceLandingPage({ content }: ServiceLandingPageProps) {
  const { navigate } = useRouter();

  return (
    <>
      <PageHeader
        breadcrumb={content.breadcrumb}
        eyebrow={content.eyebrow}
        title={content.h1}
        description={content.subtitle}
        image={content.image}
        imageAlt={content.imageAlt}
      />

      {/* Intro + Image Overview */}
      <section className="bg-white text-[#252525] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0C0B0B] mb-3">
              Smart Deal Dekho Solutions
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-3xl sm:text-[2.2rem] font-medium leading-[1.2] text-[#8D2363] mb-5"
            >
              {content.h1}
            </h2>
            <div className="w-12 h-[2px] bg-[#AB6034] mb-6" aria-hidden="true" />
            <div className="space-y-4 text-[15px] leading-[1.78] text-[#4B5563] mb-8">
              {content.introParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  navigate('/contact-us', {
                    category: content.enquiryCategory,
                    service: content.enquiryServiceName,
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#8D2363] hover:bg-[#0C0B0B] transition-colors rounded-[2px] cursor-pointer"
              >
                <span>Get a Business Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/our-services')}
                className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium text-[#8D2363] border border-[#DFDCD4] hover:border-[#AB6034] transition-colors rounded-[2px] cursor-pointer"
              >
                All Services
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[#E7E4DC]">
              <SafeImage
                src={content.image}
                alt={content.imageAlt}
                width={800}
                height={600}
                fallbackTitle={content.breadcrumb}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Offerings Grid */}
      <section className="bg-[#F7F7F5] text-[#252525] py-20 lg:py-24 border-t border-[#E7E4DC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0C0B0B] mb-2">
              Service Scope
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#8D2363]">
              {content.offeringsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {content.offerings.map((item, idx) => (
              <div
                key={item.title}
                className="bg-white border border-[#E6E3DC] rounded-[2px] p-7 sm:p-8 flex flex-col"
              >
                <span className="font-display text-xl font-medium text-[#AB6034] mb-3 block">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-[1.35rem] font-medium text-[#8D2363] mb-2.5">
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

      {/* Audiences & Highlights */}
      <section className="bg-white text-[#252525] py-20 lg:py-24 border-t border-[#E7E4DC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0C0B0B] mb-2">
              Ideal Partners
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#8D2363] mb-6">
              {content.audiencesTitle}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {content.audiences.map((audience) => (
                <li
                  key={audience}
                  className="bg-[#F7F7F5] border border-[#E7E4DC] rounded-[2px] px-4 py-3.5 text-sm font-medium text-[#374151] flex items-start gap-2.5"
                >
                  <Check
                    className="w-4 h-4 text-[#AB6034] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{audience}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0C0B0B] mb-2">
              Our Approach
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#8D2363] mb-6">
              Why Hospitality Brands Partner With Us
            </h2>
            <ul className="space-y-4">
              {content.highlights.map((point) => (
                <li
                  key={point}
                  className="pb-4 border-b border-[#ECE9E2] text-[15px] leading-[1.68] text-[#4B5563] flex items-start gap-3"
                >
                  <Check
                    className="w-4 h-4 text-[#8D2363] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related Services Internal Linking */}
      <section className="bg-[#F7F7F5] text-[#252525] py-16 lg:py-20 border-t border-[#E7E4DC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#0C0B0B] mb-2">
            Explore Related Solutions
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#8D2363] mb-8">
            Other Hospitality Marketing Programmes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.relatedServiceLinks.map((link) => (
              <button
                key={link.path}
                type="button"
                onClick={() => navigate(link.path)}
                className="text-left bg-white border border-[#E6E3DC] hover:border-[#AB6034] rounded-[2px] p-6 transition-colors flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <h3 className="font-display text-xl font-medium text-[#8D2363] group-hover:text-[#0C0B0B] transition-colors mb-2">
                    {link.label}
                  </h3>
                  <p className="text-sm leading-[1.65] text-[#525C68]">
                    {link.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#8D2363] group-hover:text-[#0C0B0B] transition-colors">
                  <span>Explore service</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        primaryLabel="Get a Business Consultation"
        secondaryLabel="View Our Clients"
        secondaryPath="/our-clients"
      />
    </>
  );
}
