import { useEffect } from 'react';
import { X } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';

export type LegalDoc = 'privacy' | 'terms' | null;

interface LegalModalProps {
  doc: LegalDoc;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [doc, onClose]);

  if (!doc) return null;

  const isPrivacy = doc === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#4A0F33]/60"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white border border-[#E6E3DC] rounded-[2px] p-7 sm:p-9 max-h-[85vh] overflow-y-auto shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E7E4DC]">
          <h3
            id="legal-modal-title"
            className="font-display text-2xl font-medium text-[#8D2363]"
          >
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document"
            className="w-9 h-9 inline-flex items-center justify-center border border-[#DFDCD4] rounded-[2px] text-[#525C68] hover:text-[#8D2363] hover:border-[#8D2363] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-6 space-y-4 text-[15px] leading-[1.72] text-[#4B5563]">
          {isPrivacy ? (
            <>
              <p>
                {CONTACT_INFO.company} respects the privacy of hospitality
                partners, prospective clients, and membership enquiries
                submitted through this website.
              </p>
              <p>
                Information voluntarily provided through our business enquiry
                form—including your name, business name, email address, contact
                number, city, and message—is used solely to respond to your
                request and discuss relevant marketing or privilege card
                solutions.
              </p>
              <p>
                For privacy requests or data removal enquiries, contact our
                office at{' '}
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-[#8D2363] font-medium underline underline-offset-4"
                >
                  {CONTACT_INFO.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                This website presents the hospitality marketing, brand
                promotion, and customer loyalty services offered by{' '}
                {CONTACT_INFO.company}.
              </p>
              <p>
                Privilege card availability, membership validity, participating
                partner outlets, and offer redemption terms are governed by the
                specific programme terms issued upon enrolment.
              </p>
              <p>
                Partnership deliverables and campaign timelines are established
                through formal written agreements with each participating hotel,
                resort, restaurant, or lifestyle venue.
              </p>
            </>
          )}
        </div>

        <div className="mt-8 pt-4 border-t border-[#E7E4DC] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-[#8D2363] hover:bg-[#AB6034] hover:text-white transition-colors rounded-[2px] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
