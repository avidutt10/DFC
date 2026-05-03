import type { Metadata } from "next";

import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { PageHero } from "@/components/shared/page-hero";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View food, ambience, and dining space photos from Diarch Food Court.",
};

export default function GalleryPage() {
  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="Visual Story"
        title="Inside Diarch Food Court"
        description="A curated look at our dishes, ambiance, and welcoming dining spaces in Patna."
      />
      <GalleryGrid />
    </div>
  );
}
