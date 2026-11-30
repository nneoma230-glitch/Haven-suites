import { FormEvent, useEffect, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { APARTMENTS, CONTACT_PLACEHOLDERS } from '../data/havenData';
import { Reveal } from './Reveal';

export interface EnquiryPrefill {
  category?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}

interface BookingEnquiryFormProps {
  prefill?: EnquiryPrefill | null;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  apartmentCategory: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  apartmentCategory?: string;
  checkIn?: string;
  checkOut?: string;
}

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingEnquiryForm({ prefill }: BookingEnquiryFormProps) {
  const today = useMemo(() => getTodayIso(), []);

  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    apartmentCategory: APARTMENTS[0].categoryValue,
    checkIn: '',
    checkOut: '',
    guests: 2,
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<FormState | null>(null);

  useEffect(() => {
    if (!prefill) return;
    setForm((prev) => ({
      ...prev,
      apartmentCategory: prefill.category || prev.apartmentCategory,
      checkIn: prefill.checkIn || prev.checkIn,
      checkOut: prefill.checkOut || prev.checkOut,
      guests: prefill.guests ?? prev.guests,
    }));
    setSubmittedSummary(null);
  }, [prefill]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    if (!form.phone.trim() || digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }

    if (!form.apartmentCategory) {
      nextErrors.apartmentCategory = 'Please choose an apartment category.';
    }

    if (!form.checkIn) {
      nextErrors.checkIn = 'Please choose a check-in date.';
    } else if (form.checkIn < today) {
      nextErrors.checkIn = 'Check-in date cannot be in the past.';
    }

    if (!form.checkOut) {
      nextErrors.checkOut = 'Please choose a check-out date.';
    } else if (form.checkIn && form.checkOut <= form.checkIn) {
      nextErrors.checkOut = 'Check-out date must be after check-in date.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedSummary({ ...form });
  };

  const whatsappHref = useMemo(() => {
    const lines = [
      'Hello Haven Suites Port Harcourt,',
      'I would like to make a booking enquiry:',
      form.fullName ? `Name: ${form.fullName}` : null,
      `Apartment Category: ${form.apartmentCategory}`,
      form.checkIn ? `Check-in: ${form.checkIn}` : null,
      form.checkOut ? `Check-out: ${form.checkOut}` : null,
      `Guests: ${form.guests}`,
      form.message ? `Message: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${CONTACT_PLACEHOLDERS.whatsappDigits}?text=${encodeURIComponent(lines)}`;
  }, [form]);

  return (
    <section id="booking-enquiry" className="bg-[#F7F3ED] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xs font-medium tracking-[0.18em] text-[#806B56] uppercase">
                Reservations Enquiry
              </p>
              <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] font-medium text-[#292724]">
                Your Next Stay Starts Here.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#292724]/80">
                Share your preferred dates and apartment category below. Our hospitality team will
                respond directly to confirm availability, current rates, and arrival arrangements.
              </p>

              <div className="mt-8 border-t border-[#E8DCCB] pt-6">
                <p className="text-sm font-medium text-[#292724]">Prefer to message directly?</p>
                <p className="mt-1 text-xs leading-relaxed text-[#806B56]">
                  Send your current form details straight to our WhatsApp enquiry desk using the
                  configurable placeholder number ({CONTACT_PLACEHOLDERS.phoneDisplay}).
                </p>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[46px] items-center gap-2.5 border border-[#34483B] bg-[#FFFFFF] px-5 py-3 text-sm font-medium text-[#34483B] transition-colors duration-200 hover:bg-[#34483B] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34483B]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Enquire via WhatsApp</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <Reveal delayMs={90}>
              <div className="border border-[#E8DCCB] bg-[#FFFFFF] p-6 sm:p-8 lg:p-10">
                {submittedSummary ? (
                  <div role="status" aria-live="polite" className="space-y-5">
                    <div className="flex items-start gap-3 border border-[#34483B]/25 bg-[#F7F3ED] p-5">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#34483B]"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-serif text-xl font-medium text-[#292724]">
                          Booking Enquiry Received (Local Preview)
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#292724]/80">
                          Thank you, {submittedSummary.fullName}. Your enquiry details have been
                          prepared locally. Please note this does not represent a confirmed
                          reservation—management confirms availability and payment instructions
                          directly.
                        </p>
                      </div>
                    </div>

                    <dl className="grid grid-cols-1 gap-3 border border-[#E8DCCB] bg-[#FFFFFF] p-5 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-[#806B56]">Apartment Category</dt>
                        <dd className="font-medium text-[#292724]">
                          {submittedSummary.apartmentCategory}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#806B56]">Guests</dt>
                        <dd className="tabular-nums font-medium text-[#292724]">
                          {submittedSummary.guests}{' '}
                          {submittedSummary.guests === 1 ? 'Guest' : 'Guests'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#806B56]">Check-in</dt>
                        <dd className="tabular-nums font-medium text-[#292724]">
                          {submittedSummary.checkIn}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#806B56]">Check-out</dt>
                        <dd className="tabular-nums font-medium text-[#292724]">
                          {submittedSummary.checkOut}
                        </dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 bg-[#34483B] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#29392F]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Continue on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedSummary(null)}
                        className="inline-flex min-h-[44px] items-center border border-[#E8DCCB] px-5 py-2.5 text-sm font-medium text-[#292724] transition-colors hover:bg-[#F7F3ED]"
                      >
                        Edit Enquiry Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="enquiry-name"
                          className="mb-1.5 block text-xs font-medium text-[#292724]"
                        >
                          Full Name <span className="text-[#8F3524]">*</span>
                        </label>
                        <input
                          id="enquiry-name"
                          type="text"
                          required
                          placeholder="e.g. Chinedu Okafor"
                          value={form.fullName}
                          onChange={(e) => {
                            setForm({ ...form, fullName: e.target.value });
                            if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                          }}
                          className="min-h-[44px] w-full border border-[#E8DCCB] bg-[#F7F3ED]/40 px-3.5 py-2.5 text-sm text-[#292724] placeholder:text-[#8C8983] focus:border-[#34483B] focus:bg-[#FFFFFF] focus:outline-none"
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8F3524]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      {/* Email Address */}
                      <div>
                        <label
                          htmlFor="enquiry-email"
                          className="mb-1.5 block text-xs font-medium text-[#292724]"
                        >
                          Email Address <span className="text-[#8F3524]">*</span>
                        </label>
                        <input
                          id="enquiry-email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          className="min-h-[44px] w-full border border-[#E8DCCB] bg-[#F7F3ED]/40 px-3.5 py-2.5 text-sm text-[#292724] placeholder:text-[#8C8983] focus:border-[#34483B] focus:bg-[#FFFFFF] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8F3524]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Phone Number */}
                      <div>
                        <label
                          htmlFor="enquiry-phone"
                          className="mb-1.5 block text-xs font-medium text-[#292724]"
                        >
                          Phone Number <span className="text-[#8F3524]">*</span>
                        </label>
                        <input
                          id="enquiry-phone"
                          type="tel"
                          required
                          placeholder="+234 800 000 0000"
                          value={form.phone}
                          onChange={(e) => {
                            setForm({ ...form, phone: e.target.value });
                            if (errors.phone) setErrors({ ...errors, phone: undefined });
                          }}
                          className="tabular-nums min-h-[44px] w-full border border-[#E8DCCB] bg-[#F7F3ED]/40 px-3.5 py-2.5 text-sm text-[#292724] placeholder:text-[#8C8983] focus:border-[#34483B] focus:bg-[#FFFFFF] focus:outline-none"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8F3524]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      {/* Apartment Category */}
                      <div>
                        <label
                          htmlFor="enquiry-category"
                          className="mb-1.5 block text-xs font-medium text-[#292724]"
                        >
                          Apartment Category <span className="text-[#8F3524]">*</span>
                        </label>
                        <select
                          id="enquiry-category"
                          value={form.apartmentCategory}
                          onChange={(e) => {
                            setForm({ ...form, apartmentCategory: e.target.value });
                            if (errors.apartmentCategory)
                              setErrors({ ...errors, apartmentCategory: undefined });
                          }}
                          className="min-h-[44px] w-full border border-[#E8DCCB] bg-[#F7F3ED]/40 px-3.5 py-2.5 text-sm text-[#292724] focus:border-[#34483B] focus:bg-[#FFFFFF] focus:outline-none"
                        >
                          {APARTMENTS.map((apt) => (
                            <option key={apt.id} value={apt.categoryValue}>
                              {apt.name}
                            </option>
                          ))}
                        </select>
                        {errors.apartmentCategory && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8F3524]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.apartmentCategory}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                      {/* Check-in Date */}
                      <div>
                        <label
                          htmlFor="enquiry-checkin"
                          className="mb-1.5 block text-xs font-medium text-[#292724]"
                        >
                          Check-in Date <span className="text-[#8F3524]">*</span>
                        </label>
                        <input
                          id="enquiry-checkin"
                          type="date"
                          min={today}
                          required
                          value={form.checkIn}
                          onChange={(e) => {
                            const nextIn = e.target.value;
                            setForm((prev) => ({
                              ...prev,
                              checkIn: nextIn,
                              checkOut:
                                prev.checkOut && nextIn >= prev.checkOut ? '' : prev.checkOut,
                            }));
                            if (errors.checkIn) setErrors({ ...errors, checkIn: undefined });
                          }}
                          className="tabular-nums min-h-[44px] w-full border border-[#E8DCCB] bg-[#F7F3ED]/40 px-3.5 py-2.5 text-sm text-[#292724] focus:border-[#34483B] focus:bg-[#FFFFFF] focus:outline-none"
                        />
                        {errors.checkIn && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8F3524]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.checkIn}</span>
                          </p>
                        )}
                      </div>

                      {/* Check-out Date */}
                      <div>
                        <label
                          htmlFor="enquiry-checkout"
                          className="mb-1.5 block text-xs font-medium text-[#292724]"
                        >
                          Check-out Date <span className="text-[#8F3524]">*</span>
                        </label>
                        <input
                          id="enquiry-checkout"
                          type="date"
                          min={form.checkIn || today}
                          required
                          value={form.checkOut}
                          onChange={(e) => {
                            setForm({ ...form, checkOut: e.target.value });
                            if (errors.checkOut) setErrors({ ...errors, checkOut: undefined });
                          }}
                          className="tabular-nums min-h-[44px] w-full border border-[#E8DCCB] bg-[#F7F3ED]/40 px-3.5 py-2.5 text-sm text-[#292724] focus:border-[#34483B] focus:bg-[#FFFFFF] focus:outline-none"
                        />
                        {errors.checkOut && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8F3524]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.checkOut}</span>
                          </p>
                        )}
                      </div>

                      {/* Number of Guests */}
                      <div>
                        <label
                          htmlFor="enquiry-guests"
                          className="mb-1.5 block text-xs font-medium text-[#292724]"
                        >
                          Number of Guests
                        </label>
                        <select
                          id="enquiry-guests"
                          value={form.guests}
                          onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
                          className="tabular-nums min-h-[44px] w-full border border-[#E8DCCB] bg-[#F7F3ED]/40 px-3.5 py-2.5 text-sm text-[#292724] focus:border-[#34483B] focus:bg-[#FFFFFF] focus:outline-none"
                        >
                          {[1, 2, 3, 4, 5, 6].map((num) => (
                            <option key={num} value={num}>
                              {num} {num === 1 ? 'Guest' : 'Guests'}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Additional Message */}
                    <div>
                      <label
                        htmlFor="enquiry-message"
                        className="mb-1.5 block text-xs font-medium text-[#292724]"
                      >
                        Additional Message (Optional)
                      </label>
                      <textarea
                        id="enquiry-message"
                        rows={4}
                        placeholder="Share arrival time preferences, special requests, or extended-stay questions..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full border border-[#E8DCCB] bg-[#F7F3ED]/40 px-3.5 py-2.5 text-sm text-[#292724] placeholder:text-[#8C8983] focus:border-[#34483B] focus:bg-[#FFFFFF] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col items-stretch justify-between gap-4 border-t border-[#E8DCCB] pt-5 sm:flex-row sm:items-center">
                      <p className="text-xs text-[#8C8983]">
                        Enquiry only — no online payment or automatic booking confirmation.
                      </p>

                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-[#34483B] px-7 py-3 text-sm font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#29392F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34483B]"
                      >
                        <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Send Booking Enquiry</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
