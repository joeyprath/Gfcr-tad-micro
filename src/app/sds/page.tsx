import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Download, FileCheck2, ShieldAlert } from "lucide-react";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title: "Safety Data Sheets (OSHA 16-Section GHS SDS) & VOC Compliance",
  description:
    "Download OSHA 29 CFR 1910.1200 16-section Safety Data Sheets (SDS), GHS hazard summaries, PPE requirements, and SCAQMD VOC compliance documentation for CALTEN mineral concentrates, contact primer, and 2K aliphatic PU sealer.",
  alternates: {
    canonical: "/sds",
  },
};

const SDS_DOCUMENTS = [
  {
    id: "CALTEN-SDS-01",
    title: "Dry Polymer & Mineral Concentrate Pouches (Systems 01, 02 & 03 GFRC)",
    signalWord: "WARNING (DANGER once blended w/ local cement/silica)",
    voc: "0 g/L (Dry Powder)",
    hazards:
      "Eye irritant (H320) as shipped. Blending with locally purchased Portland cement, Type S lime, and silica sand introduces alkaline burn (H314/H318) and respirable crystalline silica (H350/H372) hazards.",
    ppe: "NIOSH N95/P100 respirator during dry weighing & sanding; 6-mil nitrile gloves; ANSI Z87.1 goggles.",
    href: "/docs/CALTEN-SDS-01-Polymer-Concentrate.txt",
  },
  {
    id: "CALTEN-SDS-02",
    title: "01 / PRIME — High-Bond Quartz Contact Primer",
    signalWord: "WARNING",
    voc: "< 5 g/L (SCAQMD Compliant)",
    hazards:
      "Waterborne acrylic-silica emulsion. Mild skin & eye irritation (H315/H319). Quartz grit is wet-bound (non-respirable as liquid).",
    ppe: "Nitrile gloves, safety glasses, protect pail from freezing (<32°F).",
    href: "/docs/CALTEN-SDS-02-Quartz-Contact-Primer.txt",
  },
  {
    id: "CALTEN-SDS-03",
    title: "04 / SEAL — Waterborne 2K Matte Aliphatic Polyurethane (Part A + Part B)",
    signalWord: "DANGER (Part B HDI Hardener)",
    voc: "< 50 g/L (SCAQMD Compliant)",
    hazards:
      "Part B contains hexamethylene diisocyanate (HDI) homopolymer: skin & respiratory sensitizer (H317, H332, H334, H335). Roll-apply only; never spray-atomize without supplied air.",
    ppe: "6-mil nitrile gloves, chemical splash goggles, active cross-ventilation (OV respirator in unventilated rooms).",
    href: "/docs/CALTEN-SDS-03-2K-Aliphatic-PU-Sealer.txt",
  },
];

export default function SdsCompliancePage() {
  return (
    <main className="bg-plaster text-ink">
      {/* Header */}
      <section className="border-b border-hairline bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
            OSHA 29 CFR 1910.1200 (HAZCOM 2012) // GHS REV. 9 COMPLIANCE
          </p>
          <h1 className="mt-3 max-w-4xl text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
            Safety Data Sheets (SDS) &amp; Jobsite PPE Hub
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            Transparent 16-section OSHA Safety Data Sheets, GHS hazard codes,
            and SCAQMD VOC compliance documentation for architects, commercial
            jobsite safety officers, and DIY applicators.
          </p>

          {/* Pre-Production Verification Notice */}
          <div className="mt-6 flex items-start gap-3 border border-ink bg-plaster p-4 text-xs leading-relaxed">
            <ShieldAlert
              className="mt-0.5 h-4 w-4 shrink-0 text-olive"
              aria-hidden="true"
            />
            <div>
              <strong className="font-mono tracking-[0.06em] text-ink uppercase">
                PRE-PRODUCTION DRAFT NOTICE:{" "}
              </strong>
              <span className="text-muted">
                These 16-section OSHA GHS documents are formatted directly to 29
                CFR 1910.1200 Appendix D for pre-launch submittals. Prior to
                commercial shipment, replace with certified lab-authored PDFs
                and register a 24-hour emergency number ({BRAND.sdsEmergencyPhone}
                ).
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3 SDS Download Cards */}
      <section className="border-b border-hairline py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {SDS_DOCUMENTS.map((doc) => (
              <article
                key={doc.id}
                className="border border-hairline bg-surface p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-4 lg:flex-row lg:items-center">
                  <div>
                    <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-olive uppercase">
                      {doc.id} · 16-SECTION OSHA GHS
                    </span>
                    <h2 className="mt-1 text-lg font-semibold text-ink sm:text-xl">
                      {doc.title}
                    </h2>
                  </div>

                  <a
                    href={doc.href}
                    download
                    className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[2px] border border-ink bg-ink px-4 font-mono text-[11px] font-medium tracking-[0.06em] text-plaster uppercase transition-colors hover:border-olive hover:bg-olive"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download 16-Section SDS (.TXT)</span>
                  </a>
                </div>

                <dl className="mt-5 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
                  <div className="border border-hairline bg-plaster p-3.5">
                    <dt className="font-mono text-[10px] text-muted uppercase">
                      GHS SIGNAL WORD
                    </dt>
                    <dd className="mt-1 font-mono font-semibold text-ink">
                      {doc.signalWord}
                    </dd>
                  </div>
                  <div className="border border-hairline bg-plaster p-3.5">
                    <dt className="font-mono text-[10px] text-muted uppercase">
                      VOC RATING
                    </dt>
                    <dd className="mt-1 font-mono font-semibold text-olive">
                      {doc.voc}
                    </dd>
                  </div>
                  <div className="border border-hairline bg-plaster p-3.5">
                    <dt className="font-mono text-[10px] text-muted uppercase">
                      PRIMARY HAZARDS (H-CODES)
                    </dt>
                    <dd className="mt-1 leading-relaxed text-muted">
                      {doc.hazards}
                    </dd>
                  </div>
                  <div className="border border-hairline bg-plaster p-3.5">
                    <dt className="font-mono text-[10px] text-muted uppercase">
                      MANDATORY JOBSITE PPE
                    </dt>
                    <dd className="mt-1 leading-relaxed font-medium text-ink">
                      {doc.ppe}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          {/* CSI 3-Part Spec Cross-Link */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-hairline bg-surface p-6">
            <div className="flex items-start gap-3">
              <FileCheck2
                className="mt-0.5 h-5 w-5 text-olive"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-xs font-semibold text-ink uppercase">
                  CSI MASTERFORMAT SECTION 09 67 23 + BILINGUAL SOP
                </p>
                <p className="mt-1 text-xs text-muted">
                  Need mixing ratios, open-time tables, or the 3-part
                  architectural CSI spec draft?
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="/docs/CALTEN-CSI-09-67-23-Spec-Draft.txt"
                download
                className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-ink bg-plaster px-4 font-mono text-[11px] font-medium text-ink uppercase hover:bg-ink hover:text-plaster"
              >
                <span>Download CSI 09 67 23</span>
              </a>
              <Link
                href="/specs"
                className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-hairline bg-plaster px-4 font-mono text-[11px] font-medium text-ink uppercase hover:border-ink"
              >
                <span>Open Mixing SOP &rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
