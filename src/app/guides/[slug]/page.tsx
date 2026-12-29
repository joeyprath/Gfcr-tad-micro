import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { TROUBLESHOOTING_GUIDES } from "@/data/guides";
import { BRAND } from "@/config/brand";

export const dynamicParams = false;

export function generateStaticParams() {
  return TROUBLESHOOTING_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = TROUBLESHOOTING_GUIDES.find((g) => g.slug === slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.summary,
    alternates: { canonical: `/guides/${guide.slug}` },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = TROUBLESHOOTING_GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${BRAND.siteUrl}/guides/${guide.slug}#faq`,
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${BRAND.siteUrl}/guides/${guide.slug}#article`,
    headline: guide.title,
    description: guide.summary,
    datePublished: "2026-12-28",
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

      <article className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="eyebrow">{guide.kicker}</p>
        <h1 className="mt-4 text-4xl sm:text-6xl">{guide.title}</h1>
        <p className="mt-6 text-[16px] leading-relaxed text-muted">
          {guide.summary}
        </p>

        {/* Direct AEO Citation Summary */}
        <div className="mt-10 border-l-2 border-olive bg-surface p-6">
          <p className="eyebrow">Short answer</p>
          <p className="mt-2 text-[15px] leading-relaxed text-ink">
            {guide.tldr}
          </p>
        </div>

        {/* Body Sections */}
        <div className="mt-14 space-y-12">
          {guide.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="text-2xl sm:text-3xl">{sec.heading}</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                {sec.body}
              </p>
              {sec.bullets && (
                <ul className="mt-4 space-y-2 border-t border-hairline pt-4 text-sm leading-relaxed text-ink">
                  {sec.bullets.map((b) => (
                    <li key={b}>— {b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* FAQs */}
        <section className="mt-16 border-t border-hairline pt-12">
          <h2 className="text-3xl">Questions</h2>
          <div className="mt-6 space-y-8">
            {guide.faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="serif text-xl text-ink">{faq.question}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA & Sibling Guides */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-y border-ink py-8 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow">Next step</p>
            <p className="serif mt-1 text-2xl text-ink">{guide.ctaLabel}</p>
          </div>
          <Link
            href={guide.ctaHref}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-plaster hover:bg-olive"
          >
            <span>Continue</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12">
          <p className="eyebrow">More field guides</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {TROUBLESHOOTING_GUIDES.filter((g) => g.slug !== guide.slug).map(
              (other) => (
                <li key={other.slug}>
                  <Link
                    href={`/guides/${other.slug}`}
                    className="link-underline text-ink"
                  >
                    {other.title}
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>
      </article>
    </main>
  );
}
