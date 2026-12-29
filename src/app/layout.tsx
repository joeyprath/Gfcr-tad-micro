import type { Metadata } from "next";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "@fontsource-variable/hanken-grotesk";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_URL } from "@/config/products";
import {
  getFaqJsonLd,
  getHowToJsonLd,
  getProductJsonLd,
} from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CALTEN — Seamless Mineral Surfaces for Showers, Counters & Cast Concrete",
    template: "%s — CALTEN",
  },
  description:
    "Microcement, lime plaster, and GFRC systems for seamless showers, countertops, and cast concrete. Four earth tones, open instructions, no certification seminar. Order a $59 sample box.",
  keywords: [
    "microcement kit USA",
    "polymer modified microcement",
    "wet room plaster kit",
    "microcement over tile",
    "tadelakt shower alternative",
    "microcement countertop kit",
    "2K aliphatic polyurethane microcement sealer",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "CALTEN",
    title: "CALTEN — Seamless stone, without the seminar.",
    description:
      "U.S. polymer-modified microcement & wet-room plaster concentrate kits. Add ~$25 of local sand, lime, and white Portland—save 65% vs. imported European buckets.",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const productSchemas = getProductJsonLd();
  const howToSchema = getHowToJsonLd();
  const faqSchema = getFaqJsonLd();

  return (
    <html lang="en">
      <head>
        {productSchemas.map((productSchema) => (
          <script
            key={productSchema.sku}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(productSchema),
            }}
          />
        ))}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(howToSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-plaster text-ink antialiased">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
