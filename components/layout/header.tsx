"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

import { navLinks } from "@/data/navLinks";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MobileMenuDrawer } from "@/components/layout/mobile-menu-drawer";

export function Header() {
  const pathname = usePathname();
  const whatsappHref = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
    siteConfig.whatsapp.bookingMessage,
  )}`;

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(232,226,216,0.08)] bg-[rgba(17,32,64,0.92)] backdrop-blur-xl">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex flex-col leading-none">
          <span className="font-[var(--font-heading)] text-2xl text-[var(--color-ivory)]">
            {siteConfig.name}
          </span>
          <span className="font-[var(--font-accent)] text-[11px] uppercase tracking-[0.24em] text-[rgba(232,226,216,0.72)]">
            Since {siteConfig.established}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-4 py-3 font-[var(--font-accent)] text-xs font-semibold uppercase tracking-[0.14em] transition-colors",
                  isActive
                    ? "text-[rgba(232,226,216,0.82)] after:absolute after:bottom-[0.45rem] after:left-4 after:right-4 after:h-[2px] after:bg-[#C9A84C] after:content-['']"
                    : "text-[#E8E2D8] hover:bg-[rgba(201,168,76,0.12)] hover:text-[var(--color-ivory)]",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            aria-label="Open WhatsApp chat"
            className="hidden min-h-12 min-w-12 items-center justify-center rounded-full border-[1.5px] border-[#C9A84C] bg-[rgba(201,168,76,0.12)] text-[#C9A84C] transition-all hover:scale-[1.02] hover:bg-[rgba(201,168,76,0.2)] md:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
          </Link>
          <Button asChild className="hidden md:inline-flex">
            <Link href={siteConfig.ctas.primary.href}>{siteConfig.ctas.primary.label}</Link>
          </Button>
          <MobileMenuDrawer />
        </div>
      </div>
    </header>
  );
}
