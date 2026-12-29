import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, X } from "lucide-react";
import { INGREDIENT_GUIDES } from "@/data/ingredients";
import metrosData from "@/data/metros.json";
import { getYardsForMetro, type MetroRecord } from "@/lib/metroYards";
import { SupplyFinderTool } from "@/components/SupplyFinderTool";
import { BRAND } from "@/config/brand";

export const dynamicParams = false;

export function generateStaticParams() {
  return INGREDIENT_GUIDES.map((g) => ({ material: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ material: string }>;
}): Promise<Metadata> {
  const { material } = await params;
  const guide = INGREDIENT_GUIDES.find((g) => g.slug === material);
  if (!guide) return {};
  return {
    title: `${guide.headline} (${guide.astmSpec})`,
    description: guide.intro,
    alternates: { canonical: `/where-to-buy/${guide.slug}` },
  };
}

export default async function WhereToBuyPage({
  params,
}: {
  params: Promise<{ material: string }>;
}) {
  const { material } = await params;
  const guide = INGREDIENT_GUIDES.find((g) => g.slug === material);
  if (!guide) notFound();

  const defaultMetro = metrosData[0] as MetroRecord;
  const defaultYards = getYardsForMetro(defaultMetro);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${BRAND.siteUrl}/where-to-buy/${guide.slug}#faq`,
    mainEntity: guide.faqs.map((f) => ({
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

      <article>
        {/* Editorial Header */}
        <header className="no-print mx-auto max-w-[1400px] px-5 pt-20 pb-14 sm:px-8 sm:pt-28">
          <p className="eyebrow">Local sourcing guide · {guide.astmSpec}</p>
          <h1 className="mt-4 max-w-4xl text-5xl sm:text-6xl lg:text-7xl">
            {guide.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted">
            {guide.intro}
          </p>

          <dl className="mt-10 grid max-w-3xl grid-cols-1 gap-6 border-y border-hairline py-6 sm:grid-cols-3">
            <div>
              <dt className="eyebrow">Standard Spec</dt>
              <dd className="mt-1.5 text-sm text-ink">{guide.astmSpec}</dd>
            </div>
            <div>
              <dt className="eyebrow">Retail Bag Size</dt>
              <dd className="mt-1.5 text-sm text-ink">{guide.typicalBagSize}</dd>
            </div>
            <div>
              <dt className="eyebrow">Typical Local Cost</dt>
              <dd className="mt-1.5 text-sm text-olive tabular-specs">
                {guide.typicalPriceRange}
              </dd>
            </div>
          </dl>
        </header>

        {/* Where to Find vs. What to Avoid */}
        <section className="no-print bg-surface py-16 sm:py-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="text-3xl sm:text-4xl">Where to find it locally</h2>
                <ul className="mt-6 space-y-4">
                  {guide.whereToFind.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-ink"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-olive" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-3xl sm:text-4xl">What not to buy</h2>
                <ul className="mt-6 space-y-4">
                  {guide.whatToAvoid.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-muted"
                    >
                      <X className="mt-1 h-4 w-4 shrink-0 text-ink" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Verbatim Counter Script */}
            <div className="mt-14 border border-ink bg-plaster p-6 sm:p-8">
              <p className="eyebrow">What to ask when you call the yard</p>
              <blockquote className="serif mt-3 text-xl leading-relaxed text-ink sm:text-2xl">
                &ldquo;{guide.counterScript}&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        {/* Embedded Live ZIP Supply Finder */}
        <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
          <div className="no-print mb-10 max-w-2xl">
            <p className="eyebrow">Search by ZIP</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">
              Locate {guide.shortName} near your jobsite
            </h2>
          </div>
          <SupplyFinderTool
            initialZip={defaultMetro.centerZip}
            initialSystem={guide.defaultSystem}
            initialSqFt={135}
            initialYards={defaultYards}
            initialRegionLabel={`${defaultMetro.city}, ${defaultMetro.state}`}
          />
        </section>

        {/* Soft CALTEN Product Bridge */}
        <section className="no-print bg-surface py-16 sm:py-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
            <div className="flex flex-col items-start justify-between gap-8 border-t border-ink pt-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="eyebrow">Pair with CALTEN chemistry</p>
                <h2 className="mt-3 text-3xl sm:text-4xl">
                  {guide.caltenBridgeTitle}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">
                  {guide.caltenBridgeBody}
                </p>
              </div>
              <Link
                href={guide.caltenCtaHref}
                className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-ink px-7 text-sm font-medium text-plaster transition-colors hover:bg-olive"
              >
                <span>{guide.caltenCtaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs + Sibling Ingredient Links */}
        <section className="no-print mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
          <h2 className="text-3xl sm:text-4xl">Common sourcing questions</h2>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {guide.faqs.map((faq) => (
              <div key={faq.question} className="border-t border-hairline pt-6">
                <h3 className="serif text-xl text-ink">{faq.question}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 border-t border-hairline pt-8">
            <p className="eyebrow">Other local sourcing guides</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {INGREDIENT_GUIDES.filter((g) => g.slug !== guide.slug).map(
                (other) => (
                  <Link
                    key={other.slug}
                    href={`/where-to-buy/${other.slug}`}
                    className="rounded-full border border-hairline px-4 py-2 text-sm text-ink transition-colors hover:border-ink"
                  >
                    {other.materialName}
                  </Link>
                )
              )}
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
