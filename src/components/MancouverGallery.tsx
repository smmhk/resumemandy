import ImageGallery, { type GalleryImage } from "@/components/ImageGallery";

const screenshots: GalleryImage[] = [
  { label: "Main Page", url: "/images/mancouver-home.png" },
];

interface MancouverGalleryProps {
  title: string;
}

/**
 * MancouverGallery
 * Screenshots of the Mancouver tennis court reservation platform.
 */
export default function MancouverGallery({ title }: MancouverGalleryProps) {
  return (
    <ImageGallery
      title={title}
      images={screenshots}
      caption="Screenshots — click to enlarge"
      thumbAspect="aspect-[3/4]"
    />
  );
}
