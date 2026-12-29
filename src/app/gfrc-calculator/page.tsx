import React from "react";
import type { Metadata } from "next";
import { GfrcCalculator } from "@/components/GfrcCalculator";

export const metadata: Metadata = {
  title: "GFRC Mix Ratio & Mold Weight Calculator (Face Coat + AR Fiber Backer)",
  description:
    "Free architectural GFRC countertop, sink, and panel calculator. Enter mold length, width, backer thickness, and drop edges to compute exact Face Coat and AR-Glass-Fiber Backer weights in pounds and grams.",
  alternates: {
    canonical: "/gfrc-calculator",
  },
};

export default function GfrcCalculatorPage() {
  return (
    <main className="bg-plaster text-ink">
      <section className="no-print border-b border-hairline bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
            SYSTEM 03 // GLASS FIBER REINFORCED CONCRETE BATCH TOOL
          </p>
          <h1 className="mt-3 max-w-4xl text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
            GFRC Mix Ratio &amp; Mold Weight Calculator
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            Compute exact Face Coat (3 mm zero-fiber) and Backer Coat (3%–5%
            high-zirconia AR glass fiber) batch weights in both pounds and grams
            for countertops, integral sinks, and fireplace surrounds—without
            clunky shop spreadsheets.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GfrcCalculator />
        </div>
      </section>
    </main>
  );
}
