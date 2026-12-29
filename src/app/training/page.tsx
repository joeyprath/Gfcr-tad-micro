import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clapperboard, GraduationCap } from "lucide-react";
import {
  GfrcMoldCrossSectionSvg,
  OverTileMeshSvg,
  TrowelAngleSvg,
  WetRoomCutawaySvg,
} from "@/components/TrainingDiagrams";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Field Training Hub — Diagrams, Manual & QR Video Scripts",
  description:
    "Certification-free CALTEN field training manual: architectural SVG cross-sections, trowel angle guides, over-tile mesh bridging, GFRC mold anatomy, and 5 film-ready iPhone jobsite video scripts.",
  alternates: {
    canonical: "/training",
  },
};

const VIDEO_SHOT_SCRIPTS = [
  {
    code: "QR-01 // MIXING",
    title: "Mixing to Peanut-Butter Consistency (Zero Pinholes)",
    duration: "60 sec · Vertical 9:16",
    camera: "iPhone 1x on tripod looking straight down into 5-gal bucket in bright shop light.",
    shots: [
      "0:00–0:12 — Pour 10 lbs dry local sand/lime/Portland + 1 CALTEN pouch; dry-whisk 60 sec BEFORE water.",
      "0:12–0:35 — Add 1.05 qt cool water; run paddle mixer at low 350 RPM (never whip foam).",
      "0:35–0:50 — Scoop mortar onto inverted stainless trowel and tilt 90°: paste hangs stiff like Jif peanut butter.",
      "0:50–1:00 — Hold up 5-minute slake timer graphic: let polymer & HPMC hydrate, remix 30 sec, go.",
    ],
  },
  {
    code: "QR-02 // MESH EMBED",
    title: "Embedding 160 gsm Fiberglass Mesh Over Tile Without Bubbles",
    duration: "75 sec · Vertical 9:16",
    camera: "Raking side light on 4×4 mock-up tile board to show grout lines disappearing.",
    shots: [
      "0:00–0:15 — Tap dry 01 / PRIME quartz grit so mic catches the sandpaper sound.",
      "0:15–0:35 — Trowel 0.6 mm Base Pass 1 at 15° blade angle across abraded tile.",
      "0:35–0:58 — Press pre-cut 160 gsm mesh from center outward at 30° angle until weave vanishes cleanly.",
      "0:58–1:15 — Close-up after 3 hrs + 80-grit kiss sand + tight Base Pass 2: dead-flat surface.",
    ],
  },
  {
    code: "QR-03 // TROWEL FINISH",
    title: "Burnishing Tight vs. Soft Matte Finish (No Dark Steel Marks)",
    duration: "65 sec · Vertical 9:16",
    camera: "Close-up over-the-shoulder angle following rounded stainless trowel arcs.",
    shots: [
      "0:00–0:20 — Apply Finish Pass 1 in sweeping 18-inch irregular arcs—never straight brick-grid rows.",
      "0:20–0:42 — Show leather-hard timing check on Finish Pass 2 (25 min in: cool to touch, no finger transfer).",
      "0:42–0:55 — Compress at 45° with clean flexible stainless blade for quiet stone burnish.",
      "0:55–1:05 — Show edge-feathering at 60° so next day's adjoining wall blends invisibly.",
    ],
  },
  {
    code: "QR-04 // 2K SEALING",
    title: "Mixing & Cross-Rolling Waterborne 2K Matte PU (Zero Lap Lines)",
    duration: "70 sec · Vertical 9:16",
    camera: "Bench close-up for Part A + Part B stir, then wide shot of wet-edge rolling.",
    shots: [
      "0:00–0:18 — Check <4% pinless moisture meter reading on cured mineral surface.",
      "0:18–0:38 — Pour pre-measured Part B into Part A, hand-stir gently 2 min (no drill bubbles), 5 min induction.",
      "0:38–0:58 — Roll ultra-thin with 1/4 in microfiber roller; back-roll dry so corners never puddle white.",
      "0:58–1:10 — Overnight stain torture test cut: espresso + olive oil wiped clean off cured 72-hr board.",
    ],
  },
  {
    code: "QR-05 // GFRC CAST",
    title: "Casting a 3/4 in GFRC Vanity Top (Face Coat + AR Fiber Backer)",
    duration: "90 sec · Vertical 9:16",
    camera: "Shop table tripod framing waxed melamine mold from corner angle.",
    shots: [
      "0:00–0:20 — Show 0.32 w/c PCE fluid Face Coat pouring smoothly with zero coarse gravel.",
      "0:20–0:45 — Brush/mist 3 mm un-fibered face coat into corners and bottom of melamine mold.",
      "0:45–1:12 — Hand-pack 12–15 mm Backer Coat loaded with 4% 3/4 in ZrO₂ AR Glass Fibers; roll with ribbed roller.",
      "1:12–1:30 — Next-day 24-hr demold flip: crisp edges, zero fiber print-through, half the weight of rebar stone.",
    ],
  },
];

export default function TrainingHubPage() {
  return (
    <main className="bg-plaster text-ink">
      {/* Header */}
      <section className="no-print border-b border-hairline bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-olive uppercase">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>ZERO-SEMINAR FIELD ACADEMY // OPEN DOCUMENTATION</span>
              </div>
              <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
                Field Training Manual &amp; Technical Diagrams
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Everything other brands lock behind a $2,500 weekend workshop—
                published openly in crisp architectural cross-sections, trowel
                mechanics, GFRC mold anatomy, and QR-ready jobsite video scripts
                for your crew.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <PrintButton label="Print Field Manual" />
              <Link
                href="/specs"
                className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-hairline bg-plaster px-4 font-mono text-[11px] font-medium text-ink uppercase transition-colors hover:border-ink"
              >
                <span>Bilingual Mix Tables (EN/ES)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: 4 Architectural SVG Technical Diagrams */}
      <section
        aria-labelledby="diagrams-heading"
        className="border-b border-hairline py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
            ARCHITECTURAL DETAIL DRAWINGS // VECTOR SPEC PLATES
          </p>
          <h2
            id="diagrams-heading"
            className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
          >
            4 Essential Jobsite Cross-Sections &amp; Mechanics
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <figure className="space-y-3">
              <WetRoomCutawaySvg />
              <figcaption className="text-xs leading-relaxed text-muted">
                <strong className="font-mono text-ink">FIG. T-01:</strong>{" "}
                Complete 4-step wet-room profile. Total decorative mineral build
                measures 1.8–2.2 mm over a mandatory ANSI A118.10 waterproof
                membrane.
              </figcaption>
            </figure>

            <figure className="space-y-3">
              <TrowelAngleSvg />
              <figcaption className="text-xs leading-relaxed text-muted">
                <strong className="font-mono text-ink">FIG. T-02:</strong> Keep
                the flexible stainless blade low (15°–30°) when building base
                and embedding mesh; raise to 45°–60° during leather-hard
                burnishing and edge feathering.
              </figcaption>
            </figure>

            <figure className="space-y-3">
              <OverTileMeshSvg />
              <figcaption className="text-xs leading-relaxed text-muted">
                <strong className="font-mono text-ink">FIG. T-03:</strong>{" "}
                Flush-filling recessed ceramic grout joints prior to 160 gsm AR
                mesh lamination prevents differential shrinkage shadows.
              </figcaption>
            </figure>

            <figure className="space-y-3">
              <GfrcMoldCrossSectionSvg />
              <figcaption className="text-xs leading-relaxed text-muted">
                <strong className="font-mono text-ink">FIG. T-04:</strong>{" "}
                System 03 cast-face-down GFRC anatomy separating a 3 mm
                zero-fiber architectural face coat from a 12–15 mm ZrO₂ AR
                glass-fiber backer coat.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Section 2: 5 Film-Ready iPhone Video Shot Scripts (For Pouch QR Codes) */}
      <section
        id="video-scripts"
        aria-labelledby="scripts-heading"
        className="bg-surface py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-olive uppercase">
              <Clapperboard className="h-3.5 w-3.5" aria-hidden="true" />
              <span>QR POUCH VIDEO LIBRARY // PRODUCTION SHOT LISTS</span>
            </div>
            <h2
              id="scripts-heading"
              className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
            >
              5 Film-Ready iPhone Jobsite Training Scripts
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Raw, well-lit 60-second iPhone jobsite demonstrations outperform
              over-produced studio videos 5-to-1 with remodelers and DIYers.
              Film these 5 modules on your bench test boards and link them
              directly to the QR codes printed on every CALTEN pouch.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {VIDEO_SHOT_SCRIPTS.map((script) => (
              <article
                key={script.code}
                className="flex flex-col justify-between border border-hairline bg-plaster p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3 font-mono text-[10px] uppercase">
                    <span className="font-semibold tracking-[0.1em] text-olive">
                      {script.code}
                    </span>
                    <span className="text-muted">{script.duration}</span>
                  </div>

                  <h3 className="mt-3.5 text-base font-semibold text-ink">
                    {script.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] text-muted">
                    CAMERA: {script.camera}
                  </p>

                  <ol className="mt-4 space-y-2 border-t border-hairline pt-3.5 text-xs leading-relaxed text-ink">
                    {script.shots.map((cue) => (
                      <li key={cue}>{cue}</li>
                    ))}
                  </ol>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
