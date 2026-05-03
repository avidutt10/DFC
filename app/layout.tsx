import type { Metadata } from "next";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";

import { AppShell } from "@/components/layout/app-shell";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://thearchrestaurant.in"),
  title: {
    default: "Diarch Food Court | Patna",
    template: "%s | Diarch Food Court",
  },
  description:
    "Diarch Food Court in Patna, established in 2017, offers great food, warm hospitality, and a welcoming dining experience every day.",
  openGraph: {
    title: "Diarch Food Court | Patna",
    description:
      "Discover menu highlights, contact details, and table booking at Diarch Food Court in Patna.",
    type: "website",
    url: "https://thearchrestaurant.in",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 900,
        alt: "Diarch Food Court dining room",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Diarch Food Court | Patna",
    description:
      "Visit Diarch Food Court in Patna and book your table.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[var(--color-background)] text-[var(--color-foreground)]">
        <div className="relative flex min-h-full flex-col">
          <AppShell>{children}</AppShell>
        </div>
      </body>
    </html>
  );
}
