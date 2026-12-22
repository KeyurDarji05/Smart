import { Facebook, Instagram } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import { type PagePath, useRouter } from '../lib/router';
import type { LegalDoc } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: Exclude<LegalDoc, null>) => void;
}

const QUICK_LINKS: { label: string; path: PagePath }[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about-us' },
  { label: 'Our Services', path: '/our-services' },
  { label: 'Why Choose Us', path: '/why-choose-us' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'Our Clients', path: '/our-clients' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Contact Us', path: '/contact-us' },
];

const SERVICE_LINKS: { label: string; path: PagePath }[] = [
  { label: 'Hotel & Resort Marketing', path: '/hotel-resort-marketing' },
  { label: 'Restaurant Marketing', path: '/restaurant-marketing' },
  { label: 'Privilege Card Programmes', path: '/privilege-card-programmes' },
  { label: 'Customer Loyalty Programmes', path: '/customer-loyalty-programmes' },
  { label: 'All Services', path: '/our-services' },
];

export function Footer({ onOpenLegal }: FooterProps) {
  const { navigate } = useRouter();

  return (
    <footer className="bg-[#661747] text-[#D1D8E0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              aria-label="Smart Deal Dekho Home"
              className="inline-flex items-center bg-white px-5 py-3 rounded-[2px] mb-5"
            >
              <img
                src="/assets/aistudio/Smartdeal-LOGO_e70795e4.png"
                alt="Smart Deal Advertisement"
                width={200}
                height={74}
                className="h-16 sm:h-[74px] w-auto object-contain"
              />
            </a>
            <p className="text-sm leading-[1.72] text-[#E5CFD9] max-w-sm">
              Your trusted partner in hospitality marketing, hotel promotion,
              restaurant marketing and customer loyalty solutions across India.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#F3C3A3] mb-4">
              Quick Links
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.path}>
                  <a
                    href={`#${link.path}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(link.path);
                    }}
                    className="text-[#F0DEE9] hover:text-[#F3C3A3] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#F3C3A3] mb-4">
              Our Services
            </p>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={`#${item.path}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className="text-[#F0DEE9] hover:text-[#F3C3A3] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#F3C3A3] mb-4">
              Contact
            </p>
            <div className="space-y-2.5 text-sm text-[#F0DEE9]">
              <p>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-[#F3C3A3] transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
              <p>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="tabular-nums hover:text-[#F3C3A3] transition-colors"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums hover:text-[#F3C3A3] transition-colors"
                >
                  WhatsApp: {CONTACT_INFO.whatsappDisplay}
                </a>
              </p>
              <p className="text-[#DCBECE] leading-[1.65] pt-1">
                {CONTACT_INFO.address}
              </p>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Smart Deal Dekho on Facebook"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-[2px] border border-white/25 text-white hover:border-[#F3C3A3] hover:text-[#F3C3A3] transition-colors"
                >
                  <Facebook className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Smart Deal Dekho on Instagram"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-[2px] border border-white/25 text-white hover:border-[#F3C3A3] hover:text-[#F3C3A3] transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#DCBECE]">
          <p>© 2026 {CONTACT_INFO.company} All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true" className="text-white/25">
              |
            </span>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
