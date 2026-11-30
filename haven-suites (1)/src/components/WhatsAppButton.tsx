import { MessageCircle } from 'lucide-react';
import { CONTACT_PLACEHOLDERS } from '../data/havenData';

export function WhatsAppButton() {
  const href = `https://wa.me/${CONTACT_PLACEHOLDERS.whatsappDigits}?text=${encodeURIComponent(
    'Hello Haven Suites Port Harcourt, I would like to enquire about apartment availability.',
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Haven Suites on WhatsApp"
      className="fixed right-4 bottom-4 z-30 inline-flex h-12 items-center gap-2 border border-[#E8DCCB]/40 bg-[#34483B] px-4 text-sm font-medium text-[#FFFFFF] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#29392F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34483B] sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
