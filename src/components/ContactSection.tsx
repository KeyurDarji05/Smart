import { type FormEvent, type MouseEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { WhatsAppIcon } from './FloatingWhatsApp';
import {
  BUSINESS_CATEGORIES,
  CONTACT_INFO,
  SERVICE_OPTIONS,
} from '../data/siteData';

interface ContactSectionProps {
  preselectedCategory?: string;
  preselectedService?: string;
}

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  category: string;
  city: string;
  services: string[];
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  category: '',
  city: '',
  services: [],
  message: '',
};

export function ContactSection({
  preselectedCategory,
  preselectedService,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedCategory && !preselectedService) return;
    setSubmitted(false);
    setSubmittedData(null);
    setForm((prev) => {
      const normalizedToken = preselectedCategory
        ? preselectedCategory
            .toLowerCase()
            .split(/[\s,/&]+/)[0]
            .replace(/s$/, '')
        : '';

      const matchedCategory = preselectedCategory
        ? BUSINESS_CATEGORIES.find((cat) =>
            cat.toLowerCase().includes(normalizedToken),
          ) || preselectedCategory
        : prev.category;

      const matchedService = preselectedService
        ? SERVICE_OPTIONS.find(
            (opt) =>
              opt === preselectedService ||
              preselectedService.toLowerCase().includes(opt.toLowerCase()),
          )
        : undefined;

      const updatedServices =
        matchedService && !prev.services.includes(matchedService)
          ? [...prev.services, matchedService]
          : prev.services;

      return {
        ...prev,
        category: matchedCategory || prev.category,
        services: updatedServices,
      };
    });
  }, [preselectedCategory, preselectedService]);

  const toggleService = (service: string) => {
    setForm((prev) => {
      const exists = prev.services.includes(service);
      const next = exists
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service];
      return { ...prev, services: next };
    });
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.companyName.trim()) {
      nextErrors.companyName = 'Please enter your company or business name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid contact number (at least 10 digits).';
    }
    if (!form.category) {
      nextErrors.category = 'Please choose your business category.';
    }
    if (!form.city.trim()) {
      nextErrors.city = 'Please enter your city.';
    }
    if (form.services.length === 0) {
      nextErrors.services = 'Please select at least one service required.';
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please share a short note about your enquiry.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({ ...form });
    setSubmitted(true);
    setCopied(false);
  };

  const buildEmailText = (data: FormState) =>
    [
      'Hello Smart Deal Dekho,',
      '',
      'I would like to submit a business enquiry:',
      `Full Name: ${data.fullName}`,
      `Company / Business Name: ${data.companyName}`,
      `Email Address: ${data.email}`,
      `Contact Number: ${data.phone}`,
      `Business Category: ${data.category}`,
      `City: ${data.city}`,
      `Services Required: ${data.services.join(', ')}`,
      '',
      'Message:',
      data.message,
    ].join('\n');

  const buildWhatsAppText = (data: FormState) =>
    [
      '*New Business Enquiry — Smart Deal Dekho*',
      '',
      `*Full Name:* ${data.fullName}`,
      `*Company:* ${data.companyName}`,
      `*Email:* ${data.email}`,
      `*Phone:* ${data.phone}`,
      `*Category:* ${data.category}`,
      `*City:* ${data.city}`,
      `*Services:* ${data.services.join(', ')}`,
      `*Message:* ${data.message}`,
    ].join('\n');

  const getWhatsAppHref = (data: FormState) =>
    `https://wa.me/919723172366?text=${encodeURIComponent(
      buildWhatsAppText(data),
    )}`;

  const getEmailHref = (data: FormState) =>
    `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
      `Business Enquiry – ${data.companyName || 'New Lead'}${
        data.city ? ` (${data.city})` : ''
      }`,
    )}&body=${encodeURIComponent(buildEmailText(data))}`;

  const handleDirectSendClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      e.preventDefault();
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({ ...form });
    setSubmitted(true);
    setCopied(false);
  };

  const handleCopyDetails = async (data: FormState) => {
    try {
      await navigator.clipboard.writeText(buildEmailText(data));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    'w-full bg-white border border-[#D4D0C7] focus:border-[#8D2363] focus:outline-none focus:ring-1 focus:ring-[#8D2363] rounded-[2px] px-4 py-3 text-sm text-[#252525] placeholder:text-[#8E96A0] transition-colors';

  return (
    <section id="contact" className="bg-white text-[#252525] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Information */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#8D2363] mb-4">
              Contact Details
            </h2>
            <div className="w-10 h-[2px] bg-[#AB6034] mb-6" aria-hidden="true" />
            <p className="text-[15px] leading-[1.72] text-[#525C68] mb-8">
              Whether you are promoting a hotel, restaurant, resort, club, or
              lifestyle destination, our team in Surat is happy to speak with
              you directly.
            </p>

            <div className="divide-y divide-[#E7E4DC] border-t border-b border-[#E7E4DC]">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="py-5 flex items-start gap-4 group"
              >
                <Mail
                  className="w-5 h-5 text-[#0C0B0B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#6B7480] mb-0.5">
                    Email Address
                  </p>
                  <p className="text-[15px] font-medium text-[#8D2363] group-hover:text-[#0C0B0B] transition-colors">
                    {CONTACT_INFO.email}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT_INFO.phoneHref}
                className="py-5 flex items-start gap-4 group"
              >
                <Phone
                  className="w-5 h-5 text-[#0C0B0B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#6B7480] mb-0.5">
                    Phone Number
                  </p>
                  <p className="text-[15px] font-medium text-[#8D2363] group-hover:text-[#0C0B0B] transition-colors tabular-nums">
                    {CONTACT_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="py-5 flex items-start gap-4 group"
              >
                <WhatsAppIcon className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-[#6B7480] mb-0.5">
                    WhatsApp
                  </p>
                  <p className="text-[15px] font-medium text-[#8D2363] group-hover:text-[#1EBE5D] transition-colors tabular-nums">
                    {CONTACT_INFO.whatsappDisplay}
                  </p>
                </div>
              </a>

              <div className="py-5 flex items-start gap-4">
                <MapPin
                  className="w-5 h-5 text-[#0C0B0B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#6B7480] mb-1">
                    Office Address
                  </p>
                  <p className="text-[15px] leading-[1.65] text-[#374151] mb-3">
                    {CONTACT_INFO.address}
                  </p>
                  <a
                    href={CONTACT_INFO.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#8D2363] underline underline-offset-4 hover:text-[#0C0B0B] transition-colors"
                  >
                    <span>View on Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Business Enquiry Form */}
          <div className="lg:col-span-7 bg-[#F7F7F5] border border-[#E7E4DC] rounded-[2px] p-7 sm:p-10">
            <h2 className="font-display text-2xl sm:text-[1.75rem] font-medium text-[#8D2363] mb-2">
              Business Enquiry Form
            </h2>
            <p className="text-sm text-[#525C68] mb-8">
              Please fill in your details and our team will connect with you
              shortly.
            </p>

            {submitted && submittedData ? (
              <div
                role="status"
                aria-live="polite"
                className="p-6 sm:p-7 rounded-[2px] bg-white border border-[#1D8A4E]/35 space-y-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-7 h-7 text-[#1D8A4E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-xl font-medium text-[#8D2363]">
                      Your Enquiry Is Ready to Send
                    </h3>
                    <p className="text-sm leading-relaxed text-[#525C68] mt-1">
                      All form details below are pre-filled in both WhatsApp and
                      email. Send to either channel to reach our team directly.
                    </p>
                  </div>
                </div>

                {/* Exact Form Data Preview */}
                <dl className="bg-[#FAF9F6] border border-[#E7E4DC] rounded-[2px] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-[#6B7480]">Full Name</dt>
                    <dd className="text-[#252525] mt-0.5 break-words">{submittedData.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#6B7480]">Company</dt>
                    <dd className="text-[#252525] mt-0.5 break-words">{submittedData.companyName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#6B7480]">Email</dt>
                    <dd className="text-[#252525] mt-0.5 break-words">{submittedData.email}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#6B7480]">Phone</dt>
                    <dd className="text-[#252525] mt-0.5 tabular-nums">{submittedData.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#6B7480]">Category</dt>
                    <dd className="text-[#252525] mt-0.5">{submittedData.category}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#6B7480]">City</dt>
                    <dd className="text-[#252525] mt-0.5">{submittedData.city}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold text-[#6B7480]">Services Required</dt>
                    <dd className="text-[#252525] mt-0.5">{submittedData.services.join(', ')}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold text-[#6B7480]">Message</dt>
                    <dd className="text-[#252525] mt-0.5 whitespace-pre-wrap break-words">{submittedData.message}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={getWhatsAppHref(submittedData)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1EBE5D] rounded-[2px] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Open in WhatsApp</span>
                  </a>
                  <a
                    href={getEmailHref(submittedData)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#8D2363] hover:bg-[#0C0B0B] rounded-[2px] transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open in Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyDetails(submittedData)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#374151] border border-[#D4D0C7] hover:border-[#0C0B0B] rounded-[2px] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#1D8A4E]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="pt-3 border-t border-[#ECE9E2] flex flex-wrap items-center gap-5 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => {
                      setForm(submittedData);
                      setSubmitted(false);
                    }}
                    className="text-[#8D2363] hover:text-[#0C0B0B] underline underline-offset-4 cursor-pointer"
                  >
                    Edit details
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setSubmittedData(null);
                      setSubmitted(false);
                    }}
                    className="text-[#525C68] hover:text-[#0C0B0B] cursor-pointer"
                  >
                    Start new enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-[#374151] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.fullName)}
                      value={form.fullName}
                      onChange={(e) => {
                        setForm({ ...form, fullName: e.target.value });
                        if (errors.fullName) {
                          setErrors({ ...errors, fullName: undefined });
                        }
                      }}
                      placeholder="Your full name"
                      className={inputBase}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B42318]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="companyName"
                      className="block text-xs font-semibold text-[#374151] mb-1.5"
                    >
                      Company / Business Name *
                    </label>
                    <input
                      id="companyName"
                      type="text"
                      autoComplete="organization"
                      aria-invalid={Boolean(errors.companyName)}
                      value={form.companyName}
                      onChange={(e) => {
                        setForm({ ...form, companyName: e.target.value });
                        if (errors.companyName) {
                          setErrors({ ...errors, companyName: undefined });
                        }
                      }}
                      placeholder="Hotel, restaurant, or brand name"
                      className={inputBase}
                    />
                    {errors.companyName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B42318]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.companyName}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-[#374151] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) {
                          setErrors({ ...errors, email: undefined });
                        }
                      }}
                      placeholder="you@example.com"
                      className={inputBase}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B42318]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-[#374151] mb-1.5"
                    >
                      Contact Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      aria-invalid={Boolean(errors.phone)}
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) {
                          setErrors({ ...errors, phone: undefined });
                        }
                      }}
                      placeholder="+91 98XXX XXXXX"
                      className={inputBase}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B42318]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="category"
                      className="block text-xs font-semibold text-[#374151] mb-1.5"
                    >
                      Business Category *
                    </label>
                    <select
                      id="category"
                      value={form.category}
                      onChange={(e) => {
                        setForm({ ...form, category: e.target.value });
                        if (errors.category) {
                          setErrors({ ...errors, category: undefined });
                        }
                      }}
                      className={inputBase}
                    >
                      <option value="">Select category</option>
                      {BUSINESS_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    {errors.category && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B42318]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.category}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="city"
                      className="block text-xs font-semibold text-[#374151] mb-1.5"
                    >
                      City *
                    </label>
                    <input
                      id="city"
                      type="text"
                      autoComplete="address-level2"
                      aria-invalid={Boolean(errors.city)}
                      value={form.city}
                      onChange={(e) => {
                        setForm({ ...form, city: e.target.value });
                        if (errors.city) {
                          setErrors({ ...errors, city: undefined });
                        }
                      }}
                      placeholder="e.g., Surat, Ahmedabad, Mumbai"
                      className={inputBase}
                    />
                    {errors.city && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B42318]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.city}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#374151] mb-2">
                    Services Required *
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_OPTIONS.map((service) => {
                      const active = form.services.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          aria-pressed={active}
                          className={`px-3.5 py-2 text-xs font-medium rounded-[2px] border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#8D2363] text-white border-[#8D2363]'
                              : 'bg-white text-[#4B5563] border-[#D4D0C7] hover:border-[#8D2363] hover:text-[#8D2363]'
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                  {errors.services && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B42318]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.services}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-[#374151] mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) {
                        setErrors({ ...errors, message: undefined });
                      }
                    }}
                    placeholder="Share a brief note about your property and requirements..."
                    className={`${inputBase} resize-y`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B42318]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={getWhatsAppHref(form)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleDirectSendClick}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1EBE5D] transition-colors rounded-[2px] whitespace-nowrap shrink-0"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={getEmailHref(form)}
                      onClick={handleDirectSendClick}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#8D2363] hover:bg-[#0C0B0B] transition-colors rounded-[2px] whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium text-[#374151] border border-[#D4D0C7] hover:border-[#0C0B0B] hover:text-[#0C0B0B] transition-colors rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Preview Details
                    </button>
                  </div>
                  <p className="text-xs text-[#6B7480]">
                    Fields marked with * are required. Clicking WhatsApp or
                    Email automatically includes all your entered enquiry
                    details.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Surat Office Map Embed */}
        <div className="mt-16 pt-12 border-t border-[#E7E4DC]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0C0B0B] mb-1.5">
                Visit Our Office
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#8D2363]">
                Smart Deal Dekho Headquarters, Surat
              </h2>
            </div>
            <a
              href={CONTACT_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8D2363] hover:text-[#0C0B0B] transition-colors shrink-0"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
          <div className="w-full h-[320px] sm:h-[380px] rounded-[2px] border border-[#E7E4DC] overflow-hidden bg-[#F7F7F5]">
            <iframe
              title="Smart Deal Dekho Office Location — Fortune Mall, Pal Adajan, Surat"
              src="https://maps.google.com/maps?q=Fortune%20Mall%20Pal%20Adajan%20Galaxy%20Circle%20Surat%20Gujarat%20India&t=&z=15&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
