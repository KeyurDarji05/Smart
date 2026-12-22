import { ArrowRight } from 'lucide-react';
import { type PagePath, useRouter } from '../lib/router';

interface CtaBandProps {
  heading?: string;
  description?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  secondaryPath?: PagePath;
}

export function CtaBand({
  heading = 'Partner With Smart Deal Dekho',
  description = 'Are you looking for a hospitality marketing partner in India? Connect with Smart Deal Dekho to explore customized promotional solutions for your hotel, restaurant, resort or lifestyle business.',
  primaryLabel = 'Get a Business Consultation',
  secondaryLabel = 'Explore Our Services',
  secondaryPath = '/our-services',
}: CtaBandProps) {
  const { navigate } = useRouter();

  return (
    <section className="bg-[#8D2363] text-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#F3C3A3] mb-3">
            Hospitality Marketing Company in India
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display text-3xl sm:text-[2.25rem] font-medium leading-[1.18] text-white mb-3"
          >
            {heading}
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#F0DEE9]">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => navigate('/contact-us')}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#AB6034] hover:bg-[#0C0B0B] transition-colors rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{primaryLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => navigate(secondaryPath)}
            className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-white border border-white/35 hover:border-white transition-colors rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {secondaryLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
