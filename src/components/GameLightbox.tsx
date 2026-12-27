import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { StudioImage } from './StudioImage';

export interface ViewerSlide {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

interface GameLightboxProps {
  slides: ViewerSlide[];
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

export function GameLightbox({
  slides,
  index,
  onIndexChange,
  onClose,
}: GameLightboxProps) {
  useEffect(() => {
    if (index === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndexChange((index + 1) % slides.length);
      if (e.key === 'ArrowLeft')
        onIndexChange((index - 1 + slides.length) % slides.length);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [index, slides.length, onIndexChange, onClose]);

  if (index === null) return null;
  const slide = slides[index];
  if (!slide) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0C]/95 p-4 sm:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={slide.title}
      onClick={onClose}
    >
      <div
        className="mx-auto flex w-full max-w-5xl flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-xs text-[#9A9A94]">
            <span className="text-[#ECECE8]">{slide.title}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span className="tabular-nums">
              {index + 1} / {slides.length}
            </span>
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#9A9A94] transition-colors hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="aspect-video w-full overflow-hidden rounded-sm bg-[#151517]">
          <StudioImage
            src={slide.src}
            alt={slide.alt}
            fallbackLabel={slide.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-xs text-[#9A9A94]">{slide.caption}</p>
          {slides.length > 1 && (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onIndexChange((index - 1 + slides.length) % slides.length)
                }
                aria-label="Previous image"
                className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#9A9A94] transition-colors hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onIndexChange((index + 1) % slides.length)}
                aria-label="Next image"
                className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#9A9A94] transition-colors hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
