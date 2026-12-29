import React from "react";
import Link from "next/link";
import { BRAND } from "@/config/brand";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "Sample Box", href: "/order?sku=sample-box" },
      { label: "Wet Room Kit", href: "/products#wet-room-kit" },
      { label: "Countertop Kit", href: "/products#countertop-kit" },
      { label: "GFRC System", href: "/products#gfrc-system" },
      { label: "Tools & Sealers", href: "/products#consumables" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "How it works", href: "/how-it-works" },
      { label: "Tadelakt, GFRC & microcement", href: "/learn" },
      { label: "Field training", href: "/training" },
      { label: "California quartz ban", href: "/compare/california-quartz-countertop-ban-alternatives" },
      { label: "Troubleshooting guides", href: "/guides/why-microcement-cracks-over-tile" },
      { label: "Where to buy white Portland", href: "/where-to-buy/white-portland-cement" },
    ],
  },
  {
    title: "Tools",
    links: [
      { label: "Coverage calculator", href: "/calculator" },
      { label: "GFRC mix calculator", href: "/gfrc-calculator" },
      { label: "Surface compatibility checker", href: "/surface-checker" },
      { label: "Local supply finder", href: "/supply-finder" },
      { label: "Specs & mixing SOP", href: "/specs" },
      { label: "Safety data sheets", href: "/sds" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Trade program", href: "/trade" },
      { label: "Shipping & returns", href: "/legal/shipping-returns" },
      { label: "Warranty", href: "/legal/warranty" },
      { label: "Terms", href: "/legal/terms" },
      { label: "Privacy", href: "/legal/privacy" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-plaster">
      <div className="mx-auto max-w-[1400px] px-5 pt-20 pb-10 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="serif text-3xl leading-tight text-plaster sm:text-4xl">
              Seamless stone,
              <br />
              <em className="text-plaster/60">without the seminar.</em>
            </p>
            <a
              href={`mailto:${BRAND.supportEmail}`}
              className="mt-8 inline-block text-sm text-plaster/70 hover:text-plaster"
            >
              {BRAND.supportEmail}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="eyebrow !font-sans !text-[11px] !tracking-[0.18em] !text-plaster/45">
                  {col.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-[13.5px] text-plaster/80 transition-colors hover:text-plaster"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 flex flex-col items-start justify-between gap-6 border-t border-plaster/10 pt-8 sm:flex-row sm:items-end">
          <span className="text-[44px] font-medium leading-none tracking-[0.32em] text-plaster/90 sm:text-[64px]">
            CALTEN
          </span>
          <p className="text-xs text-plaster/45">
            © {new Date().getFullYear()} {BRAND.fullName}. Made in the USA.
          </p>
        </div>
      </div>
    </footer>
  );
}
