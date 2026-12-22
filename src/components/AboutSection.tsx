import { ArrowRight } from 'lucide-react';
import { MEDIA, VALUES } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  onPartnerClick: () => void;
}

export function AboutSection({ onPartnerClick }: AboutSectionProps) {
  return (
    <section id="about" className="bg-white text-[#252525] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Two-column classic hospitality editorial split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0C0B0B] mb-3">
              Who We Are
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-3xl sm:text-4xl font-medium leading-[1.18] text-[#8D2363] mb-5"
            >
              Creating Connections. Building Trust. Growing Businesses.
            </h2>
            <div className="w-12 h-[2px] bg-[#AB6034] mb-6" aria-hidden="true" />
            <div className="space-y-4 text-[15px] sm:text-base leading-[1.75] text-[#4B5563]">
              <p>
                Smart Deal Dekho Pvt. Ltd. is committed to providing reliable
                hospitality marketing and promotional solutions across India. We
                understand how important customer satisfaction, strong brand
                recognition, and steady repeat business are in today’s
                competitive hospitality market.
              </p>
              <p>
                We work closely with hotels, resorts, restaurants, clubs, and
                entertainment destinations to design practical marketing
                programmes, privilege memberships, and direct promotional
                activities that connect businesses with the right guests.
              </p>
              <p>
                With a relationship-focused approach and steady attention to
                service quality, we aim to be a trusted marketing partner for
                every venue we represent.
              </p>
            </div>

            <button
              type="button"
              onClick={onPartnerClick}
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#8D2363] hover:bg-[#AB6034] hover:text-white transition-colors rounded-[2px] cursor-pointer"
            >
              <span>Speak With Our Team</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[#E7E4DC]">
              <SafeImage
                src={MEDIA.corporateEvents}
                alt="Smart Deal Dekho hospitality marketing team and event promotion"
                width={800}
                height={600}
                fallbackTitle="Smart Deal Dekho"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-[#6B7480]">
              Headquartered in Surat, Gujarat — supporting hospitality and
              lifestyle brands across India.
            </p>
          </div>
        </div>

        {/* Mission / Vision / Purpose */}
        <div className="mt-20 pt-14 border-t border-[#E7E4DC] grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          <div>
            <h3 className="font-display text-2xl font-medium text-[#8D2363] mb-3">
              Our Mission
            </h3>
            <div className="w-8 h-[2px] bg-[#AB6034] mb-4" aria-hidden="true" />
            <p className="text-[15px] leading-[1.72] text-[#4B5563]">
              To support hospitality businesses through practical marketing
              strategies, meaningful customer engagement, and effective
              promotional programmes that encourage long-term growth.
            </p>
          </div>

          <div>
            <h3 className="font-display text-2xl font-medium text-[#8D2363] mb-3">
              Our Vision
            </h3>
            <div className="w-8 h-[2px] bg-[#AB6034] mb-4" aria-hidden="true" />
            <p className="text-[15px] leading-[1.72] text-[#4B5563]">
              To become one of India’s most trusted hospitality marketing and
              customer loyalty solution providers by building dependable
              partnerships and rewarding guest experiences.
            </p>
          </div>

          <div>
            <h3 className="font-display text-2xl font-medium text-[#8D2363] mb-3">
              Our Purpose
            </h3>
            <div className="w-8 h-[2px] bg-[#AB6034] mb-4" aria-hidden="true" />
            <p className="text-[15px] leading-[1.72] text-[#4B5563]">
              To help hospitality venues widen their reach, welcome new guests,
              and build repeat visits through tailored marketing and privilege
              card programmes.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-16 p-8 sm:p-10 bg-[#F7F7F5] border border-[#E7E4DC] rounded-[2px]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h3 className="font-display text-xl font-semibold text-[#8D2363] whitespace-nowrap shrink-0">
              Our Values
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-3 flex-1">
              {VALUES.map((value) => (
                <div
                  key={value}
                  className="text-sm font-medium text-[#374151] flex items-center gap-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 bg-[#AB6034] shrink-0"
                  />
                  <span>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
