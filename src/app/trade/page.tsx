import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { TradeApplicationForm } from "@/components/TradeApplicationForm";

export const metadata: Metadata = {
  title: "Trade Program for Contractors & Designers",
  description:
    "25% off CALTEN kits, GFRC packs, and sealers for tile setters, plasterers, painters, remodelers, and design studios. Bilingual SOPs, CSI spec sheets, and direct technical support. No certification required.",
  alternates: { canonical: "/trade" },
};

const BENEFITS = [
  { title: "25% off everything", body: "Kits, GFRC packs, primers, sealers, mesh, and tools." },
  { title: "No seminar", body: "Open instructions in English and Spanish. Train your crew in an afternoon." },
  { title: "Spec-ready", body: "CSI 09 67 23 three-part spec, SDS sheets, and samples for client presentations." },
  { title: "A person to call", body: "Direct line to the people who formulate the product, not a call center." },
];

export default function TradePage() {
  return (
    <main>
      <section className="relative h-[52vh] min-h-[380px] overflow-hidden bg-surface">
        <Image
          src="/images/process-trowel.jpg"
          alt="Hand troweling mineral plaster"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-[1400px] px-5 pb-12 sm:px-8">
            <p className="eyebrow !text-plaster/80">Trade program</p>
            <h1 className="mt-4 max-w-3xl text-5xl text-plaster sm:text-6xl">
              Bill $45 a foot for groutless walls. Skip the $2,500 course.
            </h1>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="serif text-2xl leading-snug text-ink sm:text-3xl">
              For tile setters, plasterers, painters, remodelers, and design
              studios who want to offer seamless mineral finishes without
              buying into a gated dealer network.
            </p>
            <dl className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
              {BENEFITS.map((b) => (
                <div key={b.title}>
                  <dt className="serif text-xl text-ink">{b.title}</dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-muted">{b.body}</dd>
                </div>
              ))}
            </dl>

            <table className="mt-16 w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ink text-xs text-muted">
                  <th className="pb-3 font-normal">Kit</th>
                  <th className="pb-3 text-right font-normal">Retail</th>
                  <th className="pb-3 text-right font-normal">Trade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline tabular-specs">
                <tr>
                  <td className="py-4 text-ink">Wet Room · 150 sq ft</td>
                  <td className="py-4 text-right text-muted">$545</td>
                  <td className="py-4 text-right text-ink">$408.75</td>
                </tr>
                <tr>
                  <td className="py-4 text-ink">Countertop · 50 sq ft</td>
                  <td className="py-4 text-right text-muted">$245</td>
                  <td className="py-4 text-right text-ink">$183.75</td>
                </tr>
                <tr>
                  <td className="py-4 text-ink">GFRC Admixture Pack</td>
                  <td className="py-4 text-right text-muted">$165</td>
                  <td className="py-4 text-right text-ink">$123.75</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <TradeApplicationForm />
          </div>
        </div>
      </section>
    </main>
  );
}
