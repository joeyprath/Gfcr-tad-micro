import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import metrosData from "@/data/metros.json";
import { SUBSTRATE_PLAYBOOKS } from "@/data/substrates";
import { SupplyFinderTool } from "@/components/SupplyFinderTool";
import { getYardsForMetro, type MetroRecord } from "@/lib/metroYards";

export const metadata: Metadata = {
  title: "Local Masonry Supply House Finder & DIY Counter Pick List",
  description:
    "Locate pro masonry, stucco, and plaster supply yards by ZIP code to buy ~$25 of 40–50 grit silica sand, Type S hydrated lime, and White Type I/II Portland cement locally—complete with exact bag counts and DIY counter script.",
  alternates: {
    canonical: "/supply-finder",
  },
};

export default function SupplyFinderPage() {
  const defaultMetro = metrosData[0] as MetroRecord;
  const defaultYards = getYardsForMetro(defaultMetro);

  return (
    <main className="bg-plaster text-ink">
      {/* Header */}
      <section className="no-print border-b border-hairline bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
            LOCAL AGGREGATE SOURCING // ZERO LTL FREIGHT
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            Local Supply House Finder &amp; Counter Pick List
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            We ship the precision German polymer concentrates, 160 gsm mesh,
            iron-oxide pigments, and commercial 2K matte polyurethane sealer.
            Enter your ZIP code and project square footage below to locate the 5
            nearest masonry/stucco yards and generate an exact show-at-counter
            bag checklist.
          </p>
        </div>
      </section>

      {/* Main Supply Finder Tool */}
      <section className="border-b border-hairline py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SupplyFinderTool
            initialZip={defaultMetro.centerZip}
            initialSystem="wet-room"
            initialSqFt={135}
            initialYards={defaultYards}
            initialRegionLabel={`${defaultMetro.city}, ${defaultMetro.state}`}
          />
        </div>
      </section>

      {/* Metro Directory + Substrate Playbook Index */}
      <section className="no-print bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* 10 Metro Guides */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
                250 U.S. METRO AGGREGATE DIRECTORIES
              </p>
              <h2 className="mt-2 text-xl font-semibold text-ink sm:text-2xl">
                Browse All {metrosData.length} U.S. City Supply Guides
              </h2>
              <div className="mt-6 grid max-h-[460px] grid-cols-2 gap-2 overflow-y-auto border border-hairline bg-plaster p-3 sm:grid-cols-3">
                {metrosData.map((metro) => (
                  <Link
                    key={metro.slug}
                    href={`/supply-houses/${metro.slug}`}
                    className="flex items-center justify-between rounded-[2px] border border-hairline bg-surface/40 px-2.5 py-2 text-[11px] transition-colors hover:border-ink"
                  >
                    <span className="truncate font-medium text-ink">
                      {metro.city}, {metro.state}
                    </span>
                    <span className="ml-1.5 shrink-0 font-mono text-[10px] text-muted">
                      {metro.centerZip}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* 6 Substrate Engineering Playbooks */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
                SUBSTRATE PREP PLAYBOOKS
              </p>
              <h2 className="mt-2 text-xl font-semibold text-ink sm:text-2xl">
                Prep Protocols by Surface
              </h2>
              <div className="mt-6 space-y-2.5">
                {SUBSTRATE_PLAYBOOKS.map((sub) => (
                  <Link
                    key={sub.slug}
                    href={`/over/${sub.slug}`}
                    className="flex items-center justify-between rounded-[2px] border border-hairline bg-plaster px-4 py-3 text-xs transition-colors hover:border-ink"
                  >
                    <span className="font-medium text-ink">{sub.name}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase">
                      <span
                        className={
                          sub.verdict === "APPROVED"
                            ? "text-olive font-semibold"
                            : sub.verdict === "CONDITIONAL"
                              ? "text-ink font-medium"
                              : "text-muted"
                        }
                      >
                        {sub.verdict}
                      </span>
                      <ArrowRight className="h-3 w-3 text-muted" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
