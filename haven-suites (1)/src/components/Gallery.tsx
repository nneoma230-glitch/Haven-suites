import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/havenData';
import { CourtyardStudyPlate, MaterialityStudyPlate } from './ArchitecturalPlates';
import { Lightbox } from './Lightbox';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

type GalleryFilter = 'All' | GalleryItem['category'];

const FILTERS: GalleryFilter[] = ['All', 'Living & Lounge', 'Suites & Dining', 'Spaces & Details'];

export function Gallery() {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (filter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <section id="gallery" className="bg-[#F7F3ED] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#806B56] uppercase">
                Photo Gallery
              </p>
              <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] font-medium text-[#292724]">
                Take a Closer Look.
              </h2>
            </div>

            {/* Interactive Segmented Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter gallery by interior area"
              className="flex flex-wrap items-center gap-1 border border-[#E8DCCB] bg-[#FFFFFF] p-1"
            >
              {FILTERS.map((tab) => {
                const isActive = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setFilter(tab);
                      setLightboxIndex(null);
                    }}
                    className={`min-h-[38px] shrink-0 whitespace-nowrap px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#34483B] ${
                      isActive
                        ? 'bg-[#34483B] text-[#FFFFFF]'
                        : 'text-[#292724]/75 hover:bg-[#F7F3ED] hover:text-[#292724]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Asymmetric Masonry-Inspired Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open ${item.title} in lightbox`}
              className={`group relative overflow-hidden bg-[#E8DCCB] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34483B] ${
                filter === 'All' ? item.aspectClass : 'aspect-[4/3]'
              }`}
            >
              {item.kind === 'photo' && item.src ? (
                <>
                  <ResilientImage
                    src={item.src}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#292724]/80 via-[#292724]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-[#FFFFFF]">
                    <div>
                      <p className="text-[11px] font-medium text-[#E8DCCB]">{item.category}</p>
                      <h3 className="mt-0.5 font-serif text-lg font-medium text-[#FFFFFF]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#F7F3ED]/80">{item.subtitle}</p>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#FFFFFF]/35 bg-[#292724]/45 text-[#FFFFFF] transition-colors group-hover:bg-[#FFFFFF] group-hover:text-[#292724]">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </>
              ) : item.kind === 'architectural-courtyard' ? (
                <div className="relative h-full w-full transition-transform duration-500 group-hover:scale-[1.01]">
                  <CourtyardStudyPlate />
                  <span className="absolute right-5 bottom-5 inline-flex h-9 w-9 items-center justify-center border border-[#E8DCCB]/40 bg-[#292724]/30 text-[#FFFFFF]">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              ) : (
                <div className="relative h-full w-full transition-transform duration-500 group-hover:scale-[1.01]">
                  <MaterialityStudyPlate />
                  <span className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center border border-[#806B56]/30 bg-[#F7F3ED]/70 text-[#292724]">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
