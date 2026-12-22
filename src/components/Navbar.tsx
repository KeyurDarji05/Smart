import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Facebook, Instagram, Mail, Menu, Phone, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import { type PagePath, useRouter } from '../lib/router';

const NAV_LINKS: { label: string; path: PagePath; hasDropdown?: boolean }[] = [
  { label: 'About Us', path: '/about-us' },
  { label: 'Our Services', path: '/our-services', hasDropdown: true },
  { label: 'Why Choose Us', path: '/why-choose-us' },
  { label: 'Our Clients', path: '/our-clients' },
  { label: 'Contact Us', path: '/contact-us' },
];

const SERVICE_DROPDOWN_ITEMS: { label: string; path: PagePath }[] = [
  { label: 'All Services', path: '/our-services' },
  { label: 'Hotel & Resort Marketing', path: '/hotel-resort-marketing' },
  { label: 'Restaurant Marketing', path: '/restaurant-marketing' },
  { label: 'Privilege Card Programmes', path: '/privilege-card-programmes' },
  { label: 'Customer Loyalty Programmes', path: '/customer-loyalty-programmes' },
  { label: 'How It Works', path: '/how-it-works' },
];

const MOBILE_LINKS: { label: string; path: PagePath }[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about-us' },
  { label: 'Our Services', path: '/our-services' },
  { label: 'Hotel & Resort Marketing', path: '/hotel-resort-marketing' },
  { label: 'Restaurant Marketing', path: '/restaurant-marketing' },
  { label: 'Privilege Cards', path: '/privilege-card-programmes' },
  { label: 'Customer Loyalty', path: '/customer-loyalty-programmes' },
  { label: 'Why Choose Us', path: '/why-choose-us' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'Our Clients', path: '/our-clients' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Contact Us', path: '/contact-us' },
];

export function Navbar() {
  const { path, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleNav = (target: PagePath) => {
    setMobileOpen(false);
    setServicesOpen(false);
    navigate(target);
  };

  return (
    <div
      className={`sticky top-0 z-50 bg-white transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_2px_16px_rgba(141,35,99,0.08)]' : ''
      }`}
    >
      {/* Upper Utility Contact Bar */}
      <div className="bg-white border-b border-[#ECE9E2] border-t-[4px] border-t-[#0C0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-[12px] sm:text-[13px] text-[#252525]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#8D2363] transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#8D2363] shrink-0" aria-hidden="true" />
              <span>{CONTACT_INFO.email}</span>
            </a>

            <span aria-hidden="true" className="hidden sm:inline text-[#0C0B0B]/30">
              |
            </span>

            <span className="hidden xl:inline text-[#6B7480]">
              For Business Queries Please Call Us
            </span>

            <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Phone className="w-3.5 h-3.5 text-[#8D2363] shrink-0" aria-hidden="true" />
              <a
                href={CONTACT_INFO.phoneHref}
                className="tabular-nums hover:text-[#8D2363] transition-colors"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
              <span aria-hidden="true" className="text-[#0C0B0B]/30">
                |
              </span>
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="tabular-nums hover:text-[#8D2363] transition-colors"
              >
                {CONTACT_INFO.whatsappDisplay}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Smart Deal Dekho on Facebook"
              className="text-[#0C0B0B] hover:text-[#8D2363] transition-colors p-1"
            >
              <Facebook className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Smart Deal Dekho on Instagram"
              className="text-[#0C0B0B] hover:text-[#8D2363] transition-colors p-1"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <header className="bg-white border-b border-[#E7E4DC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[86px] sm:h-[96px] flex items-center justify-between gap-6">
          {/* Zone 1: Brand Logo */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            aria-label="Smart Deal Dekho Home"
            className="inline-flex items-center shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8D2363] focus-visible:ring-offset-2"
          >
            <img
              src="/assets/aistudio/Smartdeal-LOGO_e70795e4.png"
              alt="Smart Deal Advertisement"
              width={220}
              height={72}
              className="h-14 sm:h-[72px] w-auto object-contain shrink-0"
            />
          </a>

          {/* Zone 2: Clean corporate navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                path === link.path ||
                (link.path === '/our-services' &&
                  (path === '/hotel-resort-marketing' ||
                    path === '/restaurant-marketing' ||
                    path === '/privilege-card-programmes' ||
                    path === '/customer-loyalty-programmes' ||
                    path === '/how-it-works'));

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.path}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-haspopup="menu"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className={`relative py-1 inline-flex items-center gap-1 text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0B0B] focus-visible:ring-offset-2 ${
                        isActive
                          ? 'text-[#0C0B0B] font-semibold'
                          : 'text-[#525C68] hover:text-[#0C0B0B]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          servicesOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#0C0B0B] origin-left transition-transform duration-200 ${
                          isActive
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </button>

                    {servicesOpen && (
                      <div
                        role="menu"
                        className="absolute left-0 top-full pt-3 w-64 z-50"
                      >
                        <div className="bg-white border border-[#E6E3DC] shadow-[0_12px_32px_rgba(12,11,11,0.1)] rounded-[2px] py-2">
                          {SERVICE_DROPDOWN_ITEMS.map((item) => {
                            const itemActive = path === item.path;
                            return (
                              <a
                                key={item.path}
                                role="menuitem"
                                href={`#${item.path}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleNav(item.path);
                                }}
                                className={`block px-4 py-2.5 text-[13.5px] transition-colors ${
                                  itemActive
                                    ? 'bg-[#F7F7F5] text-[#0C0B0B] font-semibold'
                                    : 'text-[#525C68] hover:bg-[#FAF9F6] hover:text-[#0C0B0B]'
                                }`}
                              >
                                {item.label}
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.path}
                  href={`#${link.path}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link.path);
                  }}
                  className={`relative py-1 text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0B0B] focus-visible:ring-offset-2 ${
                    isActive
                      ? 'text-[#0C0B0B] font-semibold'
                      : 'text-[#525C68] hover:text-[#0C0B0B]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#0C0B0B] origin-left transition-transform duration-200 ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('/contact-us')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-semibold tracking-wide text-white bg-[#8D2363] hover:bg-[#0C0B0B] hover:text-white transition-colors rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0B0B] focus-visible:ring-offset-2"
            >
              Partner With Us
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#8D2363] border border-[#DFDCD4] rounded-[2px] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden bg-white border-t border-[#E7E4DC] px-6 py-5 max-h-[75vh] overflow-y-auto"
          >
            <div className="flex flex-col divide-y divide-[#F0EDE6]">
              {MOBILE_LINKS.map((link) => {
                const isActive = path === link.path;
                return (
                  <a
                    key={link.path}
                    href={`#${link.path}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.path);
                    }}
                    className={`py-3 text-[15px] transition-colors ${
                      isActive
                        ? 'text-[#0C0B0B] font-semibold'
                        : 'text-[#525C68] hover:text-[#0C0B0B]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => handleNav('/contact-us')}
              className="mt-5 w-full py-3.5 px-5 text-sm font-semibold text-white bg-[#8D2363] hover:bg-[#0C0B0B] transition-colors rounded-[2px] cursor-pointer"
            >
              Partner With Us
            </button>
          </nav>
        )}
      </header>
    </div>
  );
}
