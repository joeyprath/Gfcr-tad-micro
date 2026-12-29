import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title: "Terms & Conditions of Sale",
  description: `Terms and Conditions of Sale, architectural material use disclaimers, and limitation of liability for ${BRAND.fullName} (${BRAND.domain}).`,
  alternates: { canonical: "/legal/terms" },
};

export default function TermsPage() {
  return (
    <main className="bg-plaster py-14 text-ink sm:py-20">
      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
          LEGAL // EFFECTIVE {BRAND.effectiveDate.toUpperCase()}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
          Terms &amp; Conditions of Sale
        </h1>
        <p className="mt-3 font-mono text-xs text-muted">
          SELLER: {BRAND.legalEntity} ({BRAND.domain}) · {BRAND.mailingAddress}
        </p>

        <div className="mt-8 space-y-8 border-t border-hairline pt-8 text-sm leading-relaxed text-muted">
          <section>
            <h2 className="text-base font-semibold text-ink">
              1. Acceptance &amp; Scope
            </h2>
            <p className="mt-2">
              By placing an order through {BRAND.domain} or using{" "}
              {BRAND.fullName} architectural mineral concentrates, primers,
              admixtures, or sealers (&ldquo;Products&rdquo;), you agree to
              these Terms &amp; Conditions. Orders are processed via Stripe
              Checkout and constitute an offer to purchase subject to acceptance
              by {BRAND.legalEntity}.
            </p>
          </section>

          <section className="border border-ink bg-surface p-5 text-ink">
            <h2 className="font-mono text-xs font-semibold tracking-[0.1em] text-olive uppercase">
              2. CRITICAL ARCHITECTURAL &amp; WATERPROOFING DISCLAIMER
            </h2>
            <p className="mt-2 text-xs leading-relaxed sm:text-sm">
              CALTEN polymer-modified microcement and wet-room mineral finishes
              are <strong>decorative architectural wear layers (1.8–2.2 mm)</strong>{" "}
              and are <strong>NOT primary structural waterproofing</strong>.
              Buyer and Installer assume sole responsibility for installing a
              code-compliant <strong>ANSI A118.10</strong> waterproof membrane
              in showers and wet zones, confirming structural deflection stiffness
              (&ge; L/360), verifying compatibility of locally purchased sand,
              Type S lime, and Portland cement, and building a sealed 2×2 ft
              mock-up board prior to full installation.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">
              3. Safety, PPE &amp; Regulatory Compliance
            </h2>
            <p className="mt-2">
              Buyer agrees to review all applicable{" "}
              <Link href="/sds" className="text-ink underline">
                OSHA 16-Section Safety Data Sheets (SDS)
              </Link>{" "}
              prior to opening or mixing Products. Blending dry concentrates
              with locally purchased silica sand, lime, or Portland cement
              creates alkaline and respirable crystalline silica hazards; Part B
              aliphatic polyurethane hardener contains HDI polyisocyanates.
              Buyer is solely responsible for jobsite OSHA compliance and PPE.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">
              4. Limitation of Liability
            </h2>
            <p className="mt-2">
              Because {BRAND.legalEntity} cannot control jobsite substrates,
              ambient temperature/humidity, locally sourced aggregates, or
              installer workmanship, {BRAND.legalEntity}&apos;s maximum
              aggregate liability for any claim arising from any Product shall
              not exceed the actual purchase price paid by Buyer for the
              defective Product. In no event shall {BRAND.legalEntity} be liable
              for labor costs, demolition, water damage, lost profits, or
              consequential damages.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">
              5. Governing Law &amp; Contact
            </h2>
            <p className="mt-2">
              These Terms are governed by the laws of {BRAND.governingState},
              without regard to conflict-of-law rules. Questions regarding these
              Terms may be sent to{" "}
              <a
                href={`mailto:${BRAND.supportEmail}`}
                className="font-mono text-xs text-ink underline"
              >
                {BRAND.supportEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
