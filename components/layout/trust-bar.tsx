import { Clock3, MapPin, Store, UtensilsCrossed } from "lucide-react";

const trustItems = [
  { icon: Clock3, label: "Open 10AM-10PM Daily" },
  { icon: MapPin, label: "NH-98, Danapur Chowk, Patna" },
  { icon: UtensilsCrossed, label: "Dine-in & Takeaway" },
  { icon: Store, label: "Est. 2017" },
];

export function TrustBar() {
  return (
    <section className="overflow-hidden rounded-[1.75rem] bg-[var(--color-surface-soft)] shadow-[0_18px_40px_rgba(17,32,64,0.18)]">
      <div className="grid gap-px bg-[rgba(201,168,76,0.25)] md:grid-cols-4">
        {trustItems.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center justify-center gap-3 bg-[var(--color-surface-soft)] px-4 py-4 text-center text-[13px] text-[var(--color-ivory-strong)]"
          >
            <Icon className="h-4 w-4 shrink-0 text-[var(--color-clay)]" strokeWidth={1.8} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
