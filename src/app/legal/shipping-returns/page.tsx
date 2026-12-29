import React from "react";
import type { Metadata } from "next";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title: "Shipping, Freeze Protection & Returns Policy",
  description: `UPS Ground parcel shipping, cold-weather freeze protection, $59 Sample Box credit redemption, and return policy for ${BRAND.fullName}.`,
  alternates: { canonical: "/legal/shipping-returns" },
};

export default function ShippingReturnsPage() {
  return (
    <main className="bg-plaster py-14 text-ink sm:py-20">
      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
          FULFILLMENT &amp; RETURNS // {BRAND.domain.toUpperCase()}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
          Shipping, Shelf Life &amp; Returns Policy
        </h1>

        <div className="mt-8 space-y-7 border-t border-hairline pt-8 text-sm leading-relaxed text-muted">
          <section>
            <h2 className="text-base font-semibold text-ink">
              1. Parcel Shipping (Zero LTL Freight)
            </h2>
            <p className="mt-2">
              In-stock Sample Boxes, 50 sq ft Countertop Kits, 150 sq ft Wet
              Room Kits, GFRC packs, and consumables ship via UPS Ground / USPS
              Priority within 1–2 business days across the contiguous 48 U.S.
              states. Because you source heavy sand, lime, and Portland cement
              locally, orders arrive as standard 2–18 lb parcels.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">
              2. Winter Freeze Protection (Liquid Primer &amp; 2K Sealer)
            </h2>
            <p className="mt-2">
              Waterborne Quartz Contact Primer (`01 / PRIME`) and 2K Aliphatic
              PU Sealer Part A cannot freeze (&lt;32°F). During severe sub-zero
              cold snaps, we may briefly hold liquid shipments over weekends or
              add insulated thermal liners to prevent transit coagulation. Bring
              delivered boxes indoors promptly in winter.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">
              3. $59 Sample Box Credit Redemption
            </h2>
            <p className="mt-2">
              Every $59 Sample Box includes a single-use $59 credit code (
              <span className="font-mono text-xs text-ink">SAMPLE59</span>)
              valid for 180 days toward any 50 sq ft Countertop Kit or 150 sq ft
              Wet Room Kit. Sample Boxes themselves are non-refundable once
              shipped.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">
              4. 30-Day Unopened Returns
            </h2>
            <p className="mt-2">
              Unopened, factory-sealed kits and tools stored between 45°F and
              85°F may be returned within 30 days of delivery for a refund minus
              return shipping and a 10% inspection/restocking fee. Opened
              heat-sealed polymer pouches, unsealed 2K Part B hardeners
              (moisture-reactive), or frozen liquids cannot be restocked or
              refunded. Contact{" "}
              <a
                href={`mailto:${BRAND.supportEmail}`}
                className="font-mono text-xs text-ink underline"
              >
                {BRAND.supportEmail}
              </a>{" "}
              for an RMA before shipping items back.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
