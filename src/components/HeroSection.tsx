import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onPartnerClick: () => void;
  onExploreServices: () => void;
}

export function HeroSection({
  onPartnerClick,
  onExploreServices,
}: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section
      id="home"
      className="relative w-full min-h-[600px] lg:min-h-[680px] flex flex-col justify-between bg-[#8D2363] overflow-hidden"
    >
      {/* Background Photo Slider */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeSlide;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <SafeImage
                src={slide.image}
                alt={
                  index === 0
                    ? 'Hospitality marketing and promotional solutions in India'
                    : slide.alt
                }
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : undefined}
                width={1600}
                height={900}
                fallbackTitle={slide.label}
                className="w-full h-full object-cover"
              />
            </div>
          );
        })}

        {/* Classic dark-navy editorial overlay for calm readable contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#521139]/90 via-[#8D2363]/70 to-[#8D2363]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#521139]/75 via-transparent to-transparent"
        />
      </div>

      {/* Main Editorial Content */}
      <div className="relative z-10 flex-1 flex items-center py-20 lg:py-28">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] text-[#F3C3A3] mb-4">
              Smart Hospitality · Stronger Connections
            </p>

            <h1
              style={{
                fontSize: 'clamp(2.25rem, 4.4vw, 3.65rem)',
                textWrap: 'balance',
              }}
              className="font-display font-medium leading-[1.14] text-white mb-6"
            >
              Hospitality Marketing Company in India – Smart Deal Dekho
            </h1>

            <p className="text-base sm:text-[17px] leading-[1.72] text-[#F5EAF0] mb-9">
              Smart Deal Dekho provides hospitality marketing and promotional
              solutions for hotels, resorts, restaurants, cafes, clubs and
              lifestyle businesses across India—building visibility, privilege
              programmes and lasting customer engagement.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onPartnerClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#0C0B0B] hover:bg-[#262323] transition-colors rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Partner With Us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium text-white border border-white/45 hover:bg-white/10 transition-colors rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Our Services
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Simple Classic Slide Selector Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#661747]/75">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`py-1 text-xs sm:text-[13px] border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-white font-semibold border-[#AB6034]'
                      : 'text-[#E5CFD9] border-transparent hover:text-white'
                  }`}
                >
                  {slide.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <span className="text-xs text-[#F2E4EC] hidden md:inline">
              {current.caption}
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveSlide(
                    (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
                  )
                }
                aria-label="Previous slide"
                className="w-8 h-8 inline-flex items-center justify-center border border-white/25 text-white hover:border-[#AB6034] hover:text-[#F3C3A3] transition-colors rounded-[2px] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
                }
                aria-label="Next slide"
                className="w-8 h-8 inline-flex items-center justify-center border border-white/25 text-white hover:border-[#AB6034] hover:text-[#F3C3A3] transition-colors rounded-[2px] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
