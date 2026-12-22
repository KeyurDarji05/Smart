import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CtaBand } from '../components/CtaBand';
import { PageHeader } from '../components/PageHeader';
import { PrivilegeCardSection } from '../components/PrivilegeCardSection';
import { MEDIA } from '../data/siteData';

const PROGRAMME_FAQS = [
  {
    question: 'Which hospitality businesses can partner with Smart Deal Dekho?',
    answer:
      'We work with hotels, resorts, restaurants, cafes, clubs, banquet halls, salons, spas, gyms, water parks, amusement parks, and entertainment centres across Gujarat and India.',
  },
  {
    question: 'How does Smart Deal Dekho structure a marketing or privilege programme?',
    answer:
      'Every partnership starts with understanding your property positioning, audience, and promotional goals. We then develop a customized strategy, prepare clear offer catalogues and promotional materials, coordinate direct customer outreach, and review campaign participation with your team.',
  },
  {
    question: 'How do privilege card members redeem offers at partner venues?',
    answer:
      'Members select a programme suited to their dining, stay, or lifestyle interests, review the participating partner catalogue, and present their membership card at eligible locations in line with the applicable terms stated for that programme.',
  },
  {
    question: 'Where is Smart Deal Dekho located?',
    answer:
      'Our headquarters is at A-307, Fortune Mall, Pal Adajan, Near Galaxy Circle, Surat, Gujarat, India. You can reach us by phone, WhatsApp, email, or via our Business Enquiry Form to schedule a consultation.',
  },
  {
    question: 'Are promotional offers customized for each partner brand?',
    answer:
      'Yes. Offer structures, validity windows, participating categories, and terms are agreed directly with each partner so campaigns reflect your brand standards and operational calendar.',
  },
];

export function HowItWorksPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <PageHeader
        breadcrumb="How It Works"
        eyebrow="Working Process & Membership Journey"
        title="Experience the Smart Deal Dekho Programme"
        description="Explore our structured five-step partnership workflow and the privilege membership experience from discovery to redemption."
        image={MEDIA.privilegeCard}
        imageAlt="Hospitality privilege card membership programme"
      />
      <PrivilegeCardSection />

      {/* Frequently Asked Questions */}
      <section className="bg-[#F7F7F5] text-[#252525] py-20 lg:py-24 border-t border-[#E7E4DC]">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0C0B0B] mb-2">
              Common Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#8D2363]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#DFDCD4] border-t border-b border-[#DFDCD4]">
            {PROGRAMME_FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full text-left flex items-center justify-between gap-4 cursor-pointer group"
                  >
                    <span className="font-display text-lg sm:text-xl font-medium text-[#8D2363] group-hover:text-[#0C0B0B] transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#AB6034] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-[15px] leading-[1.75] text-[#4B5563] pr-8">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        secondaryLabel="View Our Services"
        secondaryPath="/our-services"
      />
    </>
  );
}
