import { useCallback, useEffect, useState } from "react";

type AssetPointer = { url: string };

// Eagerly collect all slide asset pointers and sort them by page number.
const slideModules = import.meta.glob<{ default: AssetPointer }>(
  "@/assets/entrepreneurship-slides/*.asset.json",
  { eager: true }
);

const slides: { page: number; url: string }[] = Object.entries(slideModules)
  .map(([path, mod]) => ({
    page: Number(path.match(/slide-(\d+)\.jpg/)?.[1] ?? 0),
    url: mod.default.url,
  }))
  .sort((a, b) => a.page - b.page);

interface SlideGalleryProps {
  title: string;
}

/**
 * SlideGallery
 * Grid of presentation slide thumbnails with a lightbox viewer.
 */
export default function SlideGallery({ title }: SlideGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i - 1 + slides.length) % slides.length)),
    []
  );
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % slides.length)),
    []
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [openIndex, close, prev, next]);

  return (
    <div className="mt-8">
      <p className="text-tiny mb-4">{slides.length} slides — click to enlarge</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {slides.map((slide, i) => (
          <button
            key={slide.page}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="group relative block w-full overflow-hidden border border-foreground/15 bg-background transition-colors hover:border-foreground/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
            aria-label={`Open slide ${slide.page} of ${slides.length}`}
          >
            <img
              src={slide.url}
              alt={`${title} — slide ${slide.page}`}
              loading="lazy"
              width={1200}
              height={675}
              className="w-full aspect-video object-cover"
            />
            <span className="absolute bottom-1 right-1 text-tiny px-1.5 py-0.5 bg-background/85 border border-foreground/15">
              {slide.page}
            </span>
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} slide viewer`}
          className="fixed inset-0 z-50 flex flex-col bg-background/97 backdrop-blur-sm p-4 md:p-8"
          onClick={close}
        >
          <div className="flex items-center justify-between gap-4 shrink-0">
            <span className="text-small">
              Slide {slides[openIndex].page} / {slides.length}
            </span>
            <button
              type="button"
              onClick={close}
              className="text-small underline hover:text-muted-foreground transition-colors"
            >
              Close
            </button>
          </div>

          <div
            className="flex-1 min-h-0 flex items-center justify-center py-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={slides[openIndex].url}
              alt={`${title} — slide ${slides[openIndex].page}`}
              className="max-h-full max-w-full object-contain border border-foreground/15"
            />
          </div>

          <div
            className="flex items-center justify-center gap-8 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={prev}
              className="text-small underline hover:text-muted-foreground transition-colors"
            >
              ← Previous
            </button>
            <button
              type="button"
              onClick={next}
              className="text-small underline hover:text-muted-foreground transition-colors"
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
