import Link from "next/link";

import { navLinks } from "@/data/navLinks";
import { siteConfig } from "@/data/siteConfig";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--color-border)] bg-[var(--color-sand)]">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div className="space-y-3">
          <h2 className="font-[var(--font-heading)] text-2xl text-[var(--color-charcoal)]">
            {siteConfig.name}
          </h2>
          <p className="max-w-xs text-sm leading-6 text-[var(--color-muted)]">
            {siteConfig.brandMessage}
          </p>
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--color-clay)]">
            Established {siteConfig.established}
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-charcoal)]">
            Explore
          </h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-clay)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-charcoal)]">
            Contact
          </h3>
          <p className="text-sm leading-6 text-[var(--color-muted)]">{siteConfig.address}</p>
          <p className="text-sm text-[var(--color-muted)]">
            <a href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}>{siteConfig.phone}</a>
          </p>
          <p className="text-sm text-[var(--color-muted)]">
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
        </div>
      </div>
      <div className="border-t border-[var(--color-border)] px-4 py-4 text-center text-xs text-[var(--color-muted)] sm:px-6">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
