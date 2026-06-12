import Link from "next/link";

import { navLinks } from "@/data/navLinks";
import { siteConfig } from "@/data/siteConfig";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-[rgba(232,226,216,0.12)] bg-[var(--color-surface)] text-[var(--color-ivory)]">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div className="space-y-3">
          <h2 className="font-[var(--font-heading)] text-2xl text-[var(--color-ivory)]">
            {siteConfig.name}
          </h2>
          <p className="max-w-xs text-sm leading-6 text-[rgba(232,226,216,0.72)]">
            {siteConfig.brandMessage}
          </p>
          <p className="font-[var(--font-accent)] text-xs uppercase tracking-[0.18em] text-[var(--color-clay)]">
            Established {siteConfig.established}
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="font-[var(--font-accent)] text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-ivory)]">
            Explore
          </h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-[rgba(232,226,216,0.72)] transition-colors hover:text-[var(--color-clay)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-[var(--font-accent)] text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-ivory)]">
            Contact
          </h3>
          <p className="text-sm leading-6 text-[rgba(232,226,216,0.72)]">{siteConfig.address}</p>
          <p className="text-sm text-[rgba(232,226,216,0.72)]">
            <a href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}>{siteConfig.phone}</a>
          </p>
          <p className="text-sm text-[rgba(232,226,216,0.72)]">
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
        </div>
      </div>
      <div className="border-t border-[rgba(232,226,216,0.12)] px-4 py-4 text-center text-xs text-[rgba(232,226,216,0.6)] sm:px-6">
        Copyright {siteConfig.established}-{currentYear} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
