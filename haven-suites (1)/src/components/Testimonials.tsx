import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../data/havenData';
import { Reveal } from './Reveal';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SAMPLE_TESTIMONIALS.length);
  };

  const activeReview = SAMPLE_TESTIMONIALS[activeIndex];

  return (
    <section className="bg-[#E8DCCB]/35 py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-[#806B56]/20 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#806B56] uppercase">
                Guest Perspectives
              </p>
              <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] font-medium text-[#292724]">
                Experiences Worth Remembering.
              </h2>
            </div>
            <p className="text-xs font-medium text-[#806B56]">
              Sample Demonstration Testimonials · Placeholder Preview
            </p>
          </div>
        </Reveal>

        {/* Responsive Carousel & Overview */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Active Featured Carousel Card */}
          <div className="border border-[#E8DCCB] bg-[#FFFFFF] p-7 sm:p-10 lg:col-span-8">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-1 text-[#806B56]" aria-label={`${activeReview.rating} out of 5 stars`}>
                {Array.from({ length: activeReview.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-[#806B56]" aria-hidden="true" />
                ))}
              </div>
              <span className="text-xs text-[#8C8983]">
                {activeReview.stayContext}
              </span>
            </div>

            <blockquote className="mt-6 font-serif text-xl leading-relaxed text-[#292724] sm:text-2xl">
              “{activeReview.quote}”
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8DCCB] pt-6">
              <div className="flex items-center gap-3.5">
                <div
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center border border-[#806B56]/30 bg-[#F7F3ED] font-serif text-sm font-medium text-[#34483B]"
                >
                  {activeReview.initials}
                </div>
                <div>
                  <p className="text-sm font-medium text-[#292724]">{activeReview.guestName}</p>
                  <p className="text-xs text-[#8C8983]">Illustrative sample testimonial</p>
                </div>
              </div>

              {/* Carousel Controls */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#E8DCCB] bg-[#F7F3ED] text-[#292724] transition-colors hover:bg-[#34483B] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-[#34483B]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2" role="tablist" aria-label="Select testimonial">
                  {SAMPLE_TESTIMONIALS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`Show testimonial ${idx + 1}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#34483B] ${
                        idx === activeIndex
                          ? 'w-7 bg-[#34483B]'
                          : 'w-2.5 bg-[#806B56]/35 hover:bg-[#806B56]'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#E8DCCB] bg-[#F7F3ED] text-[#292724] transition-colors hover:bg-[#34483B] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-[#34483B]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Side Selector Cards for quick preview on desktop */}
          <div className="flex flex-col gap-3 lg:col-span-4">
            {SAMPLE_TESTIMONIALS.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex flex-1 flex-col justify-between border p-5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#34483B] ${
                    selected
                      ? 'border-[#34483B] bg-[#34483B] text-[#FFFFFF]'
                      : 'border-[#E8DCCB] bg-[#F7F3ED] text-[#292724] hover:border-[#806B56]/60 hover:bg-[#FFFFFF]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium">{item.guestName}</span>
                    <span
                      className={`tabular-nums text-xs ${
                        selected ? 'text-[#E8DCCB]' : 'text-[#806B56]'
                      }`}
                    >
                      {item.rating}.0 / 5
                    </span>
                  </div>
                  <p
                    className={`mt-2 line-clamp-2 text-xs leading-relaxed ${
                      selected ? 'text-[#F7F3ED]/90' : 'text-[#292724]/75'
                    }`}
                  >
                    “{item.quote}”
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
