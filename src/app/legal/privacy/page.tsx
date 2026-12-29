import React from "react";
import type { Metadata } from "next";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy and data handling practices for ${BRAND.fullName} (${BRAND.domain}).`,
  alternates: { canonical: "/legal/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="bg-plaster py-14 text-ink sm:py-20">
      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
          LEGAL // EFFECTIVE {BRAND.effectiveDate.toUpperCase()}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-xs text-muted">
          OPERATOR: {BRAND.legalEntity} ({BRAND.domain})
        </p>

        <div className="mt-8 space-y-7 border-t border-hairline pt-8 text-sm leading-relaxed text-muted">
          <section>
            <h2 className="text-base font-semibold text-ink">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              We collect only the information you voluntarily provide when
              applying for a Trade Account (name, business type, estimated
              monthly volume, work email), completing a Stripe Checkout order
              (shipping address, email, selected mineral shade), or searching
              our Local Supply House Finder (5-digit ZIP code).
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">
              2. Payment Processing (Stripe)
            </h2>
            <p className="mt-2">
              All credit card and bank payments are processed directly by
              Stripe, Inc. under PCI-DSS Level 1 standards. {BRAND.legalEntity}{" "}
              never stores full credit card numbers on its servers.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">
              3. Supply Finder ZIP Lookups
            </h2>
            <p className="mt-2">
              ZIP codes entered in our Supply Finder are used solely to locate
              nearby masonry, stucco, and hardware yards and are cached by
              5-digit ZIP to reduce API load; they are never tied to personal
              identities or sold to third-party lead brokers.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">
              4. Your Privacy Rights (Including California CCPA/CPRA)
            </h2>
            <p className="mt-2">
              You may request access to, correction of, or deletion of your
              contact records at any time by emailing{" "}
              <a
                href={`mailto:${BRAND.supportEmail}`}
                className="font-mono text-xs text-ink underline"
              >
                {BRAND.supportEmail}
              </a>
              . We do not sell personal information.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
