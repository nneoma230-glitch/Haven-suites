import {
  Car,
  ShieldCheck,
  Shirt,
  Sparkles,
  Trees,
  Tv,
  UtensilsCrossed,
  Wifi,
  Wind,
  Zap,
} from 'lucide-react';
import { AMENITIES, AmenityItem } from '../data/havenData';
import { Reveal } from './Reveal';

const AMENITY_ICONS: Record<AmenityItem['iconName'], typeof Zap> = {
  Zap,
  Wifi,
  Wind,
  Tv,
  UtensilsCrossed,
  Sparkles,
  Car,
  ShieldCheck,
  Shirt,
  Trees,
};

export function AmenitiesSection() {
  return (
    <section className="bg-[#FFFFFF] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-[#E8DCCB] pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] text-[#806B56] uppercase">
                Amenities and Facilities
              </p>
              <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] font-medium text-[#292724]">
                Everything You Need for a Comfortable Stay.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#8C8983]">
              Specific unit inclusions and shared property amenities—such as outdoor relaxation
              spaces—are confirmed by management prior to check-in.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {AMENITIES.map((amenity, idx) => {
            const Icon = AMENITY_ICONS[amenity.iconName];
            return (
              <Reveal key={amenity.id} delayMs={idx * 35}>
                <div className="flex h-full flex-col justify-between border border-[#E8DCCB] bg-[#F7F3ED]/55 p-6 transition-colors duration-200 hover:border-[#806B56]/60 hover:bg-[#F7F3ED]">
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center border border-[#E8DCCB] bg-[#FFFFFF] text-[#34483B]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-medium text-[#292724]">
                      {amenity.label}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#292724]/75">
                      {amenity.description}
                    </p>
                  </div>
                  {amenity.managementConfirmedNote && (
                    <p className="mt-3 text-[11px] font-medium text-[#806B56]">
                      {amenity.managementConfirmedNote}
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
