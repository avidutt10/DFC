import Link from "next/link";
import { Clock3, MapPin } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/data/siteConfig";

export function HoursLocationPreview() {
  return (
    <section className="grid gap-4 md:grid-cols-2">
      <Reveal>
        <Card className="h-full border-t-[3px] border-t-[var(--color-clay)]">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Clock3 className="h-5 w-5 text-[var(--color-clay)]" />
              Opening Hours
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-[var(--color-muted)]">
            {siteConfig.hours.map((entry) => (
              <div key={entry.day} className="flex justify-between gap-4 border-b border-[var(--color-border)] pb-2">
                <span>{entry.day}</span>
                <span className="text-right">{entry.hours}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </Reveal>
      <Reveal delay={0.08}>
        <Card className="h-full border-t-[3px] border-t-[var(--color-clay)]">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[var(--color-clay)]" />
              Find Us
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-[var(--color-muted)]">
            <p>{siteConfig.address}</p>
            <p>
              <a className="text-[var(--color-charcoal)] underline-offset-4 hover:underline" href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}>
                {siteConfig.phone}
              </a>
            </p>
            <Link href="/contact" className="inline-flex text-sm font-semibold text-[var(--color-clay)] hover:text-[var(--color-charcoal)]">
              View full contact details
            </Link>
          </CardContent>
        </Card>
      </Reveal>
    </section>
  );
}
