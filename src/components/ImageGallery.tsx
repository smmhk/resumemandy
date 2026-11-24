import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export interface GalleryImage {
  label: string;
  url: string;
}

interface ImageGalleryProps {
  title: string;
  images: GalleryImage[];
  caption?: string;
  /** Tailwind aspect class for thumbnails, e.g. "aspect-video" */
  thumbAspect?: string;
  initialVisibleCount?: number;
}

/**
 * ImageGallery
 * Grid of image thumbnails with a lightbox viewer (keyboard + button navigation).
 */
export default function ImageGallery({
  title,
  images,
  caption,
  thumbAspect = "aspect-video",
  initialVisibleCount,
}: ImageGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const visibleImages = expanded || initialVisibleCount === undefined ? images : images.slice(0, initialVisibleCount);

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    [images.length]
  );
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % images.length)),
    [images.length]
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
      <p className="text-tiny mb-4">{caption ?? `${images.length} images — click to enlarge`}</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {visibleImages.map((image, i) => (
          <button
            key={image.label}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="group relative block w-full overflow-hidden border border-border bg-background transition-colors hover:border-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
            aria-label={`Open ${image.label}`}
          >
            <img
              src={image.url}
              alt={`${title} — ${image.label}`}
              loading="lazy"
              className={`w-full ${thumbAspect} object-cover object-top`}
            />
            <span className="absolute bottom-1 right-1 text-tiny px-1.5 py-0.5 bg-background/85 border border-border">
              {image.label}
            </span>
          </button>
        ))}
      </div>

      {initialVisibleCount !== undefined && images.length > initialVisibleCount && (
        <Button
          variant="outline"
          className="mt-5 rounded-sm border-foreground bg-transparent text-foreground text-small font-medium hover:bg-foreground/5"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? "Show Fewer Slides" : `View All ${images.length} Slides`}
        </Button>
      )}

      {openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} viewer`}
          className="fixed inset-0 z-50 flex flex-col bg-background/97 backdrop-blur-sm p-4 md:p-8"
          onClick={close}
        >
          <div className="flex items-center justify-between gap-4 shrink-0">
            <span className="text-small">
              {images[openIndex].label} ({openIndex + 1} / {images.length})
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
              src={images[openIndex].url}
              alt={`${title} — ${images[openIndex].label}`}
              className="max-h-full max-w-full object-contain border border-border"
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
