import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  Youtube,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import {
  BUDGET_RANGES,
  EventCategory,
  GUEST_COUNTS,
} from '../data/zynoraData';

export interface InquiryPreFill {
  eventType?: EventCategory;
  note?: string;
  triggerId: number;
}

interface InquirySectionProps {
  prefill?: InquiryPreFill;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  tentativeDate: string;
  guestCount: string;
  budgetRange: string;
  location: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  eventType?: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  phone: '',
  email: '',
  eventType: 'Weddings & Celebrations',
  tentativeDate: '',
  guestCount: '300 – 750 Guests',
  budgetRange: '₹5 Lakhs – ₹12 Lakhs',
  location: '',
  message: '',
};

function validateField(
  name: keyof FormState,
  value: string
): string | undefined {
  const trimmed = value.trim();
  if (name === 'fullName') {
    if (!trimmed) return 'Please enter your full name.';
    if (trimmed.length < 2) return 'Name should be at least 2 characters.';
  }
  if (name === 'phone') {
    if (!trimmed) return 'Please provide a phone or WhatsApp number.';
    const digits = trimmed.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      return 'Enter a valid 10-digit mobile or WhatsApp number.';
    }
  }
  if (name === 'email' && trimmed) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) {
      return 'Please enter a valid email address (or leave it blank).';
    }
  }
  if (name === 'eventType' && !trimmed) {
    return 'Please select an event type.';
  }
  return undefined;
}

export const InquirySection: React.FC<InquirySectionProps> = ({ prefill }) => {
  const { data, addInquiry } = useSiteData();
  const brandInfo = data.brandInfo;
  const eventTypeOptions = useMemo(() => {
    const titles = data.services.map((s) => s.title);
    if (!titles.includes('Other / Custom Gathering')) {
      return [...titles, 'Other / Custom Gathering'];
    }
    return titles;
  }, [data.services]);

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<FormState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [highlightPulse, setHighlightPulse] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  // Sync prefilled service or portfolio reference when user clicks "Inquire About This"
  useEffect(() => {
    if (!prefill || prefill.triggerId === 0) return;

    setSubmittedRef(null);
    setSubmittedSnapshot(null);
    setForm((prev) => ({
      ...prev,
      eventType: prefill.eventType ?? prev.eventType,
      message: prefill.note ? prefill.note : prev.message,
    }));

    setHighlightPulse(true);
    const pulseTimer = window.setTimeout(() => setHighlightPulse(false), 1500);
    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 500);

    return () => {
      window.clearTimeout(pulseTimer);
      window.clearTimeout(focusTimer);
    };
  }, [prefill]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    const field = name as keyof FormState;
    setForm((prev) => ({ ...prev, [field]: value }));

    if (touched[field]) {
      const err = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const field = e.target.name as keyof FormState;
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, form[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: FormErrors = {
      fullName: validateField('fullName', form.fullName),
      phone: validateField('phone', form.phone),
      email: validateField('email', form.email),
      eventType: validateField('eventType', form.eventType),
    };

    setErrors(nextErrors);
    setTouched({
      fullName: true,
      phone: true,
      email: true,
      eventType: true,
    });

    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) return;

    const record = addInquiry(form);
    setSubmittedSnapshot({ ...form });
    setSubmittedRef(record.refCode);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setSubmittedSnapshot(null);
    setForm(INITIAL_FORM);
    setTouched({});
    setErrors({});
  };

  // Live pre-filled WhatsApp inquiry message generated from current form values
  const whatsappMessageText = useMemo(() => {
    const source = submittedSnapshot ?? form;
    const lines = [
      `Hello ${brandInfo.name} Team,`,
      `I would like to inquire about *${source.eventType || 'an upcoming event'}*.`,
      source.fullName.trim() ? `• Name: ${source.fullName.trim()}` : null,
      source.phone.trim() ? `• Contact: ${source.phone.trim()}` : null,
      source.tentativeDate
        ? `• Tentative Date: ${source.tentativeDate}`
        : '• Tentative Date: To be finalized',
      source.guestCount ? `• Estimated Guests: ${source.guestCount}` : null,
      source.budgetRange ? `• Budget Range: ${source.budgetRange}` : null,
      source.location.trim()
        ? `• Location / Venue: ${source.location.trim()}`
        : `• Location: ${brandInfo.city}`,
      source.message.trim() ? `• Notes: ${source.message.trim()}` : null,
    ].filter(Boolean);

    return lines.join('\n');
  }, [form, submittedSnapshot, brandInfo.name, brandInfo.city]);

  const whatsappHref = useMemo(() => {
    return `https://wa.me/${brandInfo.whatsappNumber}?text=${encodeURIComponent(
      whatsappMessageText
    )}`;
  }, [whatsappMessageText, brandInfo.whatsappNumber]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(brandInfo.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Fallback for restricted clipboard contexts
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="inquire"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24"
      aria-labelledby="inquire-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6923A]">
            Connect & Book
          </p>
          <h2
            id="inquire-heading"
            className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#14211C] sm:text-4xl lg:text-[2.75rem]"
          >
            Tell Us About Your Event
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4E5D57] sm:text-base">
            Share a few details below for a tailored concept & itemized quote—or connect directly with our Manjeri planning desk on WhatsApp or phone.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Event Inquiry Form */}
          <div
            className={`rounded-3xl border bg-white p-6 shadow-sm transition-all duration-500 sm:p-8 lg:col-span-7 ${
              highlightPulse
                ? 'border-[#0F4C3A] ring-4 ring-[#0F4C3A]/15'
                : 'border-[#E5DFD3]'
            }`}
          >
            {submittedRef && submittedSnapshot ? (
              <div
                className="animate-fade-up space-y-6"
                role="status"
                aria-live="polite"
              >
                <div className="flex items-start gap-4 rounded-2xl border border-[#0F4C3A]/20 bg-[#E9F1ED] p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0F4C3A] text-white">
                    <CheckCircle2 className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C3A]">
                      Inquiry Logged • Ref #{submittedRef}
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-semibold text-[#14211C]">
                      Thank you, {submittedSnapshot.fullName}!
                    </h3>
                    <p className="mt-1 text-sm text-[#374640]">
                      Your event brief is ready. Our lead coordinator in Manjeri typically responds within 4 business hours.
                    </p>
                  </div>
                </div>

                {/* Confirmation Summary */}
                <div className="rounded-2xl border border-[#E5DFD3] bg-[#FAF8F4] p-5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#4E5D57]">
                    Inquiry Summary
                  </h4>
                  <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#4E5D57]">Event Type</dt>
                      <dd className="font-semibold text-[#14211C]">
                        {submittedSnapshot.eventType}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4E5D57]">Phone / WhatsApp</dt>
                      <dd className="font-semibold text-[#14211C]">
                        {submittedSnapshot.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4E5D57]">Tentative Date</dt>
                      <dd className="font-semibold text-[#14211C]">
                        {submittedSnapshot.tentativeDate || 'Flexible / To be discussed'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4E5D57]">Scale & Budget</dt>
                      <dd className="font-semibold text-[#14211C]">
                        {submittedSnapshot.guestCount} • {submittedSnapshot.budgetRange}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#4E5D57]">Location / Venue</dt>
                      <dd className="font-semibold text-[#14211C]">
                        {submittedSnapshot.location || 'Manjeri / Malappuram (Venue suggestions welcome)'}
                      </dd>
                    </div>
                    {submittedSnapshot.message && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-[#4E5D57]">Notes</dt>
                        <dd className="text-[#2A3933]">
                          {submittedSnapshot.message}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0F4C3A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0A382B]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send This Brief on WhatsApp Now</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer rounded-full border border-[#D7CFC0] bg-white px-6 py-3.5 text-sm font-semibold text-[#14211C] transition-colors hover:bg-[#FAF8F4]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#14211C]">
                      Event Inquiry Form
                    </h3>
                    <p className="text-xs text-[#4E5D57]">
                      Fields marked with <span className="text-[#B42318]">*</span> are required
                    </p>
                  </div>
                  <span className="hidden items-center gap-1.5 rounded-full bg-[#E9F1ED] px-3 py-1 text-xs font-semibold text-[#0F4C3A] sm:inline-flex">
                    <Sparkles className="h-3.5 w-3.5 text-[#C6923A]" />
                    Free Consultation
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#2A3933]"
                    >
                      Full Name <span className="text-[#B42318]">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="e.g., Muhammed Rashad"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      className={`w-full rounded-xl border bg-[#FAF8F4]/70 px-4 py-2.5 text-sm text-[#14211C] placeholder:text-[#84928B] focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.fullName
                          ? 'border-[#B42318] focus:ring-[#B42318]/20'
                          : 'border-[#D9D1C3] focus:border-[#0F4C3A] focus:ring-[#0F4C3A]/15'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="fullName-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-[#B42318]"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Phone / WhatsApp */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#2A3933]"
                    >
                      Phone / WhatsApp <span className="text-[#B42318]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="+91 98470 00000"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      className={`w-full rounded-xl border bg-[#FAF8F4]/70 px-4 py-2.5 text-sm text-[#14211C] placeholder:text-[#84928B] focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? 'border-[#B42318] focus:ring-[#B42318]/20'
                          : 'border-[#D9D1C3] focus:border-[#0F4C3A] focus:ring-[#0F4C3A]/15'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="phone-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-[#B42318]"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Email (Optional) */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#2A3933]"
                    >
                      Email <span className="font-normal text-[#4E5D57]">(Optional)</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={`w-full rounded-xl border bg-[#FAF8F4]/70 px-4 py-2.5 text-sm text-[#14211C] placeholder:text-[#84928B] focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.email
                          ? 'border-[#B42318] focus:ring-[#B42318]/20'
                          : 'border-[#D9D1C3] focus:border-[#0F4C3A] focus:ring-[#0F4C3A]/15'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="email-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-[#B42318]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Event Type */}
                  <div>
                    <label
                      htmlFor="eventType"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#2A3933]"
                    >
                      Event Type <span className="text-[#B42318]">*</span>
                    </label>
                    <select
                      id="eventType"
                      name="eventType"
                      value={form.eventType}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.eventType)}
                      className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4]/70 px-4 py-2.5 text-sm text-[#14211C] focus:border-[#0F4C3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
                    >
                      {eventTypeOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Tentative Date */}
                  <div>
                    <label
                      htmlFor="tentativeDate"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#2A3933]"
                    >
                      Tentative Event Date
                    </label>
                    <div className="relative">
                      <input
                        id="tentativeDate"
                        name="tentativeDate"
                        type="date"
                        value={form.tentativeDate}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4]/70 px-4 py-2.5 text-sm text-[#14211C] focus:border-[#0F4C3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
                      />
                    </div>
                  </div>

                  {/* Estimated Guest Count */}
                  <div>
                    <label
                      htmlFor="guestCount"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#2A3933]"
                    >
                      Estimated Guest Count
                    </label>
                    <select
                      id="guestCount"
                      name="guestCount"
                      value={form.guestCount}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4]/70 px-4 py-2.5 text-sm text-[#14211C] focus:border-[#0F4C3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
                    >
                      {GUEST_COUNTS.map((count) => (
                        <option key={count} value={count}>
                          {count}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Budget Range */}
                  <div>
                    <label
                      htmlFor="budgetRange"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#2A3933]"
                    >
                      Budget Comfort Range
                    </label>
                    <select
                      id="budgetRange"
                      name="budgetRange"
                      value={form.budgetRange}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4]/70 px-4 py-2.5 text-sm text-[#14211C] focus:border-[#0F4C3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
                    >
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Location / Venue */}
                  <div>
                    <label
                      htmlFor="location"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#2A3933]"
                    >
                      Location / Venue
                    </label>
                    <input
                      id="location"
                      name="location"
                      type="text"
                      value={form.location}
                      onChange={handleChange}
                      placeholder="e.g., Manjeri, Kottakkal, Calicut"
                      className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4]/70 px-4 py-2.5 text-sm text-[#14211C] placeholder:text-[#84928B] focus:border-[#0F4C3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
                    />
                  </div>
                </div>

                {/* Message / Notes */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#2A3933]"
                  >
                    Message / Theme Ideas / Notes
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share your vision, ceremony schedule, or specific services needed (decor, AV, catering, full planning)..."
                    className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4]/70 px-4 py-2.5 text-sm text-[#14211C] placeholder:text-[#84928B] focus:border-[#0F4C3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
                  />
                </div>

                <div className="flex flex-col items-stretch justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0F4C3A] px-8 py-3.5 text-sm font-semibold text-[#FAF8F4] shadow-md transition-all duration-200 hover:bg-[#0A382B] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C3A] focus-visible:ring-offset-2"
                  >
                    <Send className="h-4 w-4" />
                    <span>Request Proposal & Availability</span>
                  </button>
                  <span className="text-center text-xs text-[#4E5D57] sm:text-right">
                    No spam • Reply within 4 hrs
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* Right: Direct Connect Options + Live WhatsApp Generator */}
          <aside className="space-y-5 lg:col-span-5" aria-label="Direct contact options">
            {/* Live Pre-Filled WhatsApp Card */}
            <div className="rounded-3xl border border-[#0F4C3A]/20 bg-[#0F4C3A] p-6 text-[#FAF8F4] shadow-md sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#DFB56C]">
                  <MessageCircle className="h-4 w-4" />
                  Instant WhatsApp Connect
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white/90">
                  Live Sync
                </span>
              </div>
              <h3 className="font-display mt-2 text-2xl font-semibold text-white">
                Send Your Brief Directly to Our Producer
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#FAF8F4]/80">
                As you fill the form, your WhatsApp message below updates automatically—tap once to chat with our Manjeri desk.
              </p>

              <div className="mt-4 rounded-2xl border border-white/15 bg-black/20 p-3.5 font-mono text-[11px] leading-relaxed text-[#FAF8F4]/90 whitespace-pre-line">
                {whatsappMessageText}
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#DFB56C] px-5 py-3 text-sm font-bold text-[#14211C] transition-colors hover:bg-[#e8c37f]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Open Pre-Filled WhatsApp Chat</span>
              </a>
            </div>

            {/* Direct Call, Email Copy & Office Info */}
            <div className="rounded-3xl border border-[#E5DFD3] bg-white p-6 shadow-xs sm:p-7">
              <h3 className="font-display text-2xl font-semibold text-[#14211C]">
                Direct Planning Desk
              </h3>

              <div className="mt-4 space-y-3">
                {/* Click to Call */}
                <a
                  href={brandInfo.phoneHref}
                  className="flex items-center justify-between rounded-2xl border border-[#E5DFD3] bg-[#FAF8F4] p-3.5 transition-colors hover:border-[#0F4C3A]/40 hover:bg-[#E9F1ED]/50"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F4C3A] text-white">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[#4E5D57]">
                        Call / Consultation
                      </p>
                      <p className="text-sm font-bold text-[#14211C]">
                        {brandInfo.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#0F4C3A]">
                    Call Now →
                  </span>
                </a>

                {/* Copy Email */}
                <div className="flex items-center justify-between rounded-2xl border border-[#E5DFD3] bg-[#FAF8F4] p-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F1ED] text-[#0F4C3A]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#4E5D57]">
                        Email Inquiries
                      </p>
                      <p className="truncate text-sm font-semibold text-[#14211C]">
                        {brandInfo.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy Zynora email address"
                    className="ml-2 inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#D9D1C3] bg-white px-3 py-1.5 text-xs font-semibold text-[#14211C] transition-colors hover:border-[#0F4C3A] hover:text-[#0F4C3A]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#0F4C3A]" />
                        <span className="text-[#0F4C3A]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Studio Location & Hours */}
              <div className="mt-5 space-y-2.5 border-t border-[#E5DFD3] pt-4 text-xs text-[#4E5D57]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6923A]" />
                  <span>{brandInfo.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#C6923A]" />
                  <span>{brandInfo.hours}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 shrink-0 text-[#C6923A]" />
                  <span>Walk-in studio consultations available by appointment</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-5 flex items-center gap-2.5 border-t border-[#E5DFD3] pt-4">
                <span className="text-xs font-semibold text-[#4E5D57]">Follow:</span>
                <a
                  href={brandInfo.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Zynora on Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5DFD3] text-[#374640] transition-colors hover:border-[#0F4C3A] hover:text-[#0F4C3A]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={brandInfo.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Zynora on YouTube"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5DFD3] text-[#374640] transition-colors hover:border-[#0F4C3A] hover:text-[#0F4C3A]"
                >
                  <Youtube className="h-4 w-4" />
                </a>
                <a
                  href={brandInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Zynora on LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5DFD3] text-[#374640] transition-colors hover:border-[#0F4C3A] hover:text-[#0F4C3A]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
