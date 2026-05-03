import Link from "next/link";

import { Button } from "@/components/ui/button";

type ReservationCtaProps = {
  title?: string;
  description?: string;
  className?: string;
};

export function ReservationCta({
  title = "Plan Your Next Dinner",
  description = "Reserve your table in seconds and let us prepare a memorable evening for your group.",
  className,
}: ReservationCtaProps) {
  return (
    <section
      className={`rounded-3xl border border-[var(--color-border)] bg-[var(--color-charcoal)] px-6 py-10 text-white sm:px-10 ${className ?? ""}`}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl space-y-2">
          <h2 className="font-[var(--font-heading)] text-3xl leading-tight">{title}</h2>
          <p className="text-sm leading-7 text-[color:color-mix(in_oklab,var(--color-cream)_78%,black)]">
            {description}
          </p>
        </div>
        <Button asChild variant="secondary" className="border-[var(--color-cream)] text-white hover:bg-[var(--color-cream)] hover:text-[var(--color-charcoal)]">
          <Link href="/reservations">Book a Table</Link>
        </Button>
      </div>
    </section>
  );
}
