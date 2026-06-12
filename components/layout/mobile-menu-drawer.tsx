"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { navLinks } from "@/data/navLinks";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTrigger } from "@/components/ui/sheet";

export function MobileMenuDrawer() {
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="md:hidden" aria-label="Open navigation menu">
          <Menu className="h-5 w-5 text-[var(--color-ivory)]" />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <p className="font-[var(--font-heading)] text-2xl text-[var(--color-ivory)]">
            {siteConfig.name}
          </p>
          <p className="mt-2 max-w-sm text-sm text-[rgba(232,226,216,0.72)]">
            {siteConfig.shortDescription}
          </p>
        </SheetHeader>
        <nav aria-label="Mobile navigation" className="space-y-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "block rounded-2xl px-4 py-3 font-[var(--font-accent)] text-sm font-semibold uppercase tracking-[0.12em] transition-colors",
                  isActive
                    ? "bg-[rgba(26,35,126,0.92)] text-[var(--color-ivory)]"
                    : "text-[rgba(232,226,216,0.82)] hover:bg-[rgba(201,168,76,0.12)] hover:text-[var(--color-ivory)]",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-8">
          <Button asChild className="w-full">
            <Link href={siteConfig.ctas.primary.href}>Reserve on WhatsApp</Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
