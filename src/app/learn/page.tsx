import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, FlaskConical } from "lucide-react";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title: "History & Chemistry of Tadelakt, GFRC & Polymer Microcement",
  description:
    "Plain-English architectural chemistry guide to Moroccan tadelakt (why olive oil soap works), Glass Fiber Reinforced Concrete (GFRC zirconia fibers, PCE superplasticizers & pozzolans), and modern polymer-modified microcement.",
  alternates: {
    canonical: "/learn",
  },
};

const CHEMISTRY_MATRIX = [
  {
    attribute: "Primary Binder",
    tadelakt: "Hydraulic Marrakech Lime (Ca(OH)₂ + natural clay silicates)",
    gfrc: "ASTM C150 White Portland + Reactive Pozzolan (Metakaolin)",
    microcement: "Type S Lime / White Portland + German VAE Polymer (RDP)",
  },
  {
    attribute: "Reinforcement",
    tadelakt: "None (relies on masonry brick/stone wall mass)",
    gfrc: "3%–5% Chopped AR Glass Fibers (≥16% ZrO₂ zirconia)",
    microcement: "160 gsm ZrO₂ Alkali-Resistant Fiberglass Mesh in Base Coat",
  },
  {
    attribute: "Water Resistance Mechanism",
    tadelakt: "Calcium oleate soap crystals (olive-oil saponification)",
    gfrc: "Ultra-low 0.32 w/c density + Waterborne 2K Aliphatic PU",
    microcement: "ANSI A118.10 membrane below + 2K Matte Aliphatic PU above",
  },
  {
    attribute: "Nominal Thickness",
    tadelakt: "4.0 – 7.0 mm (hand-burnished over masonry)",
    gfrc: "15 – 20 mm (3 mm face coat + 12–15 mm fiber backer)",
    microcement: "1.8 – 2.2 mm (over existing tile, backer, or laminate)",
  },
  {
    attribute: "Best Architectural Use",
    tadelakt: "Dry feature walls, niches & heritage hammam masonry",
    gfrc: "Cast-in-shop countertops, integral sinks, fireplace surrounds & panels",
    microcement: "Zero-demo showers, wet rooms, vanities & countertop overlays",
  },
];

export default function MineralHistoryPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${BRAND.siteUrl}/learn#article`,
    headline:
      "The History & Chemistry of Tadelakt, GFRC, and Polymer-Modified Microcement",
    description:
      "An architectural guide explaining olive-oil saponification in Moroccan tadelakt, zirconia alkali-resistant fibers and PCE water reducers in GFRC, and VAE polymer coalescence in modern microcement.",
    author: {
      "@type": "Organization",
      name: BRAND.fullName,
    },
    publisher: {
      "@type": "Organization",
      name: BRAND.fullName,
      url: BRAND.siteUrl,
    },
    datePublished: "2026-12-28",
    dateModified: "2026-12-28",
  };

  return (
    <main className="bg-plaster text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article>
        {/* Editorial Hero Header */}
        <header className="border-b border-hairline bg-surface py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-olive uppercase">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>CALTEN TECHNICAL MONOGRAPH // MATERIAL HISTORY &amp; CHEMISTRY</span>
            </div>

            <h1 className="mt-4 max-w-4xl text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
              Tadelakt, GFRC, and Microcement: How Mineral Surfaces Actually Work.
            </h1>

            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
              Architectural mineral finishes shouldn&apos;t feel like a secret
              guild or a $2,500 workshop mystery. Here is the plain-English
              history and chemistry behind why Moroccan olive-oil soap sealed
              limestone bathhouses, how 1960s zirconia glass fibers invented
              thin cast concrete countertops (GFRC), and how modern German
              polymers bridge both worlds.
            </p>

            {/* Quick Chapter Navigation */}
            <nav
              aria-label="Monograph chapters"
              className="mt-8 flex flex-wrap gap-2 border-t border-hairline pt-6"
            >
              <a
                href="#tadelakt-chemistry"
                className="rounded-[2px] border border-hairline bg-plaster px-3.5 py-2 font-mono text-[11px] text-ink transition-colors hover:border-ink"
              >
                01 // Tadelakt &amp; Olive Oil Saponification
              </a>
              <a
                href="#gfrc-history"
                className="rounded-[2px] border border-hairline bg-plaster px-3.5 py-2 font-mono text-[11px] text-ink transition-colors hover:border-ink"
              >
                02 // GFRC: Zirconia Fibers, PCE &amp; Pozzolans
              </a>
              <a
                href="#microcement-modern"
                className="rounded-[2px] border border-hairline bg-plaster px-3.5 py-2 font-mono text-[11px] text-ink transition-colors hover:border-ink"
              >
                03 // Polymer Microcement &amp; The 2026 Quartz Shift
              </a>
              <a
                href="#chemistry-matrix"
                className="rounded-[2px] border border-hairline bg-plaster px-3.5 py-2 font-mono text-[11px] text-ink transition-colors hover:border-ink"
              >
                04 // Side-by-Side Chemistry Matrix
              </a>
            </nav>
          </div>
        </header>

        {/* Chapter 01: Tadelakt & Why Olive Oil Worked */}
        <section
          id="tadelakt-chemistry"
          aria-labelledby="ch1-heading"
          className="border-b border-hairline py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs font-semibold tracking-[0.14em] text-olive uppercase">
                  CHAPTER 01 // MARRAKECH TO MODERN WET ROOMS
                </p>
                <h2
                  id="ch1-heading"
                  className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
                >
                  Tadelakt: Why River Stones &amp; Olive Oil Soap Actually Worked
                </h2>
                <p className="mt-3 font-mono text-[11px] text-muted">
                  ETYMOLOGY: AMAZIGH / ARABIC &ldquo;DELAKA&rdquo; — TO RUB OR
                  MASSAGE IN
                </p>
              </div>

              <div className="space-y-5 text-sm leading-relaxed text-ink lg:col-span-8">
                <p>
                  For nearly a thousand years around Marrakech, Moroccan
                  builders waterproofed subterranean rainwater cisterns and
                  steamy public <em>hammams</em> using{" "}
                  <strong>tadelakt</strong>—a plaster burned from impure local
                  limestone plateau rock. Unlike pure white finishing lime,
                  Marrakech lime naturally contained trace clay silicates and
                  aluminates, making it mildly hydraulic (capable of hardening
                  even in damp conditions) while keeping a rich, putty-like
                  plasticity.
                </p>

                <p>
                  But lime plaster by itself is a sponge. The magic happened in
                  two mechanical and chemical steps. First, artisans rubbed the
                  half-cured lime tirelessly with smooth river agate stones,
                  physically crushing open surface capillaries shut. Second,
                  while the lime was still chemically active (caustic{" "}
                  <span className="font-mono text-xs">Ca(OH)₂</span>), they
                  brushed on diluted <strong>olive-oil black soap</strong> (
                  <em>savon noir</em>) rich in potassium oleate fatty acids.
                </p>

                {/* Chemical Reaction Callout Box */}
                <div className="border border-ink bg-surface p-5">
                  <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.12em] text-olive uppercase">
                    <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>THE SAPONIFICATION REACTION (WHY OLIVE OIL WORKS)</span>
                  </div>
                  <p className="mt-2.5 overflow-x-auto font-mono text-xs font-semibold text-ink sm:text-sm">
                    Ca(OH)₂ (Free Lime) + 2 C₁₇H₃₃COOH (Oleic Acid) →
                    Ca(C₁₇H₃₃COO)₂ (Insoluble Calcium Oleate) + 2 H₂O
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted">
                    When olive-oil fatty acids meet alkaline calcium hydroxide,
                    they convert into{" "}
                    <strong className="text-ink">calcium oleate</strong>—a
                    waxy, water-insoluble metallic soap locked microscopically
                    into the top millimeter of the plaster. Water beads off the
                    hydrophobic surface while water vapor can still breathe
                    through the mineral wall.
                  </p>
                </div>

                <p className="text-muted">
                  <strong className="text-ink">
                    Why traditional tadelakt struggles in U.S. bathrooms:
                  </strong>{" "}
                  Old Moroccan bathhouses were solid masonry brick walls cleaned
                  only with mild olive soap. Modern U.S. bathrooms are wood-stud
                  framed (which expands and flexes seasonally), blasted with
                  sulfate shampoos, acidic descalers, and hard tap water that
                  gradually dissolve calcium-oleate soap. That&apos;s why pure
                  lime tadelakt cracks over stud walls and demands re-soaping
                  every 6–12 months—and why CALTEN System 01 keeps the warm
                  dolomitic lime look while upgrading the binder with flexible
                  German VAE polymers and a dead-matte 2K aliphatic polyurethane
                  shield.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 02: GFRC History & Chemistry */}
        <section
          id="gfrc-history"
          aria-labelledby="ch2-heading"
          className="border-b border-hairline bg-surface py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs font-semibold tracking-[0.14em] text-olive uppercase">
                  CHAPTER 02 // CAST ARCHITECTURAL CONCRETE
                </p>
                <h2
                  id="ch2-heading"
                  className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
                >
                  GFRC: How Zirconia Glass Fibers Replaced Heavy Steel Rebar
                </h2>
                <p className="mt-3 font-mono text-[11px] text-muted">
                  ORIGIN: UK BUILDING RESEARCH ESTABLISHMENT (BRE), LATE 1960s
                </p>
              </div>

              <div className="space-y-5 text-sm leading-relaxed text-ink lg:col-span-8">
                <p>
                  Concrete is phenomenal in compression—you can park a truck on
                  it—but brittle in tension. Historically, if you wanted a
                  concrete kitchen countertop or architectural panel, you had to
                  pour it 2 inches thick with steel rebar cages, resulting in
                  600-pound slabs that cracked during delivery.
                </p>

                <p>
                  In the late 1960s, researcher Dr. A.J. Majumdar at Britain&apos;s
                  Building Research Establishment (partnering with Pilkington
                  Glass) cracked a century-old problem: ordinary E-glass
                  fiberglass melts and embrittles inside Portland cement because
                  wet cement sits at a brutal <strong>pH 12.5–13.5</strong>. By
                  formulating glass with{" "}
                  <strong>≥16% Zirconium Dioxide (ZrO₂)</strong>, they created{" "}
                  <strong>Alkali-Resistant (AR) Glass Fibers</strong> that
                  survive indefinitely inside cured concrete—birthing{" "}
                  <strong>GFRC (Glass Fiber Reinforced Concrete)</strong>.
                </p>

                {/* 4 Pillars of Modern GFRC */}
                <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                  <div className="border border-hairline bg-plaster p-5">
                    <span className="font-mono text-[10px] font-semibold text-olive uppercase">
                      01 // PCE SUPERPLASTICIZER
                    </span>
                    <h3 className="mt-1 text-sm font-semibold text-ink">
                      Fluid Casting at 0.32 Water/Cement Ratio
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      Polycarboxylate Ether (PCE) molecules wrap cement grains
                      and repel them apart, letting you cut mix water by 30%+
                      while pouring like smooth cream—eliminating shrinkage
                      cracks and jumping compressive strength past 7,000 psi.
                    </p>
                  </div>

                  <div className="border border-hairline bg-plaster p-5">
                    <span className="font-mono text-[10px] font-semibold text-olive uppercase">
                      02 // REACTIVE POZZOLANS
                    </span>
                    <h3 className="mt-1 text-sm font-semibold text-ink">
                      Metakaolin Stops White Efflorescence
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      Normal Portland hydration leaves ~20% weak, chalky free
                      calcium hydroxide behind. Adding high-reactivity
                      metakaolin converts that weak byproduct into extra C-S-H
                      stone binder for dense, stain-tight countertops.
                    </p>
                  </div>

                  <div className="border border-hairline bg-plaster p-5">
                    <span className="font-mono text-[10px] font-semibold text-olive uppercase">
                      03 // FACE COAT VS. BACKER COAT
                    </span>
                    <h3 className="mt-1 text-sm font-semibold text-ink">
                      Zero Fiber Print-Through on Show Surfaces
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      Artisans spray or brush a thin 3 mm un-fibered pigmented{" "}
                      <em>Face Coat</em> against a glossy melamine mold, then
                      hand-pack a 12–15 mm <em>Backer Coat</em> loaded with
                      3–5% chopped AR glass fibers for half the weight of solid
                      stone.
                    </p>
                  </div>

                  <div className="border border-hairline bg-plaster p-5">
                    <span className="font-mono text-[10px] font-semibold text-olive uppercase">
                      04 // ACRYLIC POLYMER CURING
                    </span>
                    <h3 className="mt-1 text-sm font-semibold text-ink">
                      No 7-Day Wet Mist Rooms Needed
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      Adding a 5% acrylic polymer emulsion creates an internal
                      vapor-retention film so small shops and remodelers can
                      demold and air-cure cast countertops cleanly in 24–48
                      hours.
                    </p>
                  </div>
                </div>

                <p className="text-muted">
                  Early American GFRC pioneers like Buddy Rhodes and technical
                  admixture houses like Trinic proved that small shops could
                  cast sculptural sinks and countertops—but the space stayed
                  split between old-school craft shops and overly cryptic
                  industrial formulas.{" "}
                  <Link
                    href="/products#gfrc-admixture-pack"
                    className="font-medium text-ink underline underline-offset-4 hover:text-olive"
                  >
                    CALTEN System 03 (GFRC Admixture Pack)
                  </Link>{" "}
                  puts exact PCE, metakaolin, polymer, and AR glass fiber dosing
                  into straightforward, transparently labeled concentrate packs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 03: Modern Microcement & The 2026 Quartz Shift */}
        <section
          id="microcement-modern"
          aria-labelledby="ch3-heading"
          className="border-b border-hairline py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs font-semibold tracking-[0.14em] text-olive uppercase">
                  CHAPTER 03 // THE MODERN SYNTHESIS
                </p>
                <h2
                  id="ch3-heading"
                  className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
                >
                  Polymer Microcement &amp; The Shift Away From Engineered Quartz
                </h2>
              </div>

              <div className="space-y-5 text-sm leading-relaxed text-ink lg:col-span-8">
                <p>
                  While GFRC excels when you are casting a brand-new vanity,
                  island, or sink in a shop mold, most residential remodels
                  already have structurally sound tile showers or laminate
                  countertops sitting in place. Tearing them out adds days of
                  jackhammer dust and thousands in dumpsters.
                </p>

                <p>
                  Modern <strong>polymer-modified microcement</strong> solves
                  in-place renovation by combining finely graded mineral
                  aggregates with German{" "}
                  <strong>VAE Redispersible Polymer Powders (RDP)</strong>. As
                  mix water evaporates, millions of microscopic polymer spheres
                  coalesce into continuous flexible filaments woven around the
                  cement and lime crystals—allowing a <strong>2.0 mm</strong>{" "}
                  monolithic skin to bond permanently over tile, foam backers,
                  or scuffed laminate.
                </p>

                <div className="border border-ink bg-surface p-5">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.12em] text-olive uppercase">
                    INDUSTRY SHIFT // DECEMBER 2026 CALIFORNIA ENGINEERED QUARTZ
                    REGULATION
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ink sm:text-sm">
                    On December 17, 2026, California&apos;s Occupational Safety
                    and Health Standards Board voted unanimously to phase out
                    high-silica engineered quartz stone slabs (&ge;1%
                    crystalline silica) following widespread fabricator
                    silicosis cases. As architects and remodelers move away from
                    dry-cut resin quartz slabs, wet-mixed architectural mineral
                    overlays and shop-cast GFRC (which can be blended with
                    crushed marble / calcium carbonate fillers and wet-finished
                    without high-RPM dry slab cutting) offer a monolithic,
                    design-forward alternative. Always wear NIOSH N95/P100
                    protection whenever weighing dry powders or sanding.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 04: Chemistry Matrix */}
        <section
          id="chemistry-matrix"
          aria-labelledby="ch4-heading"
          className="border-b border-hairline bg-surface py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
              CHAPTER 04 // ARCHITECTURAL COMPARISON
            </p>
            <h2
              id="ch4-heading"
              className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
            >
              Tadelakt vs. Cast GFRC vs. Polymer Microcement
            </h2>

            <div className="mt-8 overflow-x-auto border border-hairline bg-plaster">
              <table className="w-full min-w-[760px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-hairline bg-surface/80 font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                    <th scope="col" className="w-[19%] px-4 py-3.5 font-medium">
                      Chemistry / Spec
                    </th>
                    <th scope="col" className="w-[27%] px-4 py-3.5 font-medium">
                      Traditional Tadelakt
                    </th>
                    <th scope="col" className="w-[27%] px-4 py-3.5 font-medium">
                      Cast GFRC (System 03)
                    </th>
                    <th
                      scope="col"
                      className="w-[27%] border-l border-hairline bg-olive/10 px-4 py-3.5 font-semibold text-ink"
                    >
                      Polymer Microcement (Sys 01/02)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {CHEMISTRY_MATRIX.map((row) => (
                    <tr key={row.attribute}>
                      <th
                        scope="row"
                        className="px-4 py-4 align-top font-semibold text-ink"
                      >
                        {row.attribute}
                      </th>
                      <td className="px-4 py-4 align-top leading-relaxed text-muted">
                        {row.tadelakt}
                      </td>
                      <td className="px-4 py-4 align-top leading-relaxed text-ink">
                        {row.gfrc}
                      </td>
                      <td className="border-l border-hairline bg-surface/40 px-4 py-4 align-top leading-relaxed font-medium text-ink">
                        {row.microcement}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Bottom CTAs */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-ink bg-plaster p-6">
              <div>
                <p className="font-mono text-[11px] tracking-[0.1em] text-olive uppercase">
                  READY TO HOLD A TROWEL OR CAST A MOLD?
                </p>
                <p className="mt-1 text-base font-semibold text-ink">
                  Explore our Field Training Diagrams or full CALTEN Product
                  Catalog.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/training"
                  className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-ink bg-ink px-4 text-xs font-medium tracking-[0.06em] text-plaster uppercase transition-colors hover:border-olive hover:bg-olive"
                >
                  <span>Field Training &amp; Diagrams</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-hairline bg-surface px-4 text-xs font-medium tracking-[0.06em] text-ink uppercase transition-colors hover:border-ink"
                >
                  <span>Full Product Catalog</span>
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
