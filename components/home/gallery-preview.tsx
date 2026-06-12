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
          <Button
            asChild
            variant="ghost"
            className="border border-[var(--color-charcoal)] bg-transparent text-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)]"
          >
            <Link href="/gallery">Open Full Gallery</Link>
          </Button>
        </div>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {previewImages.map((image, index) => (
          <Reveal key={image.id} delay={index * 0.1} y={30}>
            <div className="group relative overflow-hidden rounded-[1.5rem] border border-[var(--color-border)]">
              <ResponsiveImage
                src={image.src}
                alt={image.alt}
                className="h-56"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-[rgba(6,14,28,0.08)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute bottom-4 left-4 rounded-full bg-[rgba(6,14,28,0.78)] px-3 py-1 font-[var(--font-accent)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-ivory)] opacity-0 transition duration-300 group-hover:opacity-100">
                View Gallery
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
