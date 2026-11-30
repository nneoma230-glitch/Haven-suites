import { BedDouble, KeyRound, LampFloor, LayoutGrid, Leaf, Smile } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/havenData';
import { Reveal } from './Reveal';

const REASON_ICONS = {
  BedDouble,
  Leaf,
  LampFloor,
  KeyRound,
  LayoutGrid,
  Smile,
};

export function WhyChooseSection() {
  return (
    <section className="bg-[#34483B] py-20 text-[#F7F3ED] lg:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[#E8DCCB] uppercase">
              Why Choose Haven Suites
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] font-medium text-[#FFFFFF]">
              Your Comfort Is Our Priority.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-[#E8DCCB]/20 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = REASON_ICONS[item.iconName];
            return (
              <Reveal key={item.id} delayMs={idx * 45}>
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#E8DCCB]/30 bg-[#FFFFFF]/5 text-[#E8DCCB]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-[#FFFFFF]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#E8DCCB]/90">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
