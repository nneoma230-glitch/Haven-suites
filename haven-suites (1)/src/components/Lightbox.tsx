import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../data/havenData';
import { CourtyardStudyPlate, MaterialityStudyPlate } from './ArchitecturalPlates';
import { ResilientImage } from './ResilientImage';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onChangeIndex }: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;

  const activeItem = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery viewer: ${activeItem.title}`}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#292724]/92 p-4 text-[#FFFFFF] backdrop-blur-sm sm:p-6 lg:p-10"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#E8DCCB]">
            {activeItem.category} ·{' '}
            <span className="tabular-nums">
              {activeIndex + 1} of {items.length}
            </span>
          </p>
          <h3 className="truncate font-serif text-xl font-medium text-[#FFFFFF]">
            {activeItem.title}
          </h3>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery lightbox"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#FFFFFF]/25 bg-[#292724]/60 text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#292724] focus-visible:outline-2 focus-visible:outline-[#E8DCCB]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Viewer */}
      <div className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center">
        <button
          type="button"
          aria-label="Previous image"
          onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
          className="absolute left-2 z-20 inline-flex h-11 w-11 items-center justify-center border border-[#FFFFFF]/25 bg-[#292724]/75 text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#292724] focus-visible:outline-2 focus-visible:outline-[#E8DCCB] sm:left-4"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex max-h-[70vh] w-full items-center justify-center overflow-hidden bg-[#292724]">
          {activeItem.kind === 'photo' && activeItem.src ? (
            <ResilientImage
              src={activeItem.src}
              alt={activeItem.alt}
              fallbackTitle={activeItem.title}
              className="max-h-[70vh] w-auto max-w-full object-contain"
            />
          ) : activeItem.kind === 'architectural-courtyard' ? (
            <div className="aspect-[4/3] w-full max-w-2xl">
              <CourtyardStudyPlate className="p-10" />
            </div>
          ) : (
            <div className="aspect-[4/3] w-full max-w-2xl">
              <MaterialityStudyPlate className="p-10" />
            </div>
          )}
        </div>

        <button
          type="button"
          aria-label="Next image"
          onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
          className="absolute right-2 z-20 inline-flex h-11 w-11 items-center justify-center border border-[#FFFFFF]/25 bg-[#292724]/75 text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#292724] focus-visible:outline-2 focus-visible:outline-[#E8DCCB] sm:right-4"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Caption Footer */}
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-[#E8DCCB]">{activeItem.subtitle}</p>
        <p className="text-xs text-[#8C8983]">Use Left / Right arrow keys or Esc to close</p>
      </div>
    </div>
  );
}
