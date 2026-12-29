import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductConfigurator } from "@/components/ProductConfigurator";
import { STANDALONE_PRODUCTS, buildStripeCheckoutUrl } from "@/config/products";

export const metadata: Metadata = {
  title: "Shop — Microcement Kits, GFRC & Sealers",
  description:
    "Shop CALTEN microcement kits for showers and countertops, GFRC casting admixtures and AR glass fiber, quartz primer, matte 2K sealer, mesh, and trowels. Ships by parcel.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  const gfrc = STANDALONE_PRODUCTS.filter((p) => p.category === "GFRC CASTING SYSTEM");
  const tools = STANDALONE_PRODUCTS.filter((p) => p.category === "PRO CONSUMABLES & TOOLS");

  return (
    <main>
      <section className="mx-auto max-w-[1400px] px-5 pt-20 sm:px-8 sm:pt-28">
        <p className="eyebrow">Shop</p>
        <h1 className="mt-4 max-w-3xl text-5xl sm:text-7xl">Everything ships in a box you can carry.</h1>
        <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-muted">
          Concentrates, primer, mesh, and sealer by parcel. Sand, lime, and
          cement from your local yard.{" "}
          <Link href="/how-it-works" className="link-underline text-ink">How it works</Link>
        </p>
      </section>

      <ProductConfigurator />

      {/* GFRC */}
      <section id="gfrc-system" className="scroll-mt-20 bg-surface py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-deep">
              <Image src="/images/gfrc-sink.jpg" alt="Cast GFRC vanity sink" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-8">
            <p className="eyebrow">Cast concrete</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">GFRC, without the guesswork.</h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
              Water reducer, pozzolan, polymer, and alkali-resistant glass fiber,
              dosed and labeled plainly. For integral sinks, vanities, and
              shop-cast counters.{" "}
              <Link href="/gfrc-calculator" className="link-underline text-ink">Size a batch</Link>
            </p>
            <div className="mt-12 divide-y divide-hairline border-y border-hairline">
              {gfrc.map((p) => (
                <div key={p.id} id={p.id} className="flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
                  <div className="max-w-sm">
                    <h3 className="serif text-xl text-ink">{p.name}</h3>
                    <p className="mt-1 text-sm text-muted">{p.unitSize} · {p.coverageOrYield}</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-lg tabular-specs">${p.priceUsd}</span>
                    <a href={buildStripeCheckoutUrl(p.id)} className="inline-flex h-10 items-center rounded-full border border-ink px-5 text-sm text-ink transition-colors hover:bg-ink hover:text-plaster">
                      Order
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tools & sealers */}
      <section id="consumables" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28">
        <h2 className="text-4xl sm:text-5xl">Primers, sealers & tools</h2>
        <p className="mt-3 max-w-md text-[15px] text-muted">Sold separately for touch-ups, larger rooms, and crews.</p>
        <div className="mt-12 grid grid-cols-1 gap-x-12 sm:grid-cols-2">
          {tools.map((p) => (
            <div key={p.id} id={p.id} className="flex items-start justify-between gap-6 border-t border-hairline py-7">
              <div className="max-w-sm">
                <h3 className="serif text-xl text-ink">{p.name}</h3>
                <p className="mt-1 text-sm text-muted">{p.unitSize}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.summary}</p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-3">
                <span className="text-lg tabular-specs">${p.priceUsd}</span>
                <a href={buildStripeCheckoutUrl(p.id)} className="link-underline text-sm text-ink">Order</a>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-12 text-sm text-muted">
          Contractors and designers get 25% off everything.{" "}
          <Link href="/trade" className="link-underline text-ink">Apply for trade pricing</Link>
        </p>
      </section>
    </main>
  );
}
