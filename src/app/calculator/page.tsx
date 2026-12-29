import React from "react";
import type { Metadata } from "next";
import { CoverageCalculator } from "@/components/CoverageCalculator";

export const metadata: Metadata = {
  title: "Coverage & Cost Calculator",
  description:
    "Enter your square footage to see which CALTEN kit you need, your total material cost per square foot, and how it compares to tile or imported microcement. Contractor mode adds labor and prints a client estimate.",
  alternates: { canonical: "/calculator" },
};

export default function CalculatorPage() {
  return (
    <main>
      <section className="no-print mx-auto max-w-[1400px] px-5 pt-20 pb-4 sm:px-8 sm:pt-28">
        <p className="eyebrow">Tools</p>
        <h1 className="mt-4 max-w-3xl text-5xl sm:text-6xl">What will it cost?</h1>
        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
          Measure your walls, floor, or counter. We&apos;ll size the kit, add
          the local sand and lime, and show the comparison against tile and
          imported microcement.
        </p>
      </section>
      <CoverageCalculator />
    </main>
  );
}
