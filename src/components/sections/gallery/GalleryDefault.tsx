import config from "@/config";
import { existingGalleryImages } from "@/lib/gallery";
import GalleryLightbox from "./Lightbox";

export default function GalleryDefault() {
  const images = existingGalleryImages(config.gallery);
  if (images.length === 0) return null;

  return (
    <section id="gallery" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="text-center font-heading text-3xl font-bold text-ink">Gallery</h2>
      <GalleryLightbox images={images} businessName={config.business.name} />
    </section>
  );
}
