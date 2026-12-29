import React from "react";
import type { Metadata } from "next";
import { SurfaceChecker } from "@/components/SurfaceChecker";

export const metadata: Metadata = {
  title: "Can I Microcement Over My Surface? — Compatibility Checker",
  description:
    "Instant engineering verdict for applying polymer-modified microcement over ceramic tile, travertine, laminate countertops, Kerdi-Board, cement board, drywall, concrete slabs, or plywood.",
  alternates: { canonical: "/surface-checker" },
};

export default function SurfaceCheckerPage() {
  return (
    <main className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
      <div className="max-w-2xl">
        <p className="eyebrow">Free diagnostic tool</p>
        <h1 className="mt-4 text-5xl sm:text-6xl">
          Can I microcement over my surface?
        </h1>
        <p className="mt-5 text-[15px] leading-relaxed text-muted">
          Pick what is on your wall, floor, or counter today and where it lives.
          Get an honest go / conditional / stop verdict and the exact prep
          sequence before you buy a single bag.
        </p>
      </div>

      <div className="mt-14">
        <SurfaceChecker />
      </div>
    </main>
  );
}
