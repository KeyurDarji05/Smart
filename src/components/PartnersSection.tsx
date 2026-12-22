import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CLIENT_LOGOS,
  type ClientGroup,
  PARTNER_CATEGORIES,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

interface PartnersSectionProps {
  onSelectCategory: (categoryTitle: string) => void;
}

const CLIENT_FILTERS: { id: ClientGroup; label: string }[] = [
  { id: 'all', label: 'All Clients' },
  { id: 'hotels', label: 'Hotels & Resorts' },
  { id: 'dining', label: 'Restaurants & Cafes' },
  { id: 'entertainment', label: 'Entertainment' },
];

export function PartnersSection({ onSelectCategory }: PartnersSectionProps) {
  const [clientFilter, setClientFilter] = useState<ClientGroup>('all');

  const visibleClients =
    clientFilter === 'all'
      ? CLIENT_LOGOS
      : CLIENT_LOGOS.filter((client) => client.group === clientFilter);

  const countFor = (group: ClientGroup) =>
    group === 'all'
      ? CLIENT_LOGOS.length
      : CLIENT_LOGOS.filter((c) => c.group === group).length;

  return (
    <section id="partners" className="bg-white text-[#252525] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header + Classic Underline Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E7E4DC] mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0C0B0B] mb-2">
              Verified Client Portfolio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#8D2363]">
              Brands That Trust Smart Deal Dekho
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter client portfolio"
            className="flex flex-wrap items-center gap-6"
          >
            {CLIENT_FILTERS.map((option) => {
              const active = clientFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setClientFilter(option.id)}
                  className={`pb-2 text-sm border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border-[#AB6034] text-[#8D2363] font-semibold'
                      : 'border-transparent text-[#6B7480] hover:text-[#8D2363]'
                  }`}
                >
                  {option.label} ({countFor(option.id)})
                </button>
              );
            })}
          </div>
        </div>

        {/* Crisp White 21-Client Logo Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {visibleClients.map((client) => (
            <div
              key={client.id}
              className="group bg-white border border-[#E6E3DC] hover:border-[#AB6034] rounded-[2px] overflow-hidden flex flex-col transition-colors"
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
                  className={`${client.imgClass} transition-transform duration-300 group-hover:scale-[1.03]`}
                />
              </div>
              <div className="px-4 py-3.5 border-t border-[#ECE9E2] bg-[#FAF9F6] flex-1 flex flex-col justify-center">
                <h3 className="text-[15px] font-semibold text-[#8D2363] leading-snug">
                  {client.name}
                </h3>
                <p className="text-[12.5px] text-[#6B7480] leading-snug mt-1">
                  {client.sector}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Hospitality Sectors We Serve */}
        <div className="mt-20 pt-16 border-t border-[#E7E4DC]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0C0B0B] mb-2">
                Industries We Serve
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#8D2363]">
                Strong Partnerships. Shared Success.
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onSelectCategory('Luxury Hotel / Resort')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#8D2363] hover:bg-[#AB6034] hover:text-white transition-colors rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>Become a Partner</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PARTNER_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.title)}
                className="text-left p-6 bg-[#F7F7F5] border border-[#E7E4DC] hover:border-[#AB6034] rounded-[2px] transition-colors flex flex-col justify-between min-h-[148px] cursor-pointer"
              >
                <span className="text-xs font-medium text-[#0C0B0B] mb-3 block">
                  {category.groupLabel}
                </span>
                <div>
                  <h4 className="font-display text-lg font-medium text-[#8D2363] mb-1.5">
                    {category.title}
                  </h4>
                  <p className="text-[13px] leading-[1.6] text-[#525C68]">
                    {category.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
