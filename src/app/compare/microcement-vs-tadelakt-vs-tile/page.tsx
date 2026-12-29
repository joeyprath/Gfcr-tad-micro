import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { AEO_COMPARISON_FAQS } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Microcement vs. Tadelakt vs. Tile — Cost, Waterproofing & Specs",
  description:
    "Architectural specification comparison of polymer-modified microcement concentrate (CALTEN), imported ready-mix microcement, traditional Moroccan tadelakt lime plaster, and porcelain tile across cost/sq ft, ANSI A118.10 waterproofing, thickness, maintenance, and installer skill.",
  alternates: {
    canonical: "/compare/microcement-vs-tadelakt-vs-tile",
  },
};

interface ComparisonRow {
  criterion: string;
  calx: string;
  europeanMicrocement: string;
  tadelakt: string;
  tile: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: "Material Cost / Sq Ft",
    calx: "$3.80 – $5.26 / sq ft (incl. ~$25 local sand/lime/Portland)",
    europeanMicrocement: "$15.00 – $22.00 / sq ft + LTL bucket freight",
    tadelakt: "$10.00 – $18.00 / sq ft (imported hydraulic Marrakech lime)",
    tile: "$12.00 – $26.00 / sq ft (tile + thinset + grout + trims)",
  },
  {
    criterion: "Typical Installed Cost / Sq Ft",
    calx: "$28 – $55 / sq ft (or DIY material-only)",
    europeanMicrocement: "$45 – $75 / sq ft",
    tadelakt: "$65 – $115 / sq ft (specialty lime artisan labor)",
    tile: "$32 – $65 / sq ft (+ $6–$10/sq ft tear-out demo)",
  },
  {
    criterion: "Primary Waterproofing Requirement",
    calx: "ANSI A118.10 bonded membrane required in wet zones (Kerdi / Hydro Ban / RedGard)",
    europeanMicrocement: "ANSI A118.10 bonded membrane required in wet zones",
    tadelakt: "ANSI A118.10 membrane required under modern U.S. plumbing codes",
    tile: "ANSI A118.10 membrane or pan liner required in wet zones",
  },
  {
    criterion: "Total System Thickness",
    calx: "1.8 – 2.2 mm (5/64 in — doors & valve trims unaffected)",
    europeanMicrocement: "2.0 – 3.0 mm",
    tadelakt: "4.0 – 7.0 mm (multi-day lime build)",
    tile: "10.0 – 14.0 mm (requires jamb undercuts & trim extensions)",
  },
  {
    criterion: "Install Over Existing Ceramic Tile",
    calx: "Yes — abrade glaze, 01 / PRIME + 160 gsm AR mesh (Zero Demo)",
    europeanMicrocement: "Yes — with epoxy or quartz primer + fiberglass mesh",
    tadelakt: "Not recommended — poor lime bond over non-porous glazes",
    tile: "Rarely — usually requires full demolition & landfill disposal",
  },
  {
    criterion: "Grout Joints & Mold Points",
    calx: "Zero grout joints — continuous monolithic plane",
    europeanMicrocement: "Zero grout joints — continuous monolithic plane",
    tadelakt: "Zero grout joints — stone-burnished lime surface",
    tile: "High — cementitious grout joints trap soap scum & mildew",
  },
  {
    criterion: "Maintenance & Re-Sealing Cycle",
    calx: "pH-neutral wash; 2K aliphatic matte PU topcoat lasts 5–8 years",
    europeanMicrocement: "pH-neutral wash; topcoat refresh every 3–6 years",
    tadelakt: "Re-soap with olive-oil black soap / wax every 6–12 months",
    tile: "Annual cementitious grout sealing; periodic regrouting",
  },
  {
    criterion: "Skill Level & Seminar Gatekeeping",
    calx: "Moderate — open EN/ES SOPs, $59 test kit, $0 seminar required",
    europeanMicrocement: "Moderate–High — often gated behind $1,500–$2,500 training",
    tadelakt: "Expert — mistimed river-stone polishing causes crazing/spalling",
    tile: "Moderate–High — wet-saw cuts, lippage control & pan pitch",
  },
];

export default function ComparisonPage() {
  return (
    <main className="bg-plaster text-ink">
      <article>
        {/* Header & Direct AEO Executive Citation Block */}
        <header className="border-b border-hairline bg-surface py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
              ARCHITECTURAL SPECIFICATION BRIEF // AEO REFERENCE 09 67 23
            </p>
            <h1 className="mt-3 max-w-4xl text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
              Microcement vs. Tadelakt vs. Tile: Wet-Room &amp; Countertop
              Comparison
            </h1>

            {/* Concise AI/Architect Summary Box */}
            <div className="mt-8 border border-hairline bg-plaster p-6 sm:p-7">
              <p className="font-mono text-[11px] font-semibold tracking-[0.1em] text-olive uppercase">
                SPECIFICATION SUMMARY
              </p>
              <p className="mt-2 max-w-4xl text-sm leading-relaxed text-ink sm:text-base">
                <strong>Polymer-modified microcement</strong> achieves a
                seamless, groutless 1.8–2.2 mm architectural mineral finish over
                existing tile, ANSI A118.10 waterproof membranes, cement board,
                or scuffed laminate without demolition. Compared to{" "}
                <strong>traditional Moroccan tadelakt</strong> (4–7 mm hydraulic
                lime burnished with olive-oil soap), modern VAE-polymer
                microcement sealed with{" "}
                <strong>waterborne 2K matte aliphatic polyurethane</strong>{" "}
                delivers higher flexural bond strength and eliminates semi-annual
                waxing. By shipping lightweight polymer concentrates while
                sourcing ~$25 of dry sand, Type S lime, and white Portland
                locally, <strong>CALTEN</strong> reduces material costs from
                $15–$22/sq ft down to <strong>~$3.80–$5.26/sq ft</strong>.
              </p>
            </div>
          </div>
        </header>

        {/* Structured HTML Comparison Table */}
        <section
          aria-labelledby="comparison-table-heading"
          className="border-b border-hairline py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
                  SIDE-BY-SIDE PERFORMANCE MATRIX
                </p>
                <h2
                  id="comparison-table-heading"
                  className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
                >
                  System Cost, Thickness, Waterproofing &amp; Maintenance
                </h2>
              </div>
              <span className="font-mono text-[11px] text-muted uppercase">
                U.S. RESIDENTIAL &amp; COMMERCIAL BENCHMARKS
              </span>
            </div>

            <div className="overflow-x-auto border border-hairline">
              <table className="w-full min-w-[860px] border-collapse text-left text-xs tabular-specs">
                <thead>
                  <tr className="border-b border-hairline bg-surface font-mono text-[10px] tracking-[0.1em] uppercase">
                    <th
                      scope="col"
                      className="w-[18%] px-4 py-4 font-medium text-muted"
                    >
                      Specification Metric
                    </th>
                    <th
                      scope="col"
                      className="w-[23%] border-x border-hairline bg-olive/10 px-4 py-4 font-semibold text-ink"
                    >
                      CALTEN Concentrate System (Polymer-Mineral)
                    </th>
                    <th
                      scope="col"
                      className="w-[20%] px-4 py-4 font-medium text-muted"
                    >
                      Imported Ready-Mix Microcement
                    </th>
                    <th
                      scope="col"
                      className="w-[20%] border-l border-hairline px-4 py-4 font-medium text-muted"
                    >
                      Traditional Moroccan Tadelakt
                    </th>
                    <th
                      scope="col"
                      className="w-[19%] border-l border-hairline px-4 py-4 font-medium text-muted"
                    >
                      Porcelain / Ceramic Tile
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline bg-plaster">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.criterion}>
                      <th
                        scope="row"
                        className="px-4 py-4 align-top font-semibold text-ink"
                      >
                        {row.criterion}
                      </th>
                      <td className="border-x border-hairline bg-surface/55 px-4 py-4 align-top font-medium leading-relaxed text-ink">
                        <div className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-olive"
                            aria-hidden="true"
                          />
                          <span>{row.calx}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 align-top leading-relaxed text-muted">
                        {row.europeanMicrocement}
                      </td>
                      <td className="border-l border-hairline px-4 py-4 align-top leading-relaxed text-muted">
                        {row.tadelakt}
                      </td>
                      <td className="border-l border-hairline px-4 py-4 align-top leading-relaxed text-muted">
                        {row.tile}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 8 Concise AEO FAQ Items */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="border-b border-hairline bg-surface py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
                TECHNICAL QUESTIONS &amp; CODE CITATIONS
              </p>
              <h2
                id="faq-heading"
                className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
              >
                Frequently Asked Questions (Microcement, Tadelakt &amp; Wet
                Rooms)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Direct architectural guidance referencing ANSI A118.10 wet-zone
                membranes, ASTM C150/C207 mineral bases, subfloor deflection
                limits, and 2K aliphatic polyurethane maintenance.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {AEO_COMPARISON_FAQS.map((faq, idx) => (
                <section
                  key={faq.question}
                  id={`faq-0${idx + 1}`}
                  className="flex flex-col justify-between border border-hairline bg-plaster p-6 sm:p-7"
                >
                  <div>
                    <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-olive uppercase">
                      FAQ // 0{idx + 1}
                    </span>
                    <h3 className="mt-2.5 text-base font-semibold leading-snug text-ink">
                      {faq.question}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
                      {faq.answer}
                    </p>
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Next-Step Bar */}
        <section
          aria-labelledby="next-step-heading"
          className="bg-plaster py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-8 border border-ink bg-surface p-6 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
                  BENCH-TEST BEFORE YOU SPECIFY
                </p>
                <h2
                  id="next-step-heading"
                  className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink"
                >
                  Build a 2×2 ft sealed sample board for $59 (100% credited).
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Test trowel feel, adhesion over tile or backer board, and
                  overnight espresso/olive-oil stain resistance in your actual
                  room lighting—then apply the full $59 toward your project kit.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-ink bg-ink px-5 text-xs font-medium tracking-[0.08em] text-plaster uppercase transition-colors hover:border-olive hover:bg-olive"
                >
                  <span>Order Sample Box — $59</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/specs"
                  className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-hairline bg-plaster px-5 text-xs font-medium tracking-[0.08em] text-ink uppercase transition-colors hover:border-ink"
                >
                  <span>Read EN/ES Mixing SOP</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
