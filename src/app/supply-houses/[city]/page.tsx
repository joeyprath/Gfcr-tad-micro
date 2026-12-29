import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import metrosData from "@/data/metros.json";
import { SITE_URL } from "@/config/products";
import { SupplyFinderTool } from "@/components/SupplyFinderTool";
import { getYardsForMetro, type MetroRecord } from "@/lib/metroYards";

export const dynamicParams = false;

export function generateStaticParams() {
  return metrosData.map((metro) => ({
    city: metro.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const metro = metrosData.find((m) => m.slug === city);
  if (!metro) return {};

  return {
    title: `Where to Buy Fine Silica Sand, Type S Lime & White Portland in ${metro.city}, ${metro.state}`,
    description: `Local masonry, stucco, and plaster supply yards near ${metro.city}, ${metro.state} (${metro.centerZip}) for CALTEN microcement & wet-room plaster overlays. Local dry base estimate: ${metro.localBagEstimateRange}.`,
    alternates: {
      canonical: `/supply-houses/${metro.slug}`,
    },
  };
}

export default async function CitySupplyPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const metro = metrosData.find((m) => m.slug === city) as
    | MetroRecord
    | undefined;
  if (!metro) {
    notFound();
  }
  const resolvedYards = getYardsForMetro(metro);

  const cityFaqs = [
    {
      question: `Where can I buy white Portland cement, Type S lime, and 40–50 grit silica sand in ${metro.city}, ${metro.state}?`,
      answer: `In ${metro.city}, commercial masonry and stucco yards along ${metro.proCorridor} carry pure ASTM C150 White Type I/II Portland cement, ASTM C207 Type S hydrated lime, and graded 40–50 grit kiln-dried silica sand. Always call ahead between 10:00 AM and 2:00 PM to confirm single-bag credit-card retail checkout before driving.`,
    },
    {
      question: `How much do local dry aggregates cost in ${metro.city} for a 150 sq ft CALTEN Wet Room Kit?`,
      answer: `Purchasing full 50-lb bags of fine mason/silica sand, Type S hydrated lime, and white Portland cement in ${metro.city}, ${metro.state} typically runs ${metro.localBagEstimateRange} at local masonry counters. Combined with the $545 CALTEN Wet Room Concentrate Kit, your complete 150 sq ft wet-room material cost averages under $4.00 per sq ft—saving $1,600+ vs. imported European ready-mix buckets.`,
    },
    {
      question: `Can I use Home Depot or Lowe's in ${metro.city} if pro masonry yards are closed on Sunday?`,
      answer: `Yes, as a weekend fallback. Most ${metro.city} big-box stores stock 50-lb Type S hydrated lime and kiln-dried pool-filter / fine silica sand, though pure White Portland cement availability varies by store—call the Pro Desk directly with your SKU request before driving, and never substitute pre-blended yellow-bag concrete mix.`,
    },
    {
      question: `Does CALTEN ship polymer concentrate kits directly to ${metro.city}, ${metro.state}?`,
      answer: `Yes. Because CALTEN ships only the high-margin German VAE polymer concentrates, quartz contact primer, 160 gsm fiberglass mesh, mineral oxides, and commercial 2K matte aliphatic polyurethane sealer (~14.8 lbs parcel, zero LTL pallet freight), orders ship UPS Ground to ${metro.city} (${metro.centerZip} and surrounding ZIPs) within 24 hours.`,
    },
  ];

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/supply-houses/${metro.slug}#yard-list`,
    name: `Masonry, Stucco & Silica Sand Supply Houses in ${metro.city}, ${metro.state}`,
    numberOfItems: resolvedYards.length,
    itemListElement: resolvedYards.map((yard, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "HardwareStore",
        name: yard.name,
        address: yard.address,
        telephone: yard.phone,
        url: yard.mapsUrl,
        description: `${yard.category}: ${yard.stockNote}`,
      },
    })),
  };

  const cityFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/supply-houses/${metro.slug}#faq`,
    mainEntity: cityFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <main className="bg-plaster text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cityFaqSchema) }}
      />

      <article>
        {/* City Architectural Header */}
        <header className="no-print border-b border-hairline bg-surface py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-[0.12em] text-olive uppercase">
              <Link href="/supply-finder" className="hover:underline">
                SUPPLY FINDER
              </Link>
              <span>/</span>
              <span>
                {metro.city.toUpperCase()}, {metro.state} ({metro.centerZip})
              </span>
            </div>

            <h1 className="mt-3 max-w-4xl text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
              Masonry, Silica Sand &amp; White Portland Supply Yards in{" "}
              {metro.city}, {metro.state}
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
              {metro.regionalNote}
            </p>

            {/* Local Cost & Corridor Spec Strip */}
            <dl className="mt-8 grid grid-cols-1 divide-y divide-hairline border border-hairline bg-plaster sm:grid-cols-3 sm:divide-x sm:divide-y-0 tabular-specs">
              <div className="p-4">
                <dt className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                  CENTER METRO ZIP
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-ink">
                  {metro.centerZip} ({metro.city}, {metro.stateFull})
                </dd>
              </div>
              <div className="p-4">
                <dt className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                  LOCAL FULL-BAG ESTIMATE
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-olive">
                  {metro.localBagEstimateRange} (150 sq ft base)
                </dd>
              </div>
              <div className="p-4">
                <dt className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                  PRO MASONRY CORRIDOR
                </dt>
                <dd className="mt-1 text-xs font-medium text-ink">
                  {metro.proCorridor}
                </dd>
              </div>
            </dl>
          </div>
        </header>

        {/* Pre-Filled Supply Finder & Dynamic Counter Pick List */}
        <section
          aria-label={`Supply Finder pre-filled for ${metro.city}, ${metro.state}`}
          className="border-b border-hairline py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SupplyFinderTool
              initialZip={metro.centerZip}
              initialSystem="wet-room"
              initialSqFt={135}
              initialYards={resolvedYards}
              initialRegionLabel={`${metro.city}, ${metro.state}`}
            />
          </div>
        </section>

        {/* City-Specific Sourcing FAQs */}
        <section
          id="faq"
          aria-labelledby="city-faq-heading"
          className="no-print border-b border-hairline bg-surface py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
              LOCAL SOURCING BRIEF // {metro.city.toUpperCase()}, {metro.state}
            </p>
            <h2
              id="city-faq-heading"
              className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
            >
              {metro.city} Aggregate &amp; Delivery Questions
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {cityFaqs.map((faq, idx) => (
                <section
                  key={faq.question}
                  className="border border-hairline bg-plaster p-6"
                >
                  <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-olive uppercase">
                    {metro.state} // 0{idx + 1}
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
          </div>
        </section>

        {/* Cross-Metro Footer Nav + $59 Sample Box CTA */}
        <section className="no-print bg-plaster py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-6 border border-ink bg-surface p-6 sm:p-8 lg:flex-row lg:items-center">
              <div>
                <p className="font-mono text-xs tracking-[0.12em] text-olive uppercase">
                  SHIPPED UPS GROUND TO {metro.city.toUpperCase()} IN 24H
                </p>
                <h2 className="mt-1.5 text-xl font-semibold text-ink sm:text-2xl">
                  Test trowel feel first with the $59 Sample Box (no local sand
                  required).
                </h2>
                <p className="mt-1.5 text-xs text-muted sm:text-sm">
                  Includes pre-blended 2 sq ft dry test pouch, cured 4×4 in
                  mineral plaque, primer/sealer vials, and a $59 kit credit.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-ink bg-ink px-5 text-xs font-medium tracking-[0.08em] text-plaster uppercase transition-colors hover:border-olive hover:bg-olive"
                >
                  <span>Order $59 Sample Box</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/calculator"
                  className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-hairline bg-plaster px-5 text-xs font-medium tracking-[0.08em] text-ink uppercase transition-colors hover:border-ink"
                >
                  <span>Cost Calculator</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="mt-10">
              <p className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
                OTHER U.S. METRO SUPPLY DIRECTORIES
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {metrosData
                  .filter((m) => m.slug !== metro.slug)
                  .slice(0, 18)
                  .map((other) => (
                    <Link
                      key={other.slug}
                      href={`/supply-houses/${other.slug}`}
                      className="rounded-[2px] border border-hairline bg-surface px-3 py-1.5 text-xs text-ink transition-colors hover:border-ink"
                    >
                      {other.city}, {other.state}
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
