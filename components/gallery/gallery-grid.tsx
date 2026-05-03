"use client";

import Image from "next/image";
import { useState } from "react";

import { galleryImages } from "@/data/galleryData";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const categoryLabel = {
  food: "Food",
  interior: "Interior",
  ambience: "Ambience",
};

export function GalleryGrid() {
  const [activeId, setActiveId] = useState(galleryImages[0].id);
  const activeImage = galleryImages.find((image) => image.id === activeId) ?? galleryImages[0];

  return (
    <Dialog>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryImages.map((image, index) => (
          <DialogTrigger asChild key={image.id}>
            <button
              type="button"
              onClick={() => setActiveId(image.id)}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-[var(--color-border)]",
                index % 5 === 0 ? "sm:col-span-2 lg:col-span-2" : "",
              )}
            >
              <div className="relative h-64 sm:h-72">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-black/5 opacity-90" />
                <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-charcoal)]">
                  {categoryLabel[image.category]}
                </div>
              </div>
            </button>
          </DialogTrigger>
        ))}
      </div>

      <DialogContent className="max-w-5xl p-3 sm:p-6">
        <DialogHeader>
          <DialogTitle>{categoryLabel[activeImage.category]}</DialogTitle>
          <DialogDescription>{activeImage.alt}</DialogDescription>
        </DialogHeader>
        <div className="relative h-[65vh] overflow-hidden rounded-xl">
          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            sizes="90vw"
            className="object-cover"
            priority
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
