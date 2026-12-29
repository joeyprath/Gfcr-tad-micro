import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  XOctagon,
} from "lucide-react";
import {
  SUBSTRATE_PLAYBOOKS,
  type SubstrateVerdict,
} from "@/data/substrates";
import { SITE_URL, buildStripeCheckoutUrl } from "@/config/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return SUBSTRATE_PLAYBOOKS.map((sub) => ({
    substrate: sub.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ substrate: string }>;
}): Promise<Metadata> {
  const { substrate } = await params;
  const playbook = SUBSTRATE_PLAYBOOKS.find((s) => s.slug === substrate);
  if (!playbook) return {};

  return {
    title: `${playbook.shortTitle} — Verdict (${playbook.verdict}) & Prep SOP`,
    description: `${playbook.verdict}: ${playbook.verdictSummary}`,
    alternates: {
      canonical: `/over/${playbook.slug}`,
    },
  };
}

function VerdictBadge({ verdict }: { verdict: SubstrateVerdict }) {
  if (verdict === "APPROVED") {
    return (
      <span className="inline-flex items-center gap-2 rounded-[2px] border border-olive bg-olive/15 px-3 py-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-olive uppercase">
        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
        <span>VERDICT // APPROVED</span>
      </span>
    );
  }
  if (verdict === "CONDITIONAL") {
    return (
      <span className="inline-flex items-center gap-2 rounded-[2px] border border-ink bg-plaster px-3 py-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-ink uppercase">
        <AlertTriangle className="h-4 w-4 text-olive" aria-hidden="true" />
        <span>VERDICT // CONDITIONAL</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-2 rounded-[2px] border border-ink bg-ink px-3 py-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-plaster uppercase">
      <XOctagon className="h-4 w-4" aria-hidden="true" />
      <span>VERDICT // NOT RECOMMENDED</span>
    </span>
  );
}

export default async function SubstratePlaybookPage({
  params,
}: {
  params: Promise<{ substrate: string }>;
}) {
  const { substrate } = await params;
  const playbook = SUBSTRATE_PLAYBOOKS.find((s) => s.slug === substrate);
  if (!playbook) {
    notFound();
  }

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${SITE_URL}/over/${playbook.slug}#howto`,
    name: `${playbook.shortTitle} — Architectural Prep & Application Protocol`,
    description: playbook.verdictSummary,
    totalTime: "PT48H",
    supply: [
      { "@type": "HowToSupply", name: "CALTEN 01 / PRIME Quartz Contact Primer" },
      { "@type": "HowToSupply", name: "160 gsm Alkali-Resistant Fiberglass Mesh" },
      { "@type": "HowToSupply", name: `CALTEN ${playbook.recommendedSystemLabel}` },
      { "@type": "HowToSupply", name: "CALTEN Waterborne 2K Matte Aliphatic PU Sealer" },
    ],
    step: playbook.prepSequence.map((s, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: `${s.stepCode} — ${s.title}`,
      url: `${SITE_URL}/over/${playbook.slug}#step-${index + 1}`,
      text: s.detail,
    })),
  };

  const sampleCheckoutUrl = buildStripeCheckoutUrl("sample-box", "chalk");

  return (
    <main className="bg-plaster text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      <article>
        {/* Opening Verdict Header */}
        <header className="border-b border-hairline bg-surface py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.12em] text-muted uppercase">
                <Link href="/specs#substrate-matrix" className="hover:text-ink">
                  SUBSTRATE PLAYBOOKS
                </Link>
                <span>/</span>
                <span className="text-ink">{playbook.slug.toUpperCase()}</span>
              </div>

              <VerdictBadge verdict={playbook.verdict} />
            </div>

            <h1 className="mt-5 max-w-4xl text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
              {playbook.shortTitle}: Prep Sequence &amp; Engineering Verdict
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink sm:text-base">
              {playbook.verdictSummary}
            </p>

            {/* Technical Spec Table Strip */}
            <dl className="mt-8 grid grid-cols-1 divide-y divide-hairline border border-hairline bg-plaster sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0 tabular-specs">
              <div className="p-4">
                <dt className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                  SPECIFIED SYSTEM
                </dt>
                <dd className="mt-1 text-xs font-semibold text-ink">
                  {playbook.recommendedSystemLabel}
                </dd>
              </div>
              <div className="p-4">
                <dt className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                  BOND MECHANISM
                </dt>
                <dd className="mt-1 text-xs font-medium text-ink">
                  {playbook.bondMechanism}
                </dd>
              </div>
              <div className="p-4">
                <dt className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                  REINFORCING MESH
                </dt>
                <dd className="mt-1 text-xs font-medium text-olive">
                  {playbook.meshRequirement}
                </dd>
              </div>
              <div className="p-4">
                <dt className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                  NOMINAL THICKNESS
                </dt>
                <dd className="mt-1 font-mono text-xs font-semibold text-ink">
                  {playbook.nominalBuildMm}
                </dd>
              </div>
            </dl>

            {/* Waterproofing Rule Box */}
            <div className="mt-4 border border-ink bg-plaster p-4 text-xs leading-relaxed">
              <strong className="font-mono tracking-[0.08em] text-olive uppercase">
                WATERPROOFING MANDATE:{" "}
              </strong>
              <span className="text-ink">{playbook.waterproofingMandate}</span>
            </div>
          </div>
        </header>

        {/* Exact Step-by-Step Prep Sequence */}
        <section
          aria-labelledby="prep-sequence-heading"
          className="border-b border-hairline py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
              FIELD EXECUTION PROTOCOL
            </p>
            <h2
              id="prep-sequence-heading"
              className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
            >
              Exact Prep &amp; Application Sequence for {playbook.name}
            </h2>

            <ol className="mt-8 divide-y divide-hairline border border-hairline bg-surface">
              {playbook.prepSequence.map((step, index) => (
                <li
                  key={step.stepCode}
                  id={`step-${index + 1}`}
                  className="grid grid-cols-1 gap-4 bg-plaster p-6 sm:grid-cols-12 sm:p-7"
                >
                  <div className="sm:col-span-3">
                    <span className="font-mono text-xs font-semibold tracking-[0.12em] text-olive uppercase">
                      {step.stepCode}
                    </span>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="text-base font-semibold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Failure Risks to Avoid Table */}
        <section
          aria-labelledby="failure-risks-heading"
          className="border-b border-hairline bg-surface py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
              FORENSIC JOBSITE RISK MATRIX
            </p>
            <h2
              id="failure-risks-heading"
              className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
            >
              Failure Risks to Avoid Over {playbook.name}
            </h2>

            <div className="mt-8 overflow-x-auto border border-hairline bg-plaster">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-hairline bg-surface/80 font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                    <th scope="col" className="w-[26%] px-4 py-3.5 font-medium">
                      Jobsite Shortcut / Risk
                    </th>
                    <th scope="col" className="w-[34%] px-4 py-3.5 font-medium">
                      Failure Consequence
                    </th>
                    <th scope="col" className="w-[40%] px-4 py-3.5 font-medium">
                      Mandatory Prevention Protocol
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {playbook.failureRisks.map((item) => (
                    <tr key={item.risk}>
                      <th
                        scope="row"
                        className="px-4 py-4 align-top font-semibold text-ink"
                      >
                        {item.risk}
                      </th>
                      <td className="px-4 py-4 align-top leading-relaxed text-muted">
                        {item.consequence}
                      </td>
                      <td className="px-4 py-4 align-top leading-relaxed font-medium text-ink">
                        {item.prevention}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Direct $59 Sample Box CTA + Sibling Substrate Playbooks */}
        <section className="bg-plaster py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-8 border border-ink bg-surface p-6 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
                  VERIFY ADHESION &amp; TONE ON A MOCK-UP BOARD FIRST
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink">
                  Order the $59 Sample Box (includes $59 credit toward your kit).
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Ships with a pre-blended 2 sq ft test pouch (no local sand
                  required), 01 / PRIME &amp; 2K Matte PU Sealer vials, a
                  hand-troweled cured swatch plaque, and your full $59 credit
                  voucher.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={sampleCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-ink bg-ink px-5 text-xs font-medium tracking-[0.08em] text-plaster uppercase transition-colors hover:border-olive hover:bg-olive"
                >
                  <span>Order $59 Sample Box</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/supply-finder"
                  className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-hairline bg-plaster px-5 text-xs font-medium tracking-[0.08em] text-ink uppercase transition-colors hover:border-ink"
                >
                  <span>Local Supply Finder</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Sibling Playbooks */}
            <div className="mt-10">
              <p className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
                OTHER SUBSTRATE ENGINEERING PLAYBOOKS
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {SUBSTRATE_PLAYBOOKS.filter((s) => s.slug !== playbook.slug).map(
                  (other) => (
                    <Link
                      key={other.slug}
                      href={`/over/${other.slug}`}
                      className="flex items-center justify-between rounded-[2px] border border-hairline bg-surface px-4 py-3 text-xs transition-colors hover:border-ink"
                    >
                      <span className="font-medium text-ink">{other.name}</span>
                      <span className="font-mono text-[10px] text-olive uppercase">
                        {other.verdict}
                      </span>
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
