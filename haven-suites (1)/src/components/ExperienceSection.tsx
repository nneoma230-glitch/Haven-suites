import {
  Armchair,
  Coffee,
  HeartHandshake,
  ShieldCheck,
  Sun,
  Tv,
} from 'lucide-react';
import { EXPERIENCES, ExperienceItem, SITE_IMAGES } from '../data/havenData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

const ICON_MAP: Record<ExperienceItem['iconName'], typeof Sun> = {
  Sun,
  Armchair,
  ShieldCheck,
  Coffee,
  Tv,
  HeartHandshake,
};

export function ExperienceSection() {
  return (
    <section id="experiences" className="bg-[#E8DCCB]/40 py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Editorial Intro + Visual Anchor */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-xs font-medium tracking-[0.18em] text-[#806B56] uppercase">
                The Haven Experience
              </p>
              <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15] font-medium text-[#292724]">
                Designed for Rest. Created for Living.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#292724]/80">
                Beyond spacious rooms, Haven Suites shapes an unhurried rhythm of stay—where calm
                interiors, thoughtful privacy, and attentive care let you settle in naturally.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delayMs={100}>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[4/3] overflow-hidden bg-[#E8DCCB]">
                  <ResilientImage
                    src={SITE_IMAGES.premiumTerrace}
                    alt="Golden sunset terrace lounge at Haven Suites overlooking Port Harcourt greenery"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden bg-[#E8DCCB]">
                  <ResilientImage
                    src={SITE_IMAGES.twoBedroomDining}
                    alt="Warm walnut dining table and sunlit living space inside Haven Suites"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Six Lifestyle Pillars */}
        <div className="mt-14 grid grid-cols-1 gap-px bg-[#806B56]/20 md:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCES.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <Reveal key={item.id} delayMs={idx * 50} className="h-full">
                <article className="flex h-full flex-col justify-between bg-[#F7F3ED] p-7 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="tabular-nums font-serif text-sm font-medium text-[#806B56]">
                        {item.index}.
                      </span>
                      <Icon className="h-5 w-5 text-[#34483B]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-medium text-[#292724]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#292724]/80">
                      {item.description}
                    </p>
                  </div>
                  {item.note && (
                    <p className="mt-4 border-t border-[#E8DCCB] pt-3 text-xs text-[#806B56]">
                      {item.note}
                    </p>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
