import Link from "next/link";

import { Button } from "@/components/ui/button";

type ReservationCtaProps = {
  title?: string;
  description?: string;
  className?: string;
};

export function ReservationCta({
  title = "Plan Your Next Dinner",
  description = "Reserve your table in seconds on WhatsApp and let us prepare a memorable evening for your group.",
  className,
}: ReservationCtaProps) {
  return (
    <section
      className={`rounded-[2rem] border border-[rgba(232,226,216,0.16)] bg-[linear-gradient(135deg,#060E1C,#112040)] px-6 py-10 text-white shadow-[0_24px_60px_rgba(6,14,28,0.24)] sm:px-10 ${className ?? ""}`}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl space-y-2">
          <h2 className="font-[var(--font-heading)] text-3xl leading-tight">{title}</h2>
          <p className="text-sm leading-7 text-[color:color-mix(in_oklab,var(--color-cream)_80%,black)]">
            {description}
          </p>
        </div>
        <Button asChild className="min-w-52">
          <Link href="/reservations">Reserve on WhatsApp</Link>
        </Button>
      </div>
    </section>
  );
}
