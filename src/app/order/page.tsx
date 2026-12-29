"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Package } from "lucide-react";
import {
  CALTEN_KITS,
  MINERAL_COLORS,
  STANDALONE_PRODUCTS,
} from "@/config/products";

const ALL_ITEMS = [
  ...CALTEN_KITS.map((k) => ({
    id: k.id,
    name: k.name,
    priceUsd: k.priceUsd,
    subtitle: `Covers up to ${k.coverageSqFt} sq ft`,
  })),
  ...STANDALONE_PRODUCTS.map((p) => ({
    id: p.id,
    name: p.name,
    priceUsd: p.priceUsd,
    subtitle: p.unitSize,
  })),
];

function OrderReserveInner() {
  const searchParams = useSearchParams();
  const initialSku = searchParams.get("sku") || "sample-box";
  const initialColor = searchParams.get("color") || "chalk";

  const [sku, setSku] = useState(initialSku);
  const [color, setColor] = useState(initialColor);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [zip, setZip] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);

  const selectedProduct =
    ALL_ITEMS.find((i) => i.id === sku) ?? ALL_ITEMS[0];
  const selectedColor =
    MINERAL_COLORS.find((c) => c.id === color) ?? MINERAL_COLORS[0];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitting(true);

    try {
      const res = await fetch("/api/trade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          businessType: `Batch 01 Reservation — ${selectedProduct.name} (${selectedColor.name})`,
          monthlySqFt: zip ? `ZIP ${zip}` : "Direct Retail",
        }),
      });
      const data = (await res.json()) as { referenceCode?: string };
      setRefCode(
        (data.referenceCode || "ORD-26-101").replace("TRD-", "ORD-")
      );
    } catch {
      setRefCode("ORD-26-B01");
    } finally {
      setSubmitting(false);
    }
  }

  if (refCode) {
    return (
      <div className="border border-ink bg-plaster p-6 sm:p-10">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.12em] text-olive uppercase">
          <CheckCircle2 className="h-5 w-5" />
          <span>BATCH 01 ALLOCATION RESERVED // {refCode}</span>
        </div>
        <h2 className="mt-3 text-2xl font-semibold text-ink">
          You&apos;re on the Batch 01 dispatch list, {name}.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          We reserved{" "}
          <strong className="text-ink">
            {selectedProduct.name} — ${selectedProduct.priceUsd}
          </strong>{" "}
          ({selectedColor.code} {selectedColor.name}) for{" "}
          <strong className="text-ink">{email}</strong>. You will receive your
          direct Stripe checkout invoice the moment Batch 01 opens for shipment
          (no payment collected today).
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/supply-finder"
            className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-ink bg-ink px-4 text-xs font-medium tracking-[0.06em] text-plaster uppercase hover:border-olive hover:bg-olive"
          >
            <span>Find Your Local ~$25 Sand &amp; Lime Yard</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/training"
            className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-hairline bg-surface px-4 text-xs font-medium tracking-[0.06em] text-ink uppercase hover:border-ink"
          >
            <span>Review Field Diagrams</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-hairline bg-plaster p-6 sm:p-8"
    >
      <div className="flex items-center justify-between border-b border-hairline pb-4">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold text-ink uppercase">
          <Package className="h-4 w-4 text-olive" />
          <span>BATCH 01 RESERVATION (NO CARD REQUIRED TODAY)</span>
        </div>
        <span className="font-mono text-xs font-semibold text-olive">
          ${selectedProduct.priceUsd}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="order-sku"
            className="block font-mono text-[11px] text-muted uppercase"
          >
            Selected Product
          </label>
          <select
            id="order-sku"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-[2px] border border-hairline bg-surface px-3 text-xs font-medium text-ink"
          >
            {ALL_ITEMS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} — ${item.priceUsd} ({item.subtitle})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="order-color"
            className="block font-mono text-[11px] text-muted uppercase"
          >
            Mineral Shade
          </label>
          <select
            id="order-color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-[2px] border border-hairline bg-surface px-3 text-xs font-medium text-ink"
          >
            {MINERAL_COLORS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.code} — {c.name} ({c.undertone})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="order-name"
            className="block font-mono text-[11px] text-muted uppercase"
          >
            Full Name *
          </label>
          <input
            id="order-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="mt-1.5 h-11 w-full rounded-[2px] border border-hairline bg-surface px-3 text-sm text-ink"
          />
        </div>

        <div>
          <label
            htmlFor="order-zip"
            className="block font-mono text-[11px] text-muted uppercase"
          >
            Project ZIP Code
          </label>
          <input
            id="order-zip"
            type="text"
            inputMode="numeric"
            maxLength={5}
            value={zip}
            onChange={(e) => setZip(e.target.value.replace(/[^\d]/g, ""))}
            placeholder="78701"
            className="mt-1.5 h-11 w-full rounded-[2px] border border-hairline bg-surface px-3 font-mono text-sm text-ink"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="order-email"
          className="block font-mono text-[11px] text-muted uppercase"
        >
          Email for Batch 01 Checkout Link *
        </label>
        <input
          id="order-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@domain.com"
          className="mt-1.5 h-11 w-full rounded-[2px] border border-hairline bg-surface px-3 text-sm text-ink"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-[2px] border border-ink bg-ink px-5 text-xs font-medium tracking-[0.08em] text-plaster uppercase hover:border-olive hover:bg-olive disabled:opacity-60"
      >
        <span>
          {submitting
            ? "Reserving Batch 01 Allocation..."
            : `Reserve ${selectedProduct.name} (${selectedColor.name})`}
        </span>
        <ArrowRight className="h-3.5 w-3.5" />
      </button>

      <p className="mt-3 font-mono text-[10px] text-muted">
        BATCH 01 EARLY ACCESS · ZERO DEPOSIT REQUIRED TODAY · $59 SAMPLE BOX
        INCLUDES FULL $59 KIT CREDIT
      </p>
    </form>
  );
}

export default function OrderPage() {
  return (
    <main className="bg-surface py-14 text-ink sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
          CALTEN PRODUCTS // BATCH 01 ALLOCATION
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
          Reserve Your Batch 01 Kit or Sample Box
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Batch 01 U.S. polymer concentrate pouches and 2K matte polyurethane
          sealers are currently being bottled. Lock in your shade and kit size
          below—we will send your direct checkout link first when Batch 01
          ships.
        </p>

        <div className="mt-8">
          <Suspense
            fallback={
              <div className="border border-hairline bg-plaster p-8 font-mono text-xs text-muted">
                Loading Batch 01 configurator...
              </div>
            }
          >
            <OrderReserveInner />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
