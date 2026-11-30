import { Check, Users } from 'lucide-react';
import { Apartment, formatNaira } from '../data/havenData';
import { ResilientImage } from './ResilientImage';

interface ApartmentCardProps {
  apartment: Apartment;
  onViewDetails: (apartment: Apartment) => void;
  onBookNow: (apartment: Apartment) => void;
}

export function ApartmentCard({
  apartment,
  onViewDetails,
  onBookNow,
}: ApartmentCardProps) {
  return (
    <article className="group flex h-full flex-col border border-[#E8DCCB] bg-[#FFFFFF] transition-colors duration-200 hover:border-[#806B56]/50">
      {/* Large Apartment Photograph */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E8DCCB]">
        <ResilientImage
          src={apartment.primaryImage}
          alt={apartment.primaryImageAlt}
          fallbackTitle={apartment.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          {/* Unboxed metadata line per Zero-Pill Discipline */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#806B56]">
            <span>{apartment.bedroomsLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              Up to {apartment.maxGuests} Guests
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{apartment.areaSqm} m²</span>
          </div>

          <h3 className="mt-2 font-serif text-2xl font-medium text-[#292724]">
            {apartment.name}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#292724]/80">
            {apartment.shortDescription}
          </p>

          {/* Key Amenities Grid */}
          <ul
            aria-label={`${apartment.name} key amenities`}
            className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#E8DCCB]/80 pt-4 text-xs text-[#292724]/85"
          >
            {apartment.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#34483B]" aria-hidden="true" />
                <span className="truncate">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Sample Price & Actions */}
        <div className="mt-6 border-t border-[#E8DCCB] pt-5">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <span className="tabular-nums font-serif text-xl font-medium text-[#292724]">
                {formatNaira(apartment.sampleNightlyPriceNaira)}
              </span>
              <span className="ml-1.5 text-xs text-[#8C8983]">/ night</span>
            </div>
            <span className="text-[11px] font-medium text-[#806B56]">
              Illustrative sample rate
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onViewDetails(apartment)}
              className="inline-flex min-h-[44px] items-center justify-center border border-[#292724]/25 bg-transparent px-4 py-2.5 text-sm font-medium text-[#292724] transition-colors duration-200 hover:border-[#292724] hover:bg-[#F7F3ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34483B]"
            >
              View Details
            </button>
            <button
              type="button"
              onClick={() => onBookNow(apartment)}
              className="inline-flex min-h-[44px] items-center justify-center bg-[#34483B] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#29392F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34483B]"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
