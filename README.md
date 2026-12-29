# CALTEN PRODUCTS (`caltenproducts.com`)

Production-ready marketing, technical education, OSHA SDS compliance, local supply finder, and e-commerce storefront for **CALTEN** — a U.S. architectural mineral finish and GFRC admixture brand.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Central Configuration (Edit Before Launch)

1. **Legal Entity, Address & Emails:** [`src/config/brand.ts`](./src/config/brand.ts) — updates Terms, Privacy, Shipping/Returns, Warranty, Footer, and JSON-LD in one place.
2. **Stripe Payment Links (All 9 SKUs):** [`src/config/products.ts`](./src/config/products.ts) — paste live `https://buy.stripe.com/...` URLs or set `NEXT_PUBLIC_STRIPE_LINK_*` env vars.
3. **Optional Environment Variables (`.env.local`):**
   - `GOOGLE_PLACES_API_KEY` — live Google Places API (New) lookups in `/api/supply-houses` (30-day ZIP cache; runs on realistic regional fallback when unset).
   - `TRADE_WEBHOOK_URL` and/or `RESEND_API_KEY` — forwards Trade Account applications from `/api/trade`.

## Customer-Facing Routes (28 Indexed Static URLs)

- `/` — Home Page (Split Hero Cutaway, 4-Step System, Swatch Selector + 3 Core Kits, Coverage & Contractor PDF Quote Calculator, Box vs. Local Supply, ANSI A118.10 Disclaimer, 25% Trade Capture).
- `/products` — Complete 9-SKU Catalog (Core Kits + System 03 GFRC Admixture Pack & AR Glass Fibers + Standalone Primer, 2K Matte PU Sealer, 160 gsm Mesh & Stainless Trowel).
- `/learn` — Editorial SEO Pillar: **History & Chemistry of Tadelakt (Olive-Oil Saponification), GFRC (Zirconia Fibers, PCE & Metakaolin), and Polymer Microcement**.
- `/training` — Certification-Free Field Training Hub with 4 custom architectural SVG diagrams + 5 film-ready iPhone QR pouch video shot scripts.
- `/specs` — Bilingual (`EN / ES`) Jobsite Mixing SOP, Open-Time Table & Substrate Matrix.
- `/sds` — OSHA 29 CFR 1910.1200 16-Section GHS Safety Data Sheet Hub + 3 downloadable SDS drafts.
- `/supply-finder` & `/supply-houses/[city]` — Local Masonry Supply Finder + Show-at-Counter Pick List + Pro-Yard Survival Guide + 10 pre-rendered metro pages (`src/data/metros.json`).
- `/over/[substrate]` — 6 pre-rendered Substrate Engineering Playbooks (`ceramic-tile`, `travertine-shower`, `laminate-countertops`, `kerdi-board`, `greenboard-drywall`, `concrete-slab`).
- `/compare/microcement-vs-tadelakt-vs-tile` — AEO Comparison Matrix + 8 Citation FAQs.
- `/legal/terms`, `/legal/privacy`, `/legal/shipping-returns`, `/legal/warranty` — Full Legal & Compliance Suite.
