import { ArrowDownRight } from 'lucide-react';
import { SITE_IMAGES } from '../data/havenData';
import { BookingSearch, SearchSelection } from './BookingSearch';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExploreApartments: () => void;
  onBookStay: () => void;
  onSearchToEnquiry: (selection: SearchSelection) => void;
}

export function HeroSection({
  onExploreApartments,
  onBookStay,
  onSearchToEnquiry,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[820px] flex-col justify-between overflow-hidden bg-[#292724] pt-24 pb-10 lg:min-h-[880px] lg:pt-32 lg:pb-12"
    >
      {/* Full-bleed Architectural Photography */}
      <div className="absolute inset-0 z-0">
        <ResilientImage
          src={SITE_IMAGES.heroLiving}
          alt="Spacious luxury Nigerian serviced apartment living room at Haven Suites in Port Harcourt with warm neutral furnishings and afternoon sunlight"
          loading="eager"
          fallbackTitle="Haven Suites — Port Harcourt"
          className="h-full w-full object-cover object-center"
        />
        {/* Measured scrim for WCAG AA legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#292724]/70 via-[#292724]/45 to-[#292724]/85"
        />
      </div>

      {/* Hero Editorial Copy */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-4 py-10 sm:px-6 lg:px-10 lg:py-16">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-medium tracking-[0.18em] text-[#E8DCCB] uppercase">
            Port Harcourt · Rivers State, Nigeria
          </p>
          <h1 className="font-serif text-[clamp(2.25rem,4.4vw,3.85rem)] leading-[1.08] font-medium tracking-tight text-[#FFFFFF]">
            Escape the Ordinary. Experience Exceptional Comfort.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F7F3ED]/90 sm:text-lg">
            Discover a peaceful retreat where luxury, relaxation and convenience come together. Your
            perfect stay awaits at Haven Suites, Port Harcourt.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreApartments}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-[#34483B] px-7 py-3.5 text-sm font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#29392F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F3ED]"
            >
              <span>Explore Apartments</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onBookStay}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap border border-[#F7F3ED]/75 bg-[#292724]/30 px-7 py-3.5 text-sm font-medium text-[#FFFFFF] backdrop-blur-sm transition-colors duration-200 hover:bg-[#F7F3ED] hover:text-[#292724] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F3ED]"
            >
              Book Your Stay
            </button>
          </div>
        </div>
      </div>

      {/* Compact Booking Search Bar anchored at bottom of hero */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <BookingSearch onProceedToEnquiry={onSearchToEnquiry} />
      </div>
    </section>
  );
}
