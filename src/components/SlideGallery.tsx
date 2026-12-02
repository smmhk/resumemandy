import ImageGallery, { type GalleryImage } from "@/components/ImageGallery";

const slideCount = 50;
const slides: GalleryImage[] = Array.from({ length: slideCount }, (_, index) => {
  const page = index + 1;
  return {
    label: `Slide ${page}`,
    url: `/images/entrepreneurship-slide-${page}.jpg`,
  };
});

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
