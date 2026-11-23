import ImageGallery, { type GalleryImage } from "@/components/ImageGallery";

type AssetPointer = { url: string };

// Eagerly collect all slide asset pointers and sort them by page number.
const slideModules = import.meta.glob<{ default: AssetPointer }>(
  "../assets/entrepreneurship-slides/*.asset.json",
  { eager: true }
);

const slides: GalleryImage[] = Object.entries(slideModules)
  .map(([path, mod]) => ({
    page: Number(path.match(/slide-(\d+)\.jpg/)?.[1] ?? 0),
    label: `Slide ${path.match(/slide-(\d+)\.jpg/)?.[1] ?? 0}`,
    url: mod.default.url,
  }))
  .sort((a, b) => a.page - b.page)
  .map(({ label, url }) => ({ label, url }));

interface SlideGalleryProps {
  title: string;
}

/**
 * SlideGallery
 * Grid of presentation slide thumbnails with a lightbox viewer.
 */
export default function SlideGallery({ title }: SlideGalleryProps) {
  return (
    <ImageGallery
      title={title}
      images={slides}
      caption={`${slides.length} slides`}
      initialVisibleCount={3}
    />
  );
}
