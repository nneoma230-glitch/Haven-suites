/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AmenitiesSection } from './components/AmenitiesSection';
import { ApartmentCard } from './components/ApartmentCard';
import { ApartmentDetailsModal } from './components/ApartmentDetailsModal';
import { BookingEnquiryForm, EnquiryPrefill } from './components/BookingEnquiryForm';
import { SearchSelection } from './components/BookingSearch';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { Navbar } from './components/Navbar';
import { Reveal } from './components/Reveal';
import { Testimonials } from './components/Testimonials';
import { WelcomeSection } from './components/WelcomeSection';
import { WhatsAppButton } from './components/WhatsAppButton';
import { WhyChooseSection } from './components/WhyChooseSection';
import { APARTMENTS, Apartment } from './data/havenData';

function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function App() {
  const [selectedApartment, setSelectedApartment] = useState<Apartment | null>(null);
  const [enquiryPrefill, setEnquiryPrefill] = useState<EnquiryPrefill | null>(null);

  const handleBookApartment = (apartment: Apartment) => {
    setSelectedApartment(null);
    setEnquiryPrefill({
      category: apartment.categoryValue,
    });
    scrollToSection('booking-enquiry');
  };

  const handleSearchToEnquiry = (selection: SearchSelection) => {
    setEnquiryPrefill({
      category: selection.category,
      checkIn: selection.checkIn,
      checkOut: selection.checkOut,
      guests: selection.guests,
    });
    scrollToSection('booking-enquiry');
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F3ED] text-[#292724]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#34483B] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FFFFFF]"
      >
        Skip to main content
      </a>

      {/* Section 1: Sticky Navigation Bar */}
      <Navbar onBookStay={() => scrollToSection('booking-enquiry')} />

      <main id="main-content">
        {/* Section 2: Hero Section & Compact Booking Search */}
        <HeroSection
          onExploreApartments={() => scrollToSection('apartments')}
          onBookStay={() => scrollToSection('booking-enquiry')}
          onSearchToEnquiry={handleSearchToEnquiry}
        />

        {/* Section 3: Welcome to Haven Suites */}
        <WelcomeSection onDiscoverMore={() => scrollToSection('experiences')} />

        {/* Section 4: Explore Our Apartments */}
        <section id="apartments" className="bg-[#FFFFFF] py-20 lg:py-28">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 border-b border-[#E8DCCB] pb-8 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-[0.18em] text-[#806B56] uppercase">
                    Explore Our Apartments
                  </p>
                  <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] font-medium text-[#292724]">
                    Find Your Perfect Space.
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#292724]/80">
                    Whether you’re travelling alone, spending time with loved ones or planning an
                    extended stay, discover a space that feels just right.
                  </p>
                </div>
                <p className="max-w-xs text-xs leading-relaxed text-[#8C8983]">
                  All nightly rates shown are illustrative sample prices in Nigerian Naira and are
                  confirmed upon booking enquiry.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
              {APARTMENTS.map((apartment, idx) => (
                <Reveal key={apartment.id} delayMs={idx * 70} className="h-full">
                  <ApartmentCard
                    apartment={apartment}
                    onViewDetails={(apt) => setSelectedApartment(apt)}
                    onBookNow={handleBookApartment}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: The Haven Experience */}
        <ExperienceSection />

        {/* Section 6: Amenities and Facilities */}
        <AmenitiesSection />

        {/* Section 7: Photo Gallery & Lightbox */}
        <Gallery />

        {/* Section 8: Why Choose Haven Suites? */}
        <WhyChooseSection />

        {/* Section 9: Guest Testimonials */}
        <Testimonials />

        {/* Section 10: Location and Contact */}
        <LocationSection />

        {/* Section 11: Booking Enquiry Section */}
        <BookingEnquiryForm prefill={enquiryPrefill} />
      </main>

      {/* Section 12: Footer */}
      <Footer />

      {/* Apartment Details Modal */}
      <ApartmentDetailsModal
        apartment={selectedApartment}
        onClose={() => setSelectedApartment(null)}
        onBookEnquiry={handleBookApartment}
      />

      {/* Persistent WhatsApp Enquiry Action */}
      <WhatsAppButton />
    </div>
  );
}
