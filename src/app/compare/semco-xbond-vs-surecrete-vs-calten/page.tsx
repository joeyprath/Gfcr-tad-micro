import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title: "SEMCO X-Bond vs. SureCrete MicroTek vs. CALTEN (2026 USA Comparison)",
  description:
    "Honest architectural comparison of SEMCO X-Bond, SureCrete MicroTek, and CALTEN polymer-modified microcement kits across price per sq ft, local availability, DIY accessibility, waterproofing, and color consistency.",
  alternates: { canonical: "/compare/semco-xbond-vs-surecrete-vs-calten" },
};

const ROWS = [
  {
    metric: "Typical Material Cost (150 sq ft Shower)",
    calten: "$545 Kit + ~$25 local sand/lime/Portland (~$3.80/sq ft)",
    semco: "$1,400 – $2,100+ (full liquid + stone kit + shipping)",
    surecrete: "$650 – $1,100 (varies by regional concrete distributor)",
  },
  {
    metric: "How You Buy It",
    calten: "Direct online parcel (UPS Ground 24h) + 250-city local sand finder",
    semco: "Direct online / dealer network",
    surecrete: "Regional commercial concrete distributors (call to locate)",
  },
  {
    metric: "Shipping Weight (150 sq ft)",
    calten: "~14.8 lbs parcel (zero LTL freight)",
    semco: "110 – 160+ lbs heavy pails / LTL freight",
    surecrete: "100 – 150 lbs bagged powder + pails",
  },
  {
    metric: "Color Palette & Consistency",
    calten: "4 curated architectural earth tones, pre-weighed per 10 lb batch",
    semco: "Wide industrial color chart; liquid tints",
    surecrete: "Wide color packs (must pre-disperse carefully to avoid streaks)",
  },
  {
    metric: "Topcoat Sealer System",
    calten: "Commercial Waterborne 2K Dead-Matte Aliphatic PU (<8 GU)",
    semco: "Multi-coat proprietary X-Bond / Satin Stone sealers",
    surecrete: "XS-327 / DK-400 2K Polyurethane options",
  },
  {
    metric: "Training / Gatekeeping",
    calten: "Zero seminar required — open EN/ES SOPs, diagrams & $59 credited test box",
    semco: "DIY kits available; pro workshops offered for commercial crews",
    surecrete: "Trade-oriented concrete supply ecosystem; DIYers welcome via dealers",
  },
];

const FAQS = [
  {
    question: "How does CALTEN compare to SEMCO X-Bond for going over existing tile?",
    answer:
      "Both systems are engineered to resurface sound ceramic or porcelain tile without demolition using a quartz/bonding primer, flexible polymer-modified base layers, and commercial topcoats. The main difference is logistics and cost: SEMCO ships heavy full-weight stone/polymer kits (~$9–$14/sq ft), whereas CALTEN ships lightweight German VAE polymer concentrates, 160 gsm mesh, pigment, and 2K matte PU sealer while you buy ~$25 of local sand, lime, and white Portland—cutting total material cost roughly in half.",
  },
  {
    question: "Is SureCrete MicroTek good for DIY showers?",
    answer:
      "SureCrete MicroTek is a proven commercial cementitious topping widely used by U.S. decorative concrete contractors. DIYers occasionally struggle with locating a retail-friendly local SureCrete distributor and avoiding dry-color streaking ('shooting stars') during mixing. CALTEN solves both by shipping direct to your door with pre-weighed batch pouches and an automated 250-city local masonry yard finder.",
  },
  {
    question: "Do any of these microcement brands replace shower waterproofing?",
    answer:
      "No. Whether you choose CALTEN, SEMCO X-Bond, or SureCrete MicroTek, a 2 mm decorative mineral topping in a U.S. walk-in shower must be applied over a code-compliant ANSI A118.10 waterproof membrane (such as Schluter-KERDI, GoBoard, Laticrete Hydro Ban, or RedGard).",
  },
  {
    question: "Can I test CALTEN before committing to a full bathroom?",
    answer:
      "Yes. Order the $59 Sample Box (includes 4 cured swatches, a 2 sq ft test pouch requiring no local sand, primer, and 2K matte sealer) and apply the full $59 directly as a credit toward your first 50 or 150 sq ft kit.",
  },
];

export default function SemcoSurecreteComparePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${BRAND.siteUrl}/compare/semco-xbond-vs-surecrete-vs-calten#faq`,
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
        <p className="eyebrow">U.S. Brand Comparison · 2026</p>
        <h1 className="mt-4 max-w-4xl text-4xl sm:text-6xl">
          SEMCO X-Bond vs. SureCrete MicroTek vs. CALTEN
        </h1>
        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted">
          Comparing the three most-searched American microcement systems across
          true material cost per square foot, shipping weight, color
          consistency, and DIY vs. trade accessibility.
        </p>

        <div className="mt-12 overflow-x-auto border border-hairline">
          <table className="w-full min-w-[780px] border-collapse text-left text-xs tabular-specs">
            <thead>
              <tr className="border-b border-hairline bg-surface text-[11px] uppercase tracking-[0.08em] text-muted">
                <th className="px-4 py-4 font-medium">Criterion</th>
                <th className="border-x border-hairline bg-olive/10 px-4 py-4 font-semibold text-ink">
                  CALTEN Concentrate
                </th>
                <th className="px-4 py-4 font-medium">SEMCO X-Bond</th>
                <th className="border-l border-hairline px-4 py-4 font-medium">
                  SureCrete MicroTek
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
                      <span>{r.calten}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 align-top text-muted">{r.semco}</td>
                  <td className="border-l border-hairline px-4 py-4 align-top text-muted">
                    {r.surecrete}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className="mt-16 grid grid-cols-1 gap-8 border-t border-hairline pt-12 md:grid-cols-2">
          {FAQS.map((f) => (
            <div key={f.question}>
              <h2 className="text-2xl">{f.question}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {f.answer}
              </p>
            </div>
          ))}
        </section>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-y border-ink py-8">
          <div>
            <p className="eyebrow">Compare in your own light</p>
            <p className="serif mt-1 text-2xl text-ink">
              Order the $59 Sample Box (100% credited toward your first kit).
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/order?sku=sample-box"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-plaster hover:bg-olive"
            >
              <span>Order Sample Box — $59</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/calculator"
              className="inline-flex h-11 items-center rounded-full border border-ink px-6 text-sm text-ink hover:bg-ink hover:text-plaster"
            >
              Cost Calculator
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
