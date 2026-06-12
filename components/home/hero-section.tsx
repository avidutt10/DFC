import Link from "next/link";
import Image from "next/image";

import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/siteConfig";

export function HeroSection() {
  return (
    <section className="relative -mt-6 ml-[calc(50%-50vw)] h-screen w-screen overflow-hidden bg-[var(--color-surface)] px-6 py-12 text-[var(--color-ivory)] sm:-mt-10 sm:px-10 sm:py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(201,168,76,0.22),transparent_34%)]" />
      <div className="relative z-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <Reveal y={30}>
          <div className="space-y-6">
            <p className="font-[var(--font-accent)] text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-clay)]">
              {siteConfig.hero.eyebrow}
            </p>
            <h1 className="font-[var(--font-heading)] text-[2.5rem] leading-tight text-[var(--color-ivory)] sm:text-[3.4rem] lg:text-[4.2rem]">
              {siteConfig.hero.title}
            </h1>
            <p className="max-w-xl text-[15px] leading-7 text-[rgba(232,226,216,0.82)] sm:text-lg">
              {siteConfig.hero.description}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg">
                <Link href={siteConfig.ctas.primary.href}>Reserve on WhatsApp</Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href={siteConfig.ctas.secondary.href}>{siteConfig.ctas.secondary.label}</Link>
              </Button>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} y={30}>
          <div className="relative h-[320px] overflow-hidden rounded-[1.75rem] sm:h-[440px]">
            <Image
              src={siteConfig.hero.image.src}
              alt={siteConfig.hero.image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="image-warm object-cover"
            />
            <div className="absolute inset-0 bg-[rgba(6,14,28,0.6)]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
