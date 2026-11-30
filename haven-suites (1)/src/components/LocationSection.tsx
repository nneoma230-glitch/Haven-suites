import { useState } from 'react';
import { Compass, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { CONTACT_PLACEHOLDERS } from '../data/havenData';
import { Reveal } from './Reveal';

export function LocationSection() {
  const [directionsInfoOpen, setDirectionsInfoOpen] = useState(false);

  return (
    <section id="contact" className="bg-[#FFFFFF] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Location Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <Reveal>
              <p className="text-xs font-medium tracking-[0.18em] text-[#806B56] uppercase">
                Location and Contact
              </p>
              <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] font-medium text-[#292724]">
                Find Your Way to Comfort.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#292724]/80">
                Haven Suites is situated in Port Harcourt, Rivers State—positioned for serene
                residential privacy alongside straightforward access to the city’s business and
                hospitality hubs.
              </p>

              <dl className="mt-8 space-y-5 border-t border-[#E8DCCB] pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#34483B]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#806B56]">Property Address (Placeholder)</dt>
                    <dd className="mt-0.5 text-sm text-[#292724]">
                      {CONTACT_PLACEHOLDERS.addressPlaceholder}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#34483B]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#806B56]">Nearby Landmarks (Placeholder)</dt>
                    <dd className="mt-0.5 text-sm text-[#292724]">
                      {CONTACT_PLACEHOLDERS.landmarksPlaceholder}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#34483B]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#806B56]">Reservations Desk (Placeholder)</dt>
                    <dd className="mt-0.5 text-sm text-[#292724]">
                      <a
                        href={CONTACT_PLACEHOLDERS.phoneHref}
                        className="tabular-nums underline decoration-[#E8DCCB] underline-offset-4 transition-colors hover:text-[#34483B] hover:decoration-[#34483B]"
                      >
                        {CONTACT_PLACEHOLDERS.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#34483B]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#806B56]">Email Address (Placeholder)</dt>
                    <dd className="mt-0.5 text-sm text-[#292724]">
                      <a
                        href={`mailto:${CONTACT_PLACEHOLDERS.emailPlaceholder}`}
                        className="underline decoration-[#E8DCCB] underline-offset-4 transition-colors hover:text-[#34483B] hover:decoration-[#34483B]"
                      >
                        {CONTACT_PLACEHOLDERS.emailPlaceholder}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setDirectionsInfoOpen((prev) => !prev)}
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#34483B] px-6 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#29392F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34483B]"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Get Directions</span>
                </button>

                {directionsInfoOpen && (
                  <div
                    role="status"
                    className="mt-4 border border-[#E8DCCB] bg-[#F7F3ED] p-4 text-xs leading-relaxed text-[#292724]"
                  >
                    <p className="font-medium text-[#34483B]">
                      Exact Property Pin Placeholder — Port Harcourt, Rivers State
                    </p>
                    <p className="mt-1 text-[#292724]/80">
                      Exact street coordinates and turn-by-turn Google Maps directions will be
                      linked here once the verified property pin is supplied by Haven Suites
                      management.
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Interactive Map Placeholder */}
          <div className="lg:col-span-7">
            <Reveal delayMs={100} className="h-full">
              <div className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden border border-[#E8DCCB] bg-[#F7F3ED] p-6 sm:p-8">
                {/* Architectural Cartographic Schematic SVG */}
                <svg
                  viewBox="0 0 800 500"
                  fill="none"
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover opacity-75"
                >
                  <rect width="800" height="500" fill="#F7F3ED" />
                  {/* Subtle grid lines */}
                  <path
                    d="M0 100H800M0 200H800M0 300H800M0 400H800M160 0V500M320 0V500M480 0V500M640 0V500"
                    stroke="#E8DCCB"
                    strokeWidth="1"
                  />
                  {/* Stylized Port Harcourt waterways & arterial roads */}
                  <path
                    d="M-20 420C140 380 280 430 430 370C570 315 690 360 830 300"
                    stroke="#E8DCCB"
                    strokeWidth="26"
                    strokeLinecap="round"
                  />
                  <path
                    d="M80 40C210 120 340 160 470 215C590 265 690 245 770 180"
                    stroke="#806B56"
                    strokeOpacity="0.22"
                    strokeWidth="6"
                  />
                  <path
                    d="M190 480C250 320 330 250 405 235C495 215 585 130 650 20"
                    stroke="#806B56"
                    strokeOpacity="0.18"
                    strokeWidth="4"
                  />
                  {/* Radiating proximity rings */}
                  <circle cx="405" cy="235" r="120" stroke="#34483B" strokeOpacity="0.14" strokeDasharray="5 5" />
                  <circle cx="405" cy="235" r="70" stroke="#34483B" strokeOpacity="0.24" />
                </svg>

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                  <span className="border border-[#E8DCCB] bg-[#FFFFFF]/95 px-3 py-1.5 text-xs font-medium text-[#292724]">
                    Interactive Map Placeholder
                  </span>
                  <span className="border border-[#E8DCCB] bg-[#FFFFFF]/95 px-3 py-1.5 text-xs text-[#806B56]">
                    Port Harcourt · Rivers State
                  </span>
                </div>

                {/* Centered Property Pin */}
                <div className="relative z-10 my-10 flex flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center border-2 border-[#FFFFFF] bg-[#34483B] text-[#FFFFFF] shadow-lg">
                    <MapPin className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="mt-3 border border-[#E8DCCB] bg-[#FFFFFF]/95 px-5 py-3 shadow-sm">
                    <p className="font-serif text-base font-medium text-[#292724]">Haven Suites</p>
                    <p className="mt-0.5 text-xs text-[#806B56]">
                      Port Harcourt, Rivers State, Nigeria
                    </p>
                  </div>
                </div>

                <div className="relative z-10 border-t border-[#E8DCCB] bg-[#FFFFFF]/90 px-4 py-3 text-xs text-[#806B56]">
                  Map embed placeholder — ready for verified Google Maps coordinates upon launch.
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
