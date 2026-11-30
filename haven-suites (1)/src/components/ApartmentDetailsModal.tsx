import { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Maximize2, Users, X } from 'lucide-react';
import { Apartment, formatNaira } from '../data/havenData';
import { ResilientImage } from './ResilientImage';

interface ApartmentDetailsModalProps {
  apartment: Apartment | null;
  onClose: () => void;
  onBookEnquiry: (apartment: Apartment) => void;
}

export function ApartmentDetailsModal({
  apartment,
  onClose,
  onBookEnquiry,
}: ApartmentDetailsModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [apartment?.id]);

  useEffect(() => {
    if (!apartment) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev + 1) % apartment.galleryImages.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveImageIndex(
          (prev) => (prev - 1 + apartment.galleryImages.length) % apartment.galleryImages.length,
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [apartment, onClose]);

  if (!apartment) return null;

  const activePhoto = apartment.galleryImages[activeImageIndex] || apartment.galleryImages[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="apartment-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#292724]/75 p-4 backdrop-blur-xs sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#E8DCCB] bg-[#F7F3ED] text-[#292724] shadow-2xl">
        {/* Top Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E8DCCB] bg-[#F7F3ED]/95 px-6 py-4 backdrop-blur-sm">
          <div>
            <p className="text-xs font-medium text-[#806B56]">
              {apartment.bedroomsLabel} · Up to {apartment.maxGuests} Guests
            </p>
            <h3 id="apartment-modal-title" className="font-serif text-2xl font-medium text-[#292724]">
              {apartment.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close apartment details"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#E8DCCB] bg-[#FFFFFF] text-[#292724] transition-colors hover:bg-[#E8DCCB] focus-visible:outline-2 focus-visible:outline-[#34483B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Image Showcase */}
        <div className="relative bg-[#E8DCCB]">
          <div className="aspect-[16/10] w-full overflow-hidden">
            <ResilientImage
              src={activePhoto.src}
              alt={activePhoto.alt}
              fallbackTitle={apartment.name}
              className="h-full w-full object-cover"
            />
          </div>

          {apartment.galleryImages.length > 1 && (
            <div className="flex items-center justify-between border-t border-[#E8DCCB] bg-[#FFFFFF] px-6 py-3">
              <p className="text-xs font-medium text-[#806B56]">{activePhoto.caption}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous apartment photograph"
                  onClick={() =>
                    setActiveImageIndex(
                      (prev) =>
                        (prev - 1 + apartment.galleryImages.length) %
                        apartment.galleryImages.length,
                    )
                  }
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#E8DCCB] text-[#292724] transition-colors hover:bg-[#F7F3ED]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="tabular-nums text-xs text-[#8C8983]">
                  {activeImageIndex + 1} / {apartment.galleryImages.length}
                </span>
                <button
                  type="button"
                  aria-label="Next apartment photograph"
                  onClick={() =>
                    setActiveImageIndex((prev) => (prev + 1) % apartment.galleryImages.length)
                  }
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#E8DCCB] text-[#292724] transition-colors hover:bg-[#F7F3ED]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Details Body */}
        <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <h4 className="font-serif text-xl font-medium text-[#292724]">Suite Overview</h4>
            <p className="mt-3 text-sm leading-[1.7] text-[#292724]/85">
              {apartment.fullDescription}
            </p>

            <h4 className="mt-6 font-serif text-xl font-medium text-[#292724]">
              Suite Inclusions & Features
            </h4>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {apartment.allAmenities.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#292724]/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#34483B]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <div className="border border-[#E8DCCB] bg-[#FFFFFF] p-6">
              <p className="text-xs font-medium text-[#806B56]">Illustrative Nightly Rate</p>
              <p className="tabular-nums mt-1 font-serif text-3xl font-medium text-[#292724]">
                {formatNaira(apartment.sampleNightlyPriceNaira)}
                <span className="font-sans text-sm font-normal text-[#8C8983]"> / night</span>
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#8C8983]">
                Sample pricing is indicative only. Seasonal adjustments, length-of-stay discounts,
                and confirmed rates are provided directly by management upon enquiry.
              </p>

              <div className="mt-5 space-y-2.5 border-t border-[#E8DCCB] pt-4 text-sm text-[#292724]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-[#806B56]">
                    <Users className="h-4 w-4" aria-hidden="true" />
                    Guest Capacity
                  </span>
                  <span className="tabular-nums font-medium">
                    Up to {apartment.maxGuests} Guests
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-[#806B56]">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    Approximate Area
                  </span>
                  <span className="tabular-nums font-medium">{apartment.areaSqm} m²</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onBookEnquiry(apartment)}
                className="mt-6 flex min-h-[48px] w-full items-center justify-center bg-[#34483B] px-5 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#29392F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34483B]"
              >
                Make a Booking Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
