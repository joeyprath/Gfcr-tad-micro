"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  CALTEN_KITS,
  MINERAL_COLORS,
  buildStripeCheckoutUrl,
  type ColorId,
} from "@/config/products";

const KIT_IMAGES: Record<string, string> = {
  "sample-box": "/images/sample-box.jpg",
  "countertop-kit": "/images/kitchen-counter.jpg",
  "wet-room-kit": "/images/hero-shower.jpg",
};

const SWATCH_IMAGES: Record<ColorId, string> = {
  chalk: "/images/texture-chalk.jpg",
  "aged-olive": "/images/texture-olive.jpg",
  "raw-clay": "/images/texture-clay.jpg",
  basalt: "/images/texture-basalt.jpg",
};

export function ProductConfigurator() {
  const [colorId, setColorId] = useState<ColorId>("chalk");
  const active = MINERAL_COLORS.find((c) => c.id === colorId) ?? MINERAL_COLORS[0];

  return (
    <section id="kits" aria-labelledby="kits-heading" className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
      <div className="flex flex-col justify-between gap-8 border-b border-hairline pb-10 lg:flex-row lg:items-end">
        <div>
          <h2 id="kits-heading" className="text-4xl sm:text-5xl">Microcement kits</h2>
          <p className="mt-3 max-w-md text-[15px] text-muted">
            Choose a shade. It carries through to every kit below.
          </p>
        </div>

        <div role="radiogroup" aria-label="Shade" className="flex items-end gap-4">
          {MINERAL_COLORS.map((c) => {
            const selected = c.id === colorId;
            return (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setColorId(c.id)}
                className="group flex flex-col items-center gap-2"
              >
                <span
                  className={`relative block h-14 w-14 overflow-hidden rounded-full ring-offset-4 ring-offset-plaster transition ${
                    selected ? "ring-1 ring-ink" : "ring-0 hover:ring-1 hover:ring-hairline"
                  }`}
                  style={{ backgroundColor: c.hex }}
                >
                  <Image src={SWATCH_IMAGES[c.id]} alt="" fill sizes="56px" className="object-cover" />
                </span>
                <span className={`text-xs ${selected ? "text-ink" : "text-muted"}`}>{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-3">
        {CALTEN_KITS.map((kit) => (
          <article key={kit.id} id={kit.id} className="flex flex-col scroll-mt-24">
            <div className="relative aspect-[4/5] overflow-hidden bg-surface">
              <Image
                src={KIT_IMAGES[kit.id]}
                alt={kit.name}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
              {kit.id === "sample-box" && (
                <span className="absolute left-4 top-4 rounded-full bg-plaster/90 px-3 py-1 text-[11px] text-ink">
                  $59 credited to your kit
                </span>
              )}
            </div>

            <div className="mt-6 flex items-baseline justify-between gap-4">
              <h3 className="serif text-2xl text-ink">{kit.name}</h3>
              <p className="text-lg text-ink tabular-specs">${kit.priceUsd}</p>
            </div>
            <p className="mt-1 text-sm text-muted">
              {kit.id === "sample-box" ? "2 sq ft test + four cured swatches" : `Covers ${kit.coverageSqFt} sq ft`} · {active.name}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">{kit.idealFor}.</p>

            <details className="group mt-5 border-t border-hairline pt-4">
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm text-ink">
                What&apos;s inside
                <span className="text-muted transition-transform group-open:rotate-45">+</span>
              </summary>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                {kit.inTheBox.map((line) => (
                  <li key={line}>— {line}</li>
                ))}
              </ul>
            </details>

            <a
              href={buildStripeCheckoutUrl(kit.id, colorId)}
              className={`mt-6 inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-medium transition-colors ${
                kit.featured
                  ? "bg-ink text-plaster hover:bg-olive"
                  : "border border-ink text-ink hover:bg-ink hover:text-plaster"
              }`}
            >
              Order in {active.name}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
