import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MINERAL_COLORS } from "@/config/products";

const PALETTE_IMAGES: Record<string, string> = {
  chalk: "/images/texture-chalk.jpg",
  "aged-olive": "/images/texture-olive.jpg",
  "raw-clay": "/images/texture-clay.jpg",
  basalt: "/images/texture-basalt.jpg",
};

const SYSTEMS = [
  {
    id: "wet-room-kit",
    name: "Wet Room",
    detail: "Showers, tub surrounds & bath floors",
    price: "$545",
    unit: "150 sq ft",
    image: "/images/hero-shower.jpg",
    alt: "Seamless sage-olive mineral walk-in shower with brass fixture",
  },
  {
    id: "countertop-kit",
    name: "Countertop",
    detail: "Over laminate, tile, or new board",
    price: "$245",
    unit: "50 sq ft",
    image: "/images/kitchen-counter.jpg",
    alt: "Warm white mineral kitchen countertop with lemons and olive branch",
  },
  {
    id: "gfrc-admixture-pack",
    name: "Cast GFRC",
    detail: "Sinks, vanities & shop-cast tops",
    price: "$165",
    unit: "per batch pack",
    image: "/images/gfrc-sink.jpg",
    alt: "Raw clay cast concrete integral vanity sink",
  },
];

const STEPS = [
  { n: "I", title: "Prime", body: "Roll a quartz bond coat over existing tile, board, or laminate." },
  { n: "II", title: "Base", body: "Two thin coats with fiberglass mesh to lock out grout lines." },
  { n: "III", title: "Finish", body: "Trowel tight for a stone sheen, or soft for a quiet matte." },
  { n: "IV", title: "Seal", body: "Two coats of non-yellowing matte urethane. Wipe-clean for years." },
];

export default function HomePage() {
  return (
    <main>
      {/* ───────── Hero ───────── */}
      <section className="relative h-[88vh] min-h-[560px] w-full overflow-hidden bg-surface">
        <Image
          src="/images/hero-shower.jpg"
          alt="Seamless olive mineral plaster wet room in soft daylight"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-[1400px] px-5 pb-14 sm:px-8 sm:pb-20">
            <p className="eyebrow !text-plaster/80">Mineral surfaces · Made in USA</p>
            <h1 className="mt-5 max-w-3xl text-[44px] text-plaster sm:text-7xl lg:text-[88px]">
              Seamless stone,
              <br />
              <em>without the seminar.</em>
            </h1>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/order?sku=sample-box"
                className="inline-flex h-12 items-center justify-center rounded-full bg-plaster px-7 text-sm font-medium text-ink transition-colors hover:bg-white"
              >
                Order the Sample Box — $59
              </Link>
              <Link
                href="/products"
                className="inline-flex h-12 items-center gap-2 px-2 text-sm text-plaster/90 hover:text-plaster"
              >
                <span className="link-underline">Explore the systems</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Statement ───────── */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-36">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3 lg:pt-3">The idea</p>
          <div className="lg:col-span-9">
            <p className="serif text-3xl leading-[1.25] text-ink sm:text-[44px] sm:leading-[1.2]">
              Microcement, lime plaster, and cast concrete for showers,
              counters, and sinks. We ship the chemistry in a box you can carry.
              <span className="text-muted"> You pick up twenty-five dollars of sand and lime down the road.</span>
            </p>
            <div className="mt-12 grid max-w-3xl grid-cols-1 gap-8 text-[15px] leading-relaxed text-muted sm:grid-cols-3">
              <p>
                <span className="block text-ink">No certification.</span>
                Every instruction is published openly, in English and Spanish.
              </p>
              <p>
                <span className="block text-ink">No demolition.</span>
                Goes straight over sound tile, backer board, or laminate at 2 mm.
              </p>
              <p>
                <span className="block text-ink">No freight.</span>
                Concentrates ship by parcel. Heavy aggregate stays local.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Systems ───────── */}
      <section className="mx-auto max-w-[1400px] px-5 pb-24 sm:px-8 sm:pb-36">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="text-4xl sm:text-5xl">Three systems</h2>
          <Link href="/products" className="hidden text-sm text-ink sm:inline">
            <span className="link-underline">Shop all</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SYSTEMS.map((s) => (
            <Link key={s.id} href={`/products#${s.id}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="serif text-2xl text-ink">{s.name}</h3>
                  <p className="mt-1 text-sm text-muted">{s.detail}</p>
                </div>
                <div className="text-right">
                  <p className="text-[15px] text-ink">{s.price}</p>
                  <p className="text-xs text-muted">{s.unit}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── Palette ───────── */}
      <section id="palette" className="bg-surface py-24 sm:py-36">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow">The palette</p>
              <h2 className="mt-4 text-4xl sm:text-5xl">Four earth tones. Nothing to second-guess.</h2>
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">
                Each shade is pigmented with natural iron and chromium oxides and
                weighed per batch, so a wall poured in March matches the one
                poured in May.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-8">
              {MINERAL_COLORS.map((c) => (
                <Link
                  key={c.id}
                  href={`/order?sku=sample-box&color=${c.id}`}
                  className="group block"
                >
                  <div
                    className="relative aspect-square overflow-hidden"
                    style={{ backgroundColor: c.hex }}
                  >
                    <Image
                      src={PALETTE_IMAGES[c.id]}
                      alt={`${c.name} mineral plaster texture`}
                      fill
                      sizes="(min-width: 1024px) 30vw, 50vw"
                      className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between">
                    <span className="serif text-xl text-ink">{c.name}</span>
                    <span className="text-xs text-muted">{c.undertone}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Sample box ───────── */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-36">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden bg-surface">
            <Image
              src="/images/sample-box.jpg"
              alt="Open sample box with four cured mineral swatches, pouch, and trowel"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="max-w-md">
            <p className="eyebrow">Start here</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">Hold it before you commit.</h2>
            <p className="mt-6 text-[15px] leading-relaxed text-muted">
              Four cured swatches, a two-square-foot test pouch, primer, and
              sealer. Trowel a board, pour coffee on it overnight, see it in
              your own light. The full $59 comes back as credit on your first kit.
            </p>
            <Link
              href="/order?sku=sample-box"
              className="mt-10 inline-flex h-12 items-center rounded-full bg-ink px-7 text-sm font-medium text-plaster transition-colors hover:bg-olive"
            >
              Order the Sample Box — $59
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── Process ───────── */}
      <section className="border-t border-hairline">
        <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-36">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">The process</p>
              <h2 className="mt-4 text-4xl sm:text-5xl">Four coats. Two millimeters. A weekend.</h2>
              <div className="relative mt-10 aspect-[3/2] overflow-hidden bg-surface">
                <Image
                  src="/images/process-trowel.jpg"
                  alt="Hand troweling white mineral plaster across a wall"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <ol className="divide-y divide-hairline border-y border-hairline">
                {STEPS.map((s) => (
                  <li key={s.n} className="grid grid-cols-[56px_1fr] gap-4 py-8">
                    <span className="serif text-2xl italic text-muted">{s.n}</span>
                    <div>
                      <h3 className="serif text-2xl text-ink">{s.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link href="/how-it-works" className="mt-8 inline-flex items-center gap-2 text-sm text-ink">
                <span className="link-underline">See the full method</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Full-bleed image break ───────── */}
      <section className="relative h-[70vh] min-h-[440px] overflow-hidden bg-ink">
        <Image
          src="/images/wetroom-basalt.jpg"
          alt="Charcoal basalt mineral bathroom with freestanding tub"
          fill
          sizes="100vw"
          className="object-cover opacity-90"
        />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-[1400px] px-5 pb-14 sm:px-8">
            <p className="serif max-w-xl text-3xl leading-snug text-plaster sm:text-4xl">
              &ldquo;Lime plaster has waterproofed Moroccan bathhouses for a
              thousand years. We just made it easier to buy.&rdquo;
            </p>
            <Link href="/learn" className="mt-6 inline-block text-sm text-plaster/85 hover:text-plaster">
              <span className="link-underline">Read the history</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── Journal / resources ───────── */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="mb-12 flex items-end justify-between">
          <h2 className="text-4xl sm:text-5xl">From the journal</h2>
          <Link href="/learn" className="hidden text-sm sm:inline">
            <span className="link-underline">All articles</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 divide-y divide-hairline border-y border-hairline md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            {
              kicker: "Regulation",
              title: "California banned quartz. What to specify instead.",
              href: "/compare/california-quartz-countertop-ban-alternatives",
            },
            {
              kicker: "Material history",
              title: "Why olive-oil soap made tadelakt waterproof.",
              href: "/learn#tadelakt-chemistry",
            },
            {
              kicker: "Tool",
              title: "The GFRC mix calculator, in pounds and grams.",
              href: "/gfrc-calculator",
            },
          ].map((a) => (
            <Link
              key={a.href}
              href={a.href}
              className="group flex min-h-[220px] flex-col justify-between py-8 md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <p className="eyebrow">{a.kicker}</p>
              <div>
                <h3 className="serif text-2xl leading-snug text-ink">{a.title}</h3>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted transition-colors group-hover:text-ink">
                  Read <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── Trade band ───────── */}
      <section className="bg-surface">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="eyebrow">For contractors & designers</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">
              Offer groutless finishes without paying to get certified.
            </h2>
          </div>
          <Link
            href="/trade"
            className="inline-flex h-12 shrink-0 items-center rounded-full border border-ink px-7 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-plaster"
          >
            Apply for 25% trade pricing
          </Link>
        </div>
      </section>
    </main>
  );
}
