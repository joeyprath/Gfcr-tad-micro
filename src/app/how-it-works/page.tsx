import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BOX_CONTENTS_LIST, LOCAL_SUPPLY_LIST } from "@/config/products";

export const metadata: Metadata = {
  title: "How It Works — The Four-Coat Method",
  description:
    "Prime, base, finish, seal. How CALTEN goes over existing tile, backer board, or laminate in four thin coats, what ships in the box, what you buy locally, and what every wet room needs underneath.",
  alternates: { canonical: "/how-it-works" },
};

const METHOD = [
  {
    n: "I",
    title: "Prime",
    time: "1 hour",
    body: "Scuff and degrease the old surface, then roll one coat of quartz contact primer. It dries to a fine sandpaper grit the plaster can grab.",
  },
  {
    n: "II",
    title: "Base",
    time: "Two coats, 3–4 hours apart",
    body: "Trowel a thin base and press fiberglass mesh into it. The mesh bridges old grout lines so they never ghost through. Sand lightly, then a second tight coat.",
  },
  {
    n: "III",
    title: "Finish",
    time: "Two coats, 2–3 hours apart",
    body: "The pigmented coat. Work it in loose arcs, then compress with a clean steel trowel for a soft stone sheen, or leave it open for a raw plaster matte.",
  },
  {
    n: "IV",
    title: "Seal",
    time: "Two coats, 72-hour cure",
    body: "A two-part waterborne urethane, dead matte and non-yellowing. Coffee, wine, oil, and shampoo wipe off. Shower after three days.",
  },
];

export default function HowItWorksPage() {
  return (
    <main>
      <section className="mx-auto max-w-[1400px] px-5 pt-20 pb-16 sm:px-8 sm:pt-28">
        <p className="eyebrow">How it works</p>
        <h1 className="mt-4 max-w-4xl text-5xl sm:text-7xl">
          Four coats. <em>Two millimeters.</em>
        </h1>
        <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-muted">
          CALTEN goes straight over sound tile, backer board, or laminate. No
          demolition, no dumpster, and nothing to learn that isn&apos;t written
          down below.
        </p>
      </section>

      <section className="relative mx-auto aspect-[21/9] max-w-[1400px] overflow-hidden bg-surface sm:mx-8 xl:mx-auto">
        <Image
          src="/images/process-trowel.jpg"
          alt="Troweling a finish coat of white mineral plaster"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </section>

      {/* Method */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <ol className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-2">
          {METHOD.map((m) => (
            <li key={m.n} className="border-t border-ink pt-6">
              <div className="flex items-baseline justify-between">
                <span className="serif text-lg italic text-muted">{m.n}</span>
                <span className="text-xs text-muted">{m.time}</span>
              </div>
              <h2 className="mt-4 text-4xl">{m.title}</h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">{m.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <Link href="/specs" className="link-underline text-ink">Mixing ratios & cure times</Link>
          <Link href="/training" className="link-underline text-ink">Field diagrams</Link>
          <Link href="/over/ceramic-tile" className="link-underline text-ink">Prep by surface</Link>
        </div>
      </section>

      {/* In the box vs local */}
      <section className="bg-surface py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow">What ships, what doesn&apos;t</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">We send the chemistry. You buy the sand.</h2>
            <p className="mt-6 text-[15px] leading-relaxed text-muted">
              A 150 sq ft shower uses about 110 lbs of sand, lime, and cement.
              Shipping that across the country is most of what you pay for with
              imported microcement. It&apos;s $25 at any masonry yard.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <h3 className="serif text-2xl text-ink">In the box</h3>
              <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
                {BOX_CONTENTS_LIST.map((i) => (
                  <li key={i.code} className="py-5">
                    <p className="text-[15px] text-ink">{i.item}</p>
                    <p className="mt-1 text-sm text-muted">{i.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="flex items-baseline justify-between">
                <h3 className="serif text-2xl text-ink">From your local yard</h3>
                <span className="text-sm text-muted">about $25</span>
              </div>
              <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
                {LOCAL_SUPPLY_LIST.map((i) => (
                  <li key={i.code} className="flex justify-between gap-6 py-5">
                    <div>
                      <p className="text-[15px] text-ink">{i.item}</p>
                      <p className="mt-1 text-sm text-muted">{i.detail}</p>
                    </div>
                    <span className="shrink-0 text-sm text-muted tabular-specs">{i.estCost}</span>
                  </li>
                ))}
              </ul>
              <Link href="/supply-finder" className="mt-6 inline-flex items-center gap-2 text-sm text-ink">
                <span className="link-underline">Find a yard near you</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Honest note */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3 lg:pt-2">Read before you trowel</p>
          <div className="lg:col-span-8">
            <p className="serif text-2xl leading-snug text-ink sm:text-3xl">
              Mineral finishes are a beautiful wear layer, not the waterproofing.
              Every shower needs a proper membrane underneath — Kerdi, Hydro Ban,
              or RedGard — and every project should start with a sealed sample
              board.
            </p>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted">
              Wood-framed floors need to be stiff (L/360 or better), and any
              structural movement joints must carry through to the surface. If
              you&apos;re unsure about your substrate, our surface guides walk
              through tile, travertine, laminate, foam board, drywall, and slab.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
