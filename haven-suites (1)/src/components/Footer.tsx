import { useState } from 'react';
import { X } from 'lucide-react';
import { CONTACT_PLACEHOLDERS } from '../data/havenData';

export function Footer() {
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  return (
    <footer className="border-t border-[#E8DCCB] bg-[#292724] text-[#F7F3ED]">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2.5 text-[#FFFFFF]">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                className="h-7 w-7 shrink-0"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="28" height="28" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M9 22V10M23 22V10M9 16H23"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="square"
                />
              </svg>
              <span className="font-serif text-xl font-medium tracking-tight">
                {CONTACT_PLACEHOLDERS.brandName}
              </span>
            </a>

            <p className="mt-4 font-serif text-base italic text-[#E8DCCB]">
              {CONTACT_PLACEHOLDERS.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#E8DCCB]/75">
              A calm, contemporary serviced-apartment sanctuary offering thoughtful comfort and
              warm hospitality in Port Harcourt, Rivers State.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-medium text-[#FFFFFF]">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E8DCCB]/80">
              <li>
                <a href="#home" className="transition-colors hover:text-[#FFFFFF]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#FFFFFF]">
                  About
                </a>
              </li>
              <li>
                <a href="#apartments" className="transition-colors hover:text-[#FFFFFF]">
                  Apartments
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-[#FFFFFF]">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#FFFFFF]">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-medium text-[#FFFFFF]">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E8DCCB]/80">
              <li className="tabular-nums">
                <a
                  href={CONTACT_PLACEHOLDERS.phoneHref}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  {CONTACT_PLACEHOLDERS.phoneDisplay} (Placeholder)
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_PLACEHOLDERS.emailPlaceholder}`}
                  className="break-all transition-colors hover:text-[#FFFFFF]"
                >
                  {CONTACT_PLACEHOLDERS.emailPlaceholder}
                </a>
              </li>
              <li>{CONTACT_PLACEHOLDERS.cityRegion}</li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-medium text-[#FFFFFF]">Follow Us</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E8DCCB]/80">
              <li>
                <a
                  href="#booking-enquiry"
                  aria-label="Instagram placeholder link"
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#booking-enquiry"
                  aria-label="Facebook placeholder link"
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="#booking-enquiry"
                  aria-label="TikTok placeholder link"
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#E8DCCB]/15 pt-8 text-xs text-[#8C8983] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Haven Suites. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setPrivacyModalOpen(true)}
              className="text-left underline decoration-[#8C8983]/50 underline-offset-4 transition-colors hover:text-[#F7F3ED]"
            >
              Privacy Policy (Placeholder)
            </button>
          </div>
        </div>
      </div>

      {/* Privacy Policy Placeholder Modal */}
      {privacyModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292724]/80 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPrivacyModalOpen(false);
          }}
        >
          <div className="w-full max-w-lg border border-[#E8DCCB] bg-[#F7F3ED] p-6 text-[#292724] shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-[#E8DCCB] pb-4">
              <h3 id="privacy-modal-title" className="font-serif text-xl font-medium">
                Privacy Policy (Placeholder)
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyModalOpen(false)}
                aria-label="Close privacy policy"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#E8DCCB] bg-[#FFFFFF] text-[#292724] hover:bg-[#E8DCCB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#292724]/85">
              <p>
                This website is a frontend hospitality showcase for Haven Suites in Port Harcourt,
                Rivers State, Nigeria.
              </p>
              <p>
                Enquiry form entries are validated locally in your browser to preview your message
                or open a prefilled WhatsApp enquiry. No personal details are transmitted to a
                database or third-party payment processor by this static site.
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyModalOpen(false)}
                className="min-h-[40px] bg-[#34483B] px-5 py-2 text-sm font-medium text-[#FFFFFF] hover:bg-[#29392F]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
