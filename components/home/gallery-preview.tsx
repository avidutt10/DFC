import Link from "next/link";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ResponsiveImage } from "@/components/shared/responsive-image";
import { Button } from "@/components/ui/button";
import { galleryImages } from "@/data/galleryData";

const previewImages = galleryImages.slice(0, 4);

export function GalleryPreview() {
  return (
    <section className="space-y-8">
      <Reveal>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Atmosphere"
            title="A Space Designed for Memorable Evenings"
            description="From plated details to soft lighting, every corner of Diarch Food Court is crafted for comfort and celebration."
          />
          <Button asChild variant="secondary">
            <Link href="/gallery">Open Full Gallery</Link>
          </Button>
        </div>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {previewImages.map((image, index) => (
          <Reveal key={image.id} delay={index * 0.06}>
            <ResponsiveImage
              src={image.src}
              alt={image.alt}
              className="h-56"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
