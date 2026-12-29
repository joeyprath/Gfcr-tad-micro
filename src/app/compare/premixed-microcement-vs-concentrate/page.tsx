import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title:
    "Pre-Mixed Microcement Pails (Smartcret / Mycrocement) vs. Polymer Concentrate Kits",
  description:
    "Honest cost, durability, and shelf-life comparison between ready-to-use wet microcement buckets (Smartcret, Mycrocement) and U.S. polymer concentrate kits (CALTEN).",
  alternates: { canonical: "/compare/premixed-microcement-vs-concentrate" },
};

const ROWS = [
  {
    metric: "150 sq ft Shower Material Cost",
    concentrate: "$545 Kit + ~$25 local sand/lime/Portland (~$3.80/sq ft)",
    premixed: "$1,600 – $2,400+ ($11–$16/sq ft wet pails + heavy shipping)",
  },
  {
    metric: "Mix Prep Time",
    concentrate: "5 minutes with a $40 drill paddle + 10 lb scale",
    premixed: "Zero dry mixing — open lid and stir",
  },
  {
    metric: "Hydraulic Cementitious Hardness",
    concentrate: "True hydraulic Portland/lime + German VAE polymer cross-link",
    premixed: "Mostly air-drying acrylic paste (softer under point impact)",
  },
  {
    metric: "Wet-Room & Countertop Durability",
    concentrate: "High compressive strength (>4,500 psi Sys 02) + 2K Matte Aliphatic PU",
    premixed: "Good on walls; softer on kitchen counters & heavy floor traffic",
  },
  {
    metric: "Unopened Shelf Life & Freeze Risk",
    concentrate: "Dry polymer pouches store 18+ months; never freeze solid",
    premixed: "Wet pails skin over, settle, and ruin permanently if frozen in transit",
  },
];

const FAQS = [
  {
    question: "Are pre-mixed microcement buckets (like Smartcret or Mycrocement) worth the extra cost?",
    answer:
      "Pre-mixed ready-to-use pails are genuinely convenient for small dry accent walls or powder rooms under 35 sq ft where you don't want to own a mixing paddle. Once you scale to a 135 sq ft walk-in shower or 50 sq ft kitchen countertop, shipping heavy wet buckets costs $1,000–$1,800 more—and air-drying acrylic pastes lack the hydraulic compressive hardness of true cement/lime + VAE polymer microcement.",
  },
  {
    question: "How hard is it to mix a CALTEN concentrate kit?",
    answer:
      "It takes roughly 5 minutes per batch: dry-whisk one pre-measured CALTEN pouch into 10 lbs of local fine sand/lime/Portland for 60 seconds, add ~1.1 quarts of cool water, mix at 350 RPM to peanut-butter consistency, wait 5 minutes, and trowel.",
  },
  {
    question: "Where do I buy the $25 of local sand, lime, and white Portland?",
    answer:
      "Use our free 250-city Supply Finder (/supply-finder) to get the 5 nearest masonry yards and Home Depot/Lowe's locations by ZIP code, complete with exact 50-lb bag counts and a word-for-word counter script.",
  },
];

export default function PremixedVsConcentratePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${BRAND.siteUrl}/compare/premixed-microcement-vs-concentrate#faq`,
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <main className="bg-plaster text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <article className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <p className="eyebrow">System Comparison · DIY &amp; Pro</p>
        <h1 className="mt-4 max-w-4xl text-4xl sm:text-6xl">
          Pre-Mixed Microcement Pails vs. Polymer Concentrate Kits
        </h1>
        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted">
          Should you pay $14/sq ft for ready-to-use wet buckets (Smartcret,
          Mycrocement), or spend five minutes mixing local $25 sand and lime
          into a polymer concentrate kit for $3.80/sq ft? Here is the honest
          trade-off.
        </p>

        <div className="mt-12 overflow-x-auto border border-hairline">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs tabular-specs">
            <thead>
              <tr className="border-b border-hairline bg-surface text-[11px] uppercase tracking-[0.08em] text-muted">
                <th className="w-[24%] px-4 py-4 font-medium">Factor</th>
                <th className="w-[38%] border-x border-hairline bg-olive/10 px-4 py-4 font-semibold text-ink">
                  CALTEN Polymer Concentrate + Local Base
                </th>
                <th className="w-[38%] px-4 py-4 font-medium">
                  Pre-Mixed Wet Pails (Smartcret / Mycrocement)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline bg-plaster">
              {ROWS.map((r) => (
                <tr key={r.metric}>
                  <th className="px-4 py-4 align-top font-semibold text-ink">
                    {r.metric}
                  </th>
                  <td className="border-x border-hairline bg-surface/50 px-4 py-4 align-top font-medium text-ink">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-olive" />
                      <span>{r.concentrate}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 align-top text-muted">
                    {r.premixed}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className="mt-16 space-y-8 border-t border-hairline pt-12">
          {FAQS.map((f) => (
            <div key={f.question} className="max-w-3xl">
              <h2 className="text-2xl">{f.question}</h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                {f.answer}
              </p>
            </div>
          ))}
        </section>

        <div className="mt-14 flex flex-wrap gap-3">
          <Link
            href="/calculator"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-plaster hover:bg-olive"
          >
            <span>Calculate Your Exact Savings</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/supply-finder"
            className="inline-flex h-11 items-center rounded-full border border-ink px-6 text-sm text-ink hover:bg-ink hover:text-plaster"
          >
            Find Local Sand &amp; Lime by ZIP
          </Link>
        </div>
      </article>
    </main>
  );
}
