import Link from "next/link";
import Image from "next/image";

import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/siteConfig";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-cream)] px-6 py-12 sm:px-10 sm:py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(198,132,82,0.35),transparent_45%)]" />
      <div className="relative z-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <Reveal>
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-clay)]">
              {siteConfig.hero.eyebrow}
            </p>
            <h1 className="font-[var(--font-heading)] text-4xl leading-tight text-[var(--color-charcoal)] sm:text-5xl lg:text-6xl">
              {siteConfig.hero.title}
            </h1>
            <p className="max-w-xl text-base leading-7 text-[var(--color-muted)] sm:text-lg">
              {siteConfig.hero.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href={siteConfig.ctas.primary.href}>{siteConfig.ctas.primary.label}</Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href={siteConfig.ctas.secondary.href}>{siteConfig.ctas.secondary.label}</Link>
              </Button>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative h-[300px] overflow-hidden rounded-2xl sm:h-[420px]">
            <Image
              src={siteConfig.hero.image.src}
              alt={siteConfig.hero.image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-black/5" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
