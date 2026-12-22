import { useState } from 'react';
import {
  BUSINESS_PROCESS,
  MEDIA,
  MEMBER_JOURNEY,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

type JourneyTab = 'business' | 'member';

export function PrivilegeCardSection() {
  const [activeTab, setActiveTab] = useState<JourneyTab>('business');
  const steps = activeTab === 'business' ? BUSINESS_PROCESS : MEMBER_JOURNEY;

  return (
    <section id="process" className="bg-white text-[#252525] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0C0B0B] mb-3">
              Step by Step
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#8D2363]">
              {activeTab === 'business'
                ? 'How We Work With Partners'
                : 'Your Privilege Card Journey'}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Choose process view"
            className="inline-flex border border-[#DFDCD4] rounded-[2px] self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'business'}
              onClick={() => setActiveTab('business')}
              className={`px-5 py-2.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'business'
                  ? 'bg-[#8D2363] text-white'
                  : 'bg-white text-[#525C68] hover:text-[#8D2363]'
              }`}
            >
              For Hospitality Partners
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'member'}
              onClick={() => setActiveTab('member')}
              className={`px-5 py-2.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'member'
                  ? 'bg-[#8D2363] text-white'
                  : 'bg-white text-[#525C68] hover:text-[#8D2363]'
              }`}
            >
              For Privilege Members
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Clean classic numbered process list */}
          <div className="lg:col-span-7 divide-y divide-[#E7E4DC] border-t border-b border-[#E7E4DC]">
            {steps.map((step) => (
              <div
                key={`${activeTab}-${step.number}`}
                className="py-6 sm:py-7 grid grid-cols-12 gap-4 items-start"
              >
                <span className="col-span-2 sm:col-span-1 font-display text-2xl font-medium text-[#AB6034] leading-none pt-0.5">
                  {step.number}
                </span>
                <div className="col-span-10 sm:col-span-11">
                  <h3 className="font-display text-xl font-medium text-[#8D2363] mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.7] text-[#525C68]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Grounded Editorial Privilege Card Photo + Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[#E6E3DC]">
              <SafeImage
                src={MEDIA.privilegeCard}
                alt="Hospitality privilege card membership programme"
                width={800}
                height={600}
                fallbackTitle="Smart Deal Dekho Privilege Card"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-7 bg-[#F7F7F5] border border-[#E7E4DC] rounded-[2px]">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#0C0B0B] mb-2">
                Privilege Membership Programme
              </p>
              <h3 className="font-display text-xl font-medium text-[#8D2363] mb-3">
                Connecting Members With Participating Destinations
              </h3>
              <p className="text-sm leading-[1.7] text-[#525C68] mb-4">
                Smart Deal Dekho privilege cards give members access to
                selected offers across participating hotels, restaurants,
                resorts, clubs, wellness venues, and entertainment centres.
              </p>
              <p className="text-xs leading-[1.6] text-[#6B7480] border-t border-[#E2DFD7] pt-3">
                Note: Membership availability, validity, redemption conditions,
                and participating outlets are clearly specified for each
                individual programme.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
