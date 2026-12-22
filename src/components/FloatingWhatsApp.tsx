import { CONTACT_INFO } from '../data/siteData';

export function WhatsAppIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.348.613 4.642 1.778 6.663L2.667 29.333l6.835-1.792a13.28 13.28 0 0 0 6.502 1.703h.005c7.36 0 13.324-5.973 13.324-13.337 0-3.562-1.387-6.91-3.904-9.427a13.255 13.255 0 0 0-9.425-3.813zm0 24.337h-.004a11.04 11.04 0 0 1-5.631-1.542l-.404-.24-4.056 1.063 1.083-3.954-.263-.418a11.036 11.036 0 0 1-1.694-5.909c0-6.11 4.97-11.08 11.083-11.08 2.959 0 5.741 1.153 7.832 3.247a11.01 11.01 0 0 1 3.243 7.839c0 6.112-4.97 10.994-11.189 10.994zm6.079-8.299c-.333-.167-1.972-.973-2.277-1.084-.305-.111-.528-.167-.75.167-.222.333-.861 1.084-1.055 1.306-.195.222-.389.25-.722.083-.333-.167-1.407-.519-2.68-1.655-.991-.884-1.66-1.976-1.855-2.309-.194-.333-.021-.513.146-.679.15-.149.333-.389.5-.583.166-.195.222-.334.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.806-1.028-2.473-.271-.65-.546-.562-.75-.572-.194-.01-.416-.012-.639-.012-.222 0-.583.083-.889.417-.305.333-1.167 1.14-1.167 2.78s1.195 3.224 1.361 3.446c.167.222 2.35 3.588 5.693 5.031.795.343 1.416.548 1.9.701.798.254 1.525.218 2.099.132.64-.096 1.972-.806 2.25-1.584.278-.778.278-1.445.194-1.584-.083-.139-.305-.222-.639-.389z" />
    </svg>
  );
}

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-row-reverse items-center gap-3 pointer-events-none">
      <a
        href={CONTACT_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Smart Deal Dekho on WhatsApp"
        className="peer pointer-events-auto inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(37,211,102,0.42)] hover:bg-[#1EBE5D] hover:-translate-y-0.5 transition-[background-color,transform,box-shadow] duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="w-8 h-8" />
      </a>

      {/* Hover Greeting Bubble */}
      <div
        role="tooltip"
        className="relative pointer-events-none bg-white border border-[#E6E3DC] shadow-[0_8px_24px_rgba(12,11,11,0.12)] rounded-md px-4 py-2.5 text-left opacity-0 translate-x-2 peer-hover:opacity-100 peer-hover:translate-x-0 peer-focus-visible:opacity-100 peer-focus-visible:translate-x-0 transition-[opacity,transform] duration-200 whitespace-nowrap"
      >
        <p className="text-[13px] font-semibold text-[#0C0B0B] leading-snug">
          Hello 👋
        </p>
        <p className="text-[12px] text-[#525C68] leading-snug">
          Can we help you?
        </p>
        <span
          aria-hidden="true"
          className="absolute -right-[6px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white border-r border-t border-[#E6E3DC] rotate-45"
        />
      </div>
    </div>
  );
}
