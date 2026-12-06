import { Metadata } from "next";
import { getGalleryPhotos } from "@/services";
import { GalleryView } from "@/components/gallery/GalleryView";

export const metadata: Metadata = {
  title: "Community Gallery & Moments",
  description:
    "Photo memories from hackathons, workshops, Inn river sunset mixers, and technical trips with GDG on Campus Passau.",
};

export const revalidate = 60;

export default async function GalleryPage() {
  const photos = await getGalleryPhotos();

  return (
    <div className="py-12 sm:py-18 bg-white dark:bg-[#121316]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filterable Masonry / Grid with Lightbox */}
        <GalleryView photos={photos} />
      </div>
    </div>
  );
}
