import React from "react";
import type { Metadata } from "next";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title: "Limited Material Warranty",
  description: `Limited 1-Year Material Replacement Warranty and express exclusions for ${BRAND.fullName} polymer concentrates, primers, and 2K sealers.`,
  alternates: { canonical: "/legal/warranty" },
};

export default function WarrantyPage() {
  return (
    <main className="bg-plaster py-14 text-ink sm:py-20">
      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
          WARRANTY // {BRAND.legalEntity.toUpperCase()}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
          Limited Material Warranty
        </h1>

        <div className="mt-8 space-y-7 border-t border-hairline pt-8 text-sm leading-relaxed text-muted">
          <section>
            <h2 className="text-base font-semibold text-ink">
              1. What Is Covered (1-Year Manufacturing Defect)
            </h2>
            <p className="mt-2">
              {BRAND.legalEntity} warrants to the original purchaser that our
              polymer concentrates, contact primers, mineral pigments, and 2K
              polyurethane sealers are free from manufacturing defects and
              conform to published Technical Data Sheet specifications for{" "}
              <strong>12 months</strong> from batch date when stored unopened
              between 45°F and 85°F.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">
              2. Exclusive Remedy
            </h2>
            <p className="mt-2">
              If a Product is proven defective in manufacture,{" "}
              {BRAND.legalEntity}&apos;s sole obligation and Buyer&apos;s
              exclusive remedy is replacement of the defective CALTEN Product or
              refund of the Product purchase price. Labor, removal, disposal,
              and incidental jobsite costs are excluded.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">
              3. Express Exclusions
            </h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                Installation in showers or wet zones without a continuous,
                code-compliant <strong>ANSI A118.10</strong> waterproof membrane
                underneath.
              </li>
              <li>
                Cracking caused by structural framing movement, subfloor
                deflection exceeding L/360, or failure to honor slab control and
                expansion joints.
              </li>
              <li>
                Delamination over un-abraded glossy tile, un-stripped stone
                sealers, silicone caulk residue, or moisture-swollen particleboard.
              </li>
              <li>
                Substitution of coarse concrete sand, clay-bearing play sand,
                pre-blended concrete mix, or expired Portland cement.
              </li>
              <li>
                Natural hand-troweled tonal variation or failure to complete and
                approve a sealed 2×2 ft sample board prior to installation.
              </li>
            </ul>
          </section>
        </div>
      </article>
    </main>
  );
}
