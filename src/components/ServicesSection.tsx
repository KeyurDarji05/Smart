import { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteData';
import { type PagePath, useRouter } from '../lib/router';
import { SafeImage } from './SafeImage';

const DEDICATED_SERVICE_PATHS: Partial<Record<string, PagePath>> = {
  'hotel-resort': '/hotel-resort-marketing',
  'restaurant-fb': '/restaurant-marketing',
  'privilege-cards': '/privilege-card-programmes',
};

interface ServicesSectionProps {
  onRequestService: (serviceName: string) => void;
}

export function ServicesSection({ onRequestService }: ServicesSectionProps) {
  const { navigate } = useRouter();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null,
  );

  useEffect(() => {
    if (!selectedService) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedService]);

  return (
    <section id="services" className="bg-white text-[#252525] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Clean classic 3-column hospitality services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-white border border-[#E6E3DC] rounded-[2px] overflow-hidden flex flex-col hover:border-[#AB6034] transition-colors"
            >
              {service.image ? (
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F3F1EC]">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt || service.title}
                    width={640}
                    height={400}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              ) : (
                <div className="aspect-[16/10] w-full bg-[#8D2363] p-8 flex flex-col justify-end">
                  <p className="text-xs tracking-[0.12em] text-[#AB6034] mb-2">
                    {service.sectorTag}
                  </p>
                  <p className="font-display text-2xl text-white leading-snug">
                    Face-to-Face Brand Engagement
                  </p>
                </div>
              )}

              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#0C0B0B] mb-2">
                    {service.sectorTag}
                  </p>
                  <h2 className="font-display text-[1.4rem] font-medium text-[#8D2363] leading-snug mb-3">
                    {service.title}
                  </h2>
                  <p className="text-[14.5px] leading-[1.68] text-[#525C68] mb-5">
                    {service.summary}
                  </p>
                  <ul className="space-y-1.5 text-[13.5px] text-[#3F4854] border-t border-[#F0EDE6] pt-4 mb-6">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="w-3.5 h-3.5 text-[#0C0B0B] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#F0EDE6]">
                  <button
                    type="button"
                    onClick={() => {
                      const landingPath = DEDICATED_SERVICE_PATHS[service.id];
                      if (landingPath) {
                        navigate(landingPath);
                      } else {
                        setSelectedService(service);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#8D2363] hover:text-[#0C0B0B] transition-colors cursor-pointer"
                  >
                    <span>
                      {DEDICATED_SERVICE_PATHS[service.id]
                        ? 'Explore service page'
                        : 'View full details'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestService(service.title)}
                    className="text-[13px] font-medium text-[#0C0B0B] hover:text-[#8D2363] transition-colors cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Crisp Light Service Detail Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#4A0F33]/60"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white border border-[#E6E3DC] rounded-[2px] overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedService.image && (
              <div className="aspect-[16/8] w-full overflow-hidden bg-[#F3F1EC]">
                <SafeImage
                  src={selectedService.image}
                  alt={selectedService.imageAlt || selectedService.title}
                  fallbackTitle={selectedService.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Close service details"
              className="absolute top-4 right-4 w-9 h-9 inline-flex items-center justify-center rounded-[2px] bg-white/95 border border-[#E0DDD5] text-[#8D2363] hover:bg-[#8D2363] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-7 sm:p-9">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#0C0B0B] mb-2">
                {selectedService.sectorTag}
              </p>
              <h3
                id="service-modal-title"
                className="font-display text-2xl sm:text-3xl font-medium text-[#8D2363] mb-4"
              >
                {selectedService.title}
              </h3>
              <p className="text-[15px] leading-[1.72] text-[#4B5563] mb-7">
                {selectedService.description}
              </p>

              <div className="border-t border-[#E7E4DC] pt-6 mb-8">
                <p className="text-xs font-semibold tracking-[0.1em] text-[#8D2363] mb-4">
                  Included Deliverables
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#374151]"
                    >
                      <Check
                        className="w-4 h-4 text-[#0C0B0B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[#E7E4DC]">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-2.5 text-sm font-medium text-[#525C68] hover:text-[#8D2363] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedService.title;
                    setSelectedService(null);
                    onRequestService(name);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#8D2363] hover:bg-[#AB6034] hover:text-white transition-colors rounded-[2px] cursor-pointer"
                >
                  <span>Enquire About This Service</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
