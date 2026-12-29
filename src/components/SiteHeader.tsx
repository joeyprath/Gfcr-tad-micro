"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Shop", href: "/products" },
  { label: "Palette", href: "/#palette" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Journal", href: "/learn" },
  { label: "Trade", href: "/trade" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-hairline/70 bg-plaster/90 backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8">
        {/* Left: nav (desktop) / menu (mobile) */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[13px] text-ink/75 transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="-ml-2 inline-flex h-10 w-10 items-center justify-center text-ink lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Center: wordmark */}
        <Link
          href="/"
          aria-label="CALTEN home"
          className="text-[17px] font-medium tracking-[0.32em] text-ink"
        >
          CALTEN
        </Link>

        {/* Right: primary action */}
        <div className="flex items-center justify-end gap-6">
          <Link
            href="/supply-finder"
            className="hidden text-[13px] text-ink/75 transition-colors hover:text-ink xl:inline"
          >
            Find local supply
          </Link>
          <Link
            href="/order?sku=sample-box"
            className="inline-flex h-9 items-center rounded-full bg-ink px-4 text-[12.5px] font-medium text-plaster transition-colors hover:bg-olive"
          >
            Order samples
          </Link>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-hairline bg-plaster px-5 pb-8 pt-4 lg:hidden"
        >
          <ul className="space-y-1">
            {[...NAV_ITEMS, { label: "Find local supply", href: "/supply-finder" }].map(
              (item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="serif block py-2.5 text-2xl text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
