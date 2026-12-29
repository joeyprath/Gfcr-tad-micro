import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title:
    "California Quartz Countertop Ban (2026–2027): Low-Silica Mineral & GFRC Alternatives",
  description:
    "Complete architectural guide to California's December 2026 Cal/OSHA engineered stone quartz ban (≥1% crystalline silica), phased 60/180/360-day timeline, and top low-silica countertop alternatives including polymer microcement overlays and cast GFRC.",
  alternates: {
    canonical: "/compare/california-quartz-countertop-ban-alternatives",
  },
};

const QUARTZ_ALT_MATRIX = [
  {
    material: "CALTEN System 02 Microcement Overlay",
    silicaProfile: "Wet-mixed on-site; optional crushed marble/calcium-carbonate (<1% silica) — zero dry slab sawing",
    installedCost: "$28 – $52 / sq ft ($4.90/sf DIY materials)",
    overExisting: "Yes — direct over scuffed laminate or tile (2.0 mm)",
    seamsAndLook: "100% seamless monolithic architectural stone finish",
    repairable: "Yes — sandable & re-sealable in place",
  },
  {
    material: "CALTEN System 03 Cast GFRC",
    silicaProfile: "Cast wet in melamine mold to exact size — eliminates high-RPM dry quartz cutting",
    installedCost: "$55 – $110 / sq ft ($8–$14/sf shop materials)",
    overExisting: "New cast slab (half the weight of solid rebar concrete)",
    seamsAndLook: "Custom integral sinks, waterfall edges & sculptural forms",
    repairable: "Yes — spot-fillable & 2K re-sealable",
  },
  {
    material: "Engineered Quartz (Prohibited in CA)",
    silicaProfile: "60%–93% crystalline silica bound in polyester resin — banned ≥1% under Dec 2026 CA rule",
    installedCost: "$75 – $140 / sq ft (phasing out in CA)",
    overExisting: "No — requires full demolition & heavy slab rigging",
    seamsAndLook: "Factory slab seams required on L-shapes & islands",
    repairable: "Poor — resin scorches & chips permanently",
  },
  {
    material: "Porcelain / Sintered Stone Slabs",
    silicaProfile: "Typically 10%–35% silica (exempt from resin-stone rule, still requires strict wet fabrication)",
    installedCost: "$85 – $165 / sq ft",
    overExisting: "No — brittle 12 mm slabs require flat full-bed tear-out",
    seamsAndLook: "Printed surface pattern; mitered edges chip easily",
    repairable: "Poor — brittle edge chips cannot be blended invisibly",
  },
  {
    material: "Natural Soapstone / Marble / Granite",
    silicaProfile: "Soapstone & Marble ~0%–5% silica; Granite 20%–45% silica (natural stone exempt from CA ban)",
    installedCost: "$80 – $180 / sq ft",
    overExisting: "No — heavy slab demolition & crane/rigging",
    seamsAndLook: "Natural veining; slab seams on long runs",
    repairable: "Moderate — marble etches from lemon/wine",
  },
];

const QUARTZ_BAN_FAQS = [
  {
    question: "Did California actually ban quartz countertops?",
    answer:
      "Yes. On December 17, 2026, the California Occupational Safety and Health Standards Board (Cal/OSHA) voted unanimously to adopt an emergency regulation prohibiting the manufacture, fabrication, and installation of artificial/engineered stone (quartz) containing 1% or more crystalline silica by weight, following over 700 confirmed fabricator silicosis cases and a 93% safety-violation rate in stone cutting shops.",
  },
  {
    question: "When does the California engineered quartz ban take effect?",
    answer:
      "The regulation rolls out in three phases from its effective date: manufacture and fabrication prohibitions begin at 60 days; a narrow transitional window for pre-contracted inventory closes at 180 days; and the complete prohibition on installing high-silica engineered stone takes full effect at 360 days.",
  },
  {
    question: "Do California homeowners have to remove existing quartz countertops?",
    answer:
      "No. Installed quartz countertops already sitting undisturbed in homes pose zero inhalation risk and do not need to be removed. The silicosis hazard occurs when fabricators saw, grind, and polish dry or poorly wetted resin-quartz slabs.",
  },
  {
    question: "Are microcement and GFRC countertops banned under California's engineered stone rule?",
    answer:
      "No. The Cal/OSHA prohibition specifically targets factory-made resin-bound artificial stone slabs (engineered quartz) cut during shop fabrication. Wet-mixed polymer-modified microcement overlays and shop-cast GFRC (cast to exact final dimension in melamine molds without dry slab sawing) are not engineered quartz stone. Installers should still wear NIOSH N95/P100 protection when weighing dry powders or sanding.",
  },
  {
    question: "Can you make microcement or GFRC with near-zero crystalline silica?",
    answer:
      "Yes. While standard countertop recipes use washed 50-grit silica sand, applicators and GFRC shops seeking ultra-low-silica workflows can substitute graded crushed marble / calcium carbonate aggregate (CaCO₃, <1% free crystalline silica) paired with CALTEN polymer concentrates and metakaolin pozzolan.",
  },
  {
    question: "How does a CALTEN countertop overlay hold up against coffee, wine, and cooking oil?",
    answer:
      "CALTEN System 02 finishes with two coats of commercial waterborne 2K matte aliphatic polyurethane (<8 GU dead-matte). Once cured for 72 hours, the surface blocks espresso, red wine, lemon juice, and olive oil—unlike raw marble or unsealed concrete—while resisting temperatures up to ~250°F (use trivets for direct-from-burner cast iron).",
  },
  {
    question: "Can I resurface my existing laminate or tile countertop instead of buying new slabs?",
    answer:
      "Yes. CALTEN System 02 bonds directly over 60-grit scuffed laminate (Formica®) or abraded ceramic tile at just 1.8–2.2 mm thickness using 01 / PRIME quartz contact primer and fiberglass mesh. A 50 sq ft kitchen countertop costs $245 for the CALTEN kit plus ~$18–$25 in local dry aggregate—saving $3,000–$6,000 vs. slab replacement.",
  },
  {
    question: "Why are architects switching from quartz to monolithic mineral and GFRC surfaces?",
    answer:
      "Beyond the 2026 California regulatory shift, design-build studios prefer monolithic mineral overlays and cast GFRC because they eliminate artificial plastic veining, allow seamless integral waterfall islands and sinks without slab joints, and deliver a quiet architectural matte texture.",
  },
];

export default function CaliforniaQuartzBanPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${BRAND.siteUrl}/compare/california-quartz-countertop-ban-alternatives#faq`,
    mainEntity: QUARTZ_BAN_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${BRAND.siteUrl}/compare/california-quartz-countertop-ban-alternatives#article`,
    headline:
      "California Quartz Countertop Ban (2026–2027): Architectural Low-Silica Alternatives",
    datePublished: "2026-12-28",
    dateModified: "2026-12-28",
    author: { "@type": "Organization", name: BRAND.fullName },
  };

  return (
    <main className="bg-plaster text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article>
        {/* Header */}
        <header className="border-b border-hairline bg-surface py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
              REGULATORY &amp; SPECIFICATION BRIEF // DEC 2026 CAL/OSHA RULE
            </p>
            <h1 className="mt-3 max-w-4xl text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
              California Quartz Countertop Ban: Seamless Mineral &amp; GFRC
              Alternatives
            </h1>

            <div className="mt-8 border border-ink bg-plaster p-6">
              <div className="flex items-start gap-3">
                <ShieldAlert
                  className="mt-0.5 h-5 w-5 shrink-0 text-olive"
                  aria-hidden="true"
                />
                <div className="text-sm leading-relaxed text-ink">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.1em] text-olive uppercase">
                    EXECUTIVE SUMMARY (DECEMBER 17, 2026 CAL/OSHA VOTE)
                  </p>
                  <p className="mt-2">
                    California became the first U.S. state to prohibit the
                    manufacture, fabrication, and installation of artificial
                    engineered quartz stone containing{" "}
                    <strong>&ge;1% crystalline silica</strong> (phasing in at{" "}
                    <span className="font-mono text-xs">60 / 180 / 360 days</span>
                    ). For architects, remodelers, and homeowners replacing
                    quartz in kitchens, vanities, and shower surrounds,{" "}
                    <strong>wet-mixed polymer microcement overlays</strong> and{" "}
                    <strong>mold-cast GFRC</strong> deliver a seamless matte
                    architectural surface without dry slab sawing—at a fraction
                    of porcelain or natural stone slab costs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Comparison Table */}
        <section
          aria-labelledby="quartz-matrix-heading"
          className="border-b border-hairline py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
              POST-QUARTZ SPECIFICATION MATRIX
            </p>
            <h2
              id="quartz-matrix-heading"
              className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
            >
              Comparing Countertop Alternatives After the California Quartz Ban
            </h2>

            <div className="mt-8 overflow-x-auto border border-hairline">
              <table className="w-full min-w-[880px] border-collapse text-left text-xs tabular-specs">
                <thead>
                  <tr className="border-b border-hairline bg-surface font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                    <th scope="col" className="px-4 py-3.5 font-medium">
                      Surface System
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-medium">
                      Silica &amp; Fabrication Profile
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-medium">
                      Installed Cost
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-medium">
                      Over Existing?
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-medium">
                      Visuals &amp; Repairability
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline bg-plaster">
                  {QUARTZ_ALT_MATRIX.map((row, idx) => (
                    <tr
                      key={row.material}
                      className={idx < 2 ? "bg-surface/55" : ""}
                    >
                      <th
                        scope="row"
                        className="px-4 py-4 align-top font-semibold text-ink"
                      >
                        <div className="flex items-start gap-2">
                          {idx < 2 && (
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-olive" />
                          )}
                          <span>{row.material}</span>
                        </div>
                      </th>
                      <td className="px-4 py-4 align-top leading-relaxed text-ink">
                        {row.silicaProfile}
                      </td>
                      <td className="px-4 py-4 align-top font-mono text-ink">
                        {row.installedCost}
                      </td>
                      <td className="px-4 py-4 align-top text-muted">
                        {row.overExisting}
                      </td>
                      <td className="px-4 py-4 align-top leading-relaxed text-muted">
                        <strong className="text-ink">{row.seamsAndLook}.</strong>{" "}
                        {row.repairable}.
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 8 Citation FAQs */}
        <section
          id="faq"
          aria-labelledby="quartz-faq-heading"
          className="border-b border-hairline bg-surface py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
              REGULATORY &amp; MATERIAL FAQS
            </p>
            <h2
              id="quartz-faq-heading"
              className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
            >
              Frequently Asked Questions: California Quartz Ban &amp; Alternatives
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {QUARTZ_BAN_FAQS.map((faq, idx) => (
                <section
                  key={faq.question}
                  className="border border-hairline bg-plaster p-6"
                >
                  <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-olive uppercase">
                    QA // 0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-sm font-semibold text-ink sm:text-base">
                    {faq.question}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-sm">
                    {faq.answer}
                  </p>
                </section>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-ink bg-plaster p-6">
              <div>
                <p className="font-mono text-xs text-olive uppercase">
                  SPECIFY WITHOUT QUARTZ SLAB RISK
                </p>
                <p className="mt-1 text-base font-semibold text-ink">
                  Test CALTEN System 02 (Overlay) or calculate a System 03 GFRC
                  mold cast.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/gfrc-calculator"
                  className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-ink bg-ink px-4 text-xs font-medium tracking-[0.06em] text-plaster uppercase hover:border-olive hover:bg-olive"
                >
                  <span>GFRC Mix Calculator</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-hairline bg-surface px-4 text-xs font-medium tracking-[0.06em] text-ink uppercase hover:border-ink"
                >
                  <span>View All Kits &amp; GFRC</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
