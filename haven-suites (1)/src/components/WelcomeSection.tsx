import { ArrowRight } from 'lucide-react';
import { SITE_IMAGES } from '../data/havenData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface WelcomeSectionProps {
  onDiscoverMore: () => void;
}

export function WelcomeSection({ onDiscoverMore }: WelcomeSectionProps) {
  return (
    <section id="about" className="bg-[#F7F3ED] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Brand Story */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xs font-medium tracking-[0.18em] text-[#806B56] uppercase">
                Welcome to Haven Suites
              </p>
              <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] font-medium text-[#292724]">
                More Than Accommodation. A Place to Unwind.
              </h2>
              <p className="mt-6 text-base leading-[1.7] text-[#292724]/85">
                At Haven Suites, we believe that where you stay should be just as memorable as where
                you go. Our thoughtfully designed apartments combine modern comfort, privacy and
                warm hospitality to create a peaceful home away from home.
              </p>
              <p className="mt-4 text-base leading-[1.7] text-[#806B56]">
                Designed for business travellers, families, and discerning guests visiting Port
                Harcourt, every suite balances natural stone, warm timber, and unhurried residential
                calm—offering a refined alternative to conventional hotel corridors.
              </p>

              <div className="mt-8 border-t border-[#E8DCCB] pt-6">
                <p className="font-serif text-lg italic text-[#34483B]">
                  “Your Private Escape. Your Place of Comfort.”
                </p>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onDiscoverMore}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#34483B] bg-transparent px-6 py-3 text-sm font-medium text-[#34483B] transition-colors duration-200 hover:bg-[#34483B] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34483B]"
                >
                  <span>Discover More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Overlapping Asymmetric Photography */}
          <div className="lg:col-span-7">
            <Reveal delayMs={120}>
              <div className="relative pb-10 sm:pr-8 sm:pb-14">
                <div className="aspect-[4/3] overflow-hidden bg-[#E8DCCB]">
                  <ResilientImage
                    src={SITE_IMAGES.oneBedroomLounge}
                    alt="Warm residential lounge inside Haven Suites with timber partitions, boucle armchair and soft cove lighting"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                  />
                </div>

                {/* Overlapping supporting photograph */}
                <div className="relative z-10 mt-4 ml-auto w-[72%] border-8 border-[#F7F3ED] bg-[#E8DCCB] shadow-[0_20px_50px_-15px_rgba(41,39,36,0.22)] sm:absolute sm:right-0 sm:bottom-0 sm:mt-0 sm:w-[46%]">
                  <div className="aspect-[4/3] overflow-hidden">
                    <ResilientImage
                      src={SITE_IMAGES.kitchenSpaDetail}
                      alt="Fluted oak kitchen cabinetry, travertine stone counter and spa bathroom towels at Haven Suites"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
