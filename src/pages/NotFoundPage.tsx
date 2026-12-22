import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MEDIA } from '../data/siteData';
import { useRouter } from '../lib/router';

export function NotFoundPage() {
  const { navigate } = useRouter();

  return (
    <>
      <PageHeader
        breadcrumb="404 Not Found"
        eyebrow="Page Unavailable"
        title="We Could Not Find That Page"
        description="The address you opened may have moved or no longer exists. Use the links below to continue exploring Smart Deal Dekho."
        image={MEDIA.heroResort}
        imageAlt="Hospitality marketing and promotional solutions in India"
      />

      <section className="bg-white text-[#252525] py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <p className="font-display text-6xl font-medium text-[#AB6034] mb-4">
            404
          </p>
          <p className="text-base leading-[1.75] text-[#525C68] max-w-xl mx-auto mb-10">
            Visit our homepage, browse our hospitality marketing services, read
            the latest industry guides or contact our team directly in Surat.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#8D2363] hover:bg-[#0C0B0B] transition-colors rounded-[2px] cursor-pointer"
            >
              <span>Go to Homepage</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/our-services')}
              className="px-6 py-3 text-sm font-medium text-[#8D2363] border border-[#DFDCD4] hover:border-[#AB6034] transition-colors rounded-[2px] cursor-pointer"
            >
              Our Services
            </button>
            <button
              type="button"
              onClick={() => navigate('/our-clients')}
              className="px-6 py-3 text-sm font-medium text-[#8D2363] border border-[#DFDCD4] hover:border-[#AB6034] transition-colors rounded-[2px] cursor-pointer"
            >
              Our Clients
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact-us')}
              className="px-6 py-3 text-sm font-medium text-[#8D2363] border border-[#DFDCD4] hover:border-[#AB6034] transition-colors rounded-[2px] cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
