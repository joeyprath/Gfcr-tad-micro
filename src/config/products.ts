/**
 * CALTEN PRODUCTS — Central Product, Color Swatch & Stripe Payment Link Config
 * ============================================================================
 * Replace the placeholder URLs in STRIPE_PAYMENT_LINKS below with your live
 * Stripe Payment Link URLs (https://buy.stripe.com/...) from the Stripe Dashboard,
 * or set the corresponding NEXT_PUBLIC_STRIPE_LINK_* environment variables.
 */

import { BRAND } from "@/config/brand";

export type ColorId = "chalk" | "aged-olive" | "raw-clay" | "basalt";
export type CoreKitId = "sample-box" | "countertop-kit" | "wet-room-kit";
export type CatalogProductId =
  | CoreKitId
  | "gfrc-admixture-pack"
  | "ar-glass-fibers"
  | "contact-primer"
  | "sealer-2k-matte"
  | "ar-mesh-roll"
  | "stainless-trowel";
export type ProductId = CoreKitId;
export type ProjectApplication = "wet-room" | "countertop";

export const SITE_URL = BRAND.siteUrl;

export const STRIPE_PAYMENT_LINKS: Record<CatalogProductId, string> = {
  // PLACEHOLDER STRIPE PAYMENT LINKS — Replace with live buy.stripe.com URLs before launch
  "sample-box":
    process.env.NEXT_PUBLIC_STRIPE_LINK_SAMPLE_BOX ||
    "https://buy.stripe.com/test_PLACEHOLDER_calten_sample_box_59",
  "countertop-kit":
    process.env.NEXT_PUBLIC_STRIPE_LINK_COUNTERTOP_KIT ||
    "https://buy.stripe.com/test_PLACEHOLDER_calten_countertop_kit_245",
  "wet-room-kit":
    process.env.NEXT_PUBLIC_STRIPE_LINK_WET_ROOM_KIT ||
    "https://buy.stripe.com/test_PLACEHOLDER_calten_wet_room_kit_545",
  "gfrc-admixture-pack":
    process.env.NEXT_PUBLIC_STRIPE_LINK_GFRC_PACK ||
    "https://buy.stripe.com/test_PLACEHOLDER_calten_gfrc_admixture_165",
  "ar-glass-fibers":
    process.env.NEXT_PUBLIC_STRIPE_LINK_AR_FIBERS ||
    "https://buy.stripe.com/test_PLACEHOLDER_calten_ar_glass_fibers_39",
  "contact-primer":
    process.env.NEXT_PUBLIC_STRIPE_LINK_PRIMER ||
    "https://buy.stripe.com/test_PLACEHOLDER_calten_contact_primer_68",
  "sealer-2k-matte":
    process.env.NEXT_PUBLIC_STRIPE_LINK_SEALER ||
    "https://buy.stripe.com/test_PLACEHOLDER_calten_2k_sealer_115",
  "ar-mesh-roll":
    process.env.NEXT_PUBLIC_STRIPE_LINK_MESH ||
    "https://buy.stripe.com/test_PLACEHOLDER_calten_ar_mesh_42",
  "stainless-trowel":
    process.env.NEXT_PUBLIC_STRIPE_LINK_TROWEL ||
    "https://buy.stripe.com/test_PLACEHOLDER_calten_trowel_48",
};

export interface MineralColor {
  id: ColorId;
  name: string;
  code: string;
  hex: string;
  curedShadowHex: string;
  lrv: number;
  undertone: string;
  pigmentLoad: string;
  description: string;
}

export const MINERAL_COLORS: MineralColor[] = [
  {
    id: "chalk",
    name: "Chalk",
    code: "CTN-01",
    hex: "#E8E3D9",
    curedShadowHex: "#DBD4C7",
    lrv: 76,
    undertone: "Warm Unbleached Limestone",
    pigmentLoad: "1.0% Ti-Oxide + Raw Ochre",
    description:
      "Warm unbleached limestone white. Quiet architectural mineral warmth without cold hospital blue undertones.",
  },
  {
    id: "aged-olive",
    name: "Aged Olive",
    code: "CTN-02",
    hex: "#686F59",
    curedShadowHex: "#5A614D",
    lrv: 24,
    undertone: "Muted Mineral Sage-Olive",
    pigmentLoad: "3.2% Chromium Oxide + Raw Umber",
    description:
      "Muted mineral sage-olive formulated with natural iron and chromium earth oxides for quiet organic depth.",
  },
  {
    id: "raw-clay",
    name: "Raw Clay",
    code: "CTN-03",
    hex: "#B3967E",
    curedShadowHex: "#9E8068",
    lrv: 38,
    undertone: "Warm Plaster / Sandstone",
    pigmentLoad: "2.8% Red & Yellow Iron Oxide",
    description:
      "Warm architectural plaster and sandstone silt with subtle iron-oxide mineral variation under matte urethane.",
  },
  {
    id: "basalt",
    name: "Basalt",
    code: "CTN-04",
    hex: "#383633",
    curedShadowHex: "#292825",
    lrv: 9,
    undertone: "Deep Matte Charcoal",
    pigmentLoad: "4.0% Synthetic Black Iron Oxide",
    description:
      "Deep matte volcanic charcoal with restrained troweled burnish and zero-gloss aliphatic refraction.",
  },
];

export interface CaltenProduct {
  id: CoreKitId;
  sku: string;
  code: string;
  name: string;
  shortName: string;
  priceUsd: number;
  tradePriceUsd?: number;
  coverageSqFt: number;
  localAggregateEstimateUsd: number;
  shippingWeightLbs: number;
  featured?: boolean;
  badge?: string;
  summary: string;
  idealFor: string;
  stripeBaseUrl: string;
  inTheBox: string[];
}

export const CALTEN_KITS: CaltenProduct[] = [
  {
    id: "sample-box",
    sku: "CTN-SMP-02",
    code: "SPECIMEN // 02 SQ FT",
    name: "Sample Box",
    shortName: "Sample Box",
    priceUsd: 59,
    coverageSqFt: 2,
    localAggregateEstimateUsd: 0,
    shippingWeightLbs: 2.2,
    badge: "INCLUDES $59 KIT CREDIT",
    summary:
      "2 sq ft pre-blended test pouch, hand-troweled 2K-cured color swatch plaque, primer & sealer vials, plus a full $59 credit toward your first kit.",
    idealFor:
      "Building a 2 sq ft test board to confirm trowel texture, adhesion & room-light tone",
    stripeBaseUrl: STRIPE_PAYMENT_LINKS["sample-box"],
    inTheBox: [
      "2 sq ft pre-blended polymer + mineral test pouch (no local sand needed)",
      "4×4 in hand-troweled, 2K-sealed cured mineral swatch in your selected color",
      "2 oz High-Bond Contact Primer + 2 oz Waterborne 2K Matte PU Sealer",
      "$59 credit voucher (code SAMPLE59) redeemable toward any 50 or 150 sq ft kit",
    ],
  },
  {
    id: "countertop-kit",
    sku: "CTN-CTR-50",
    code: "SYSTEM 02 // 50 SQ FT",
    name: "Countertop / Vanity Kit",
    shortName: "Countertop Kit",
    priceUsd: 245,
    tradePriceUsd: 183.75,
    coverageSqFt: 50,
    localAggregateEstimateUsd: 18,
    shippingWeightLbs: 6.4,
    summary:
      "Hard-shell polymer microcement concentrate pouches, contact primer, fiberglass mesh, mineral pigment, and commercial 2K matte aliphatic PU sealer for 50 sq ft.",
    idealFor:
      "Kitchen countertops (over scuffed laminate or tile), vanities & small tub surrounds",
    stripeBaseUrl: STRIPE_PAYMENT_LINKS["countertop-kit"],
    inTheBox: [
      "High-Bond Quartz Contact Primer (01 / PRIME — 16 fl oz)",
      "System 02 Base & Finish Dry Polymer Concentrate Pouches (German VAE RDP + HPMC + Defoamer + Marble Filler)",
      "Pre-measured Iron-Oxide Mineral Pigment Packs",
      "Waterborne 2K Matte Aliphatic PU Sealer (Part A + pre-measured Part B)",
      "50 sq ft Alkali-Resistant Fiberglass Mesh + QR Bilingual EN/ES SOP Card",
    ],
  },
  {
    id: "wet-room-kit",
    sku: "CTN-WET-150",
    code: "SYSTEM 01 // 150 SQ FT",
    name: "Wet Room Kit",
    shortName: "Wet Room Kit",
    priceUsd: 545,
    tradePriceUsd: 408.75,
    coverageSqFt: 150,
    localAggregateEstimateUsd: 25,
    shippingWeightLbs: 14.8,
    featured: true,
    badge: "MOST SPECIFIED · WET ROOM",
    summary:
      "Modified mineral / tadelakt-hybrid concentrate chemistry, 160 gsm crack-bridging mesh, contact primer, pigment, and zero-yellowing 2K matte PU sealer for 150 sq ft.",
    idealFor:
      "Full walk-in showers (over ANSI A118.10 membrane), wet rooms & groutless bath remodels",
    stripeBaseUrl: STRIPE_PAYMENT_LINKS["wet-room-kit"],
    inTheBox: [
      "High-Bond Quartz Contact Primer (01 / PRIME — 0.5 gal)",
      "System 01 Wet-Room Polymer Concentrate Pouches (Flexible 5044 N Base + Burnishable 5010 N Finish RDP + HPMC + Defoamer)",
      "Batch-matched Iron-Oxide Mineral Pigment Packs",
      "0.5 gal Waterborne 2K Matte Aliphatic Polyurethane Sealer (Part A + Part B)",
      "160 sq ft 160 gsm Alkali-Resistant Fiberglass Mesh + Bilingual EN/ES SOP Card",
    ],
  },
];

// Backward-compatible export aliases
export const CALX_PRODUCTS = CALTEN_KITS;
export const CALTEN_PRODUCTS = CALTEN_KITS;

export interface StandaloneProduct {
  id: Exclude<CatalogProductId, CoreKitId>;
  sku: string;
  category: "GFRC CASTING SYSTEM" | "PRO CONSUMABLES & TOOLS";
  code: string;
  name: string;
  priceUsd: number;
  tradePriceUsd: number;
  unitSize: string;
  coverageOrYield: string;
  summary: string;
  specs: string[];
}

export const STANDALONE_PRODUCTS: StandaloneProduct[] = [
  {
    id: "gfrc-admixture-pack",
    sku: "CTN-GFRC-150",
    category: "GFRC CASTING SYSTEM",
    code: "SYSTEM 03 // GFRC CAST",
    name: "GFRC Face & Backer Admixture Pack",
    priceUsd: 165,
    tradePriceUsd: 123.75,
    unitSize: "12 lb Concentrate Pack",
    coverageOrYield: "Treats 150 lbs dry cement + sand (~25 sq ft @ 3/4 in cast)",
    summary:
      "Complete architectural cast-concrete chemistry for GFRC countertops, integrated sinks, and wall panels—engineered to eliminate overpriced proprietary bagged GFRC mixes.",
    specs: [
      "Polycarboxylate Ether (PCE) high-range water reducer (0.31–0.34 w/c fluid cast)",
      "Reactive metakaolin pozzolan densifier (binds free Ca(OH)₂ against efflorescence)",
      "Self-curing acrylic polymer fortifier + powder defoamer for bug-hole-free face coats",
      "Pairs with local 1:1 white Portland cement + 50-grit silica or crushed marble aggregate",
    ],
  },
  {
    id: "ar-glass-fibers",
    sku: "CTN-FBR-05",
    category: "GFRC CASTING SYSTEM",
    code: "REINFORCEMENT // ZrO2",
    name: "AR Glass Fiber Chopped Strands (3/4 in)",
    priceUsd: 39,
    tradePriceUsd: 29.25,
    unitSize: "5 lb Bag",
    coverageOrYield: "Dosage: 3%–5% by total GFRC backer mix weight",
    summary:
      "High-zirconia (>16% ZrO₂) alkali-resistant chopped glass strands engineered to survive pH 13 Portland cement hydration without embrittling.",
    specs: [
      "High-integrity bundle dispersion (zero clumping in standard paddle mixers)",
      "3/4 in (19 mm) structural length for thin 12–18 mm cast countertops & sinks",
      "Meets ASTM C1666 alkali-resistance specifications for architectural GFRC",
    ],
  },
  {
    id: "contact-primer",
    sku: "CTN-PRM-01",
    category: "PRO CONSUMABLES & TOOLS",
    code: "01 / PRIME // 1 GAL",
    name: "High-Bond Quartz Contact Primer",
    priceUsd: 68,
    tradePriceUsd: 51.0,
    unitSize: "1 Gallon Pail",
    coverageOrYield: "280 – 320 sq ft single coat",
    summary:
      "Silica-loaded acrylic adhesion bridge engineered to bite mechanically onto glazed ceramic tile, ANSI A118.10 membranes, scuffed laminate, and dense concrete.",
    specs: [
      "Zero VOC (<5 g/L) waterborne formula; SCAQMD compliant",
      "60–90 min dry time @ 70°F; translucent gritty quartz anchor film",
      "Apply undiluted over dense tile/laminate or dilute 10% on porous gypsum",
    ],
  },
  {
    id: "sealer-2k-matte",
    sku: "CTN-SLR-05",
    category: "PRO CONSUMABLES & TOOLS",
    code: "04 / SEAL // 0.5 GAL",
    name: "Waterborne 2K Matte Aliphatic PU Sealer Kit",
    priceUsd: 115,
    tradePriceUsd: 86.25,
    unitSize: "0.5 Gal Kit (Part A + Pre-Measured Part B)",
    coverageOrYield: "180 – 220 sq ft (2 thin micro-roller coats)",
    summary:
      "Commercial-grade zero-yellowing aliphatic polyurethane topcoat rated for standing shower water, espresso, red wine, olive oil, and GFRC kitchen countertops.",
    specs: [
      "True architectural dead-matte sheen (<8 GU @ 60°); zero plastic glare",
      "90-minute catalyzed pot life; low odor (<50 g/L VOC waterborne)",
      "12 hr light foot traffic · 72 hr full wet-room & chemical resistance",
    ],
  },
  {
    id: "ar-mesh-roll",
    sku: "CTN-MSH-160",
    category: "PRO CONSUMABLES & TOOLS",
    code: "REINFORCEMENT // 160 GSM",
    name: "160 gsm Alkali-Resistant Fiberglass Mesh",
    priceUsd: 42,
    tradePriceUsd: 31.5,
    unitSize: "38 in × 50 ft Roll (160 sq ft)",
    coverageOrYield: "150 – 160 sq ft net coverage",
    summary:
      "Heavyweight ZrO₂-coated structural fiberglass mesh engineered to embed into 02 / BASE coats, bridging tile grout lines and protecting foam backers from point loads.",
    specs: [
      "4 mm × 4 mm weave prevents bubbling and lies dead flat under steel trowel",
      "Alkali-resistant coating resists long-term pH 12–13 cement/lime degradation",
    ],
  },
  {
    id: "stainless-trowel",
    sku: "CTN-TRW-11",
    category: "PRO CONSUMABLES & TOOLS",
    code: "TOOL // 0.5 MM FLEX",
    name: "Flexible Rounded-Corner Stainless Trowel",
    priceUsd: 48,
    tradePriceUsd: 36.0,
    unitSize: "11 × 4.5 in (280 × 115 mm)",
    coverageOrYield: "Lifetime stainless blade",
    summary:
      "0.5 mm flexible European stainless steel finishing blade with pre-beveled rounded corners to prevent gouging or dark steel-burnish streaks on Chalk and Raw Clay.",
    specs: [
      "Corrosion-resistant spring stainless steel (no black rust marks on white lime)",
      "Pre-broken edges out of the box for clean feathering on Finish Pass 2",
    ],
  },
];

/**
 * Builds a live Stripe Payment Link URL once configured; while Stripe links
 * are still placeholders (pre-Stripe launch), routes cleanly to the on-site
 * /order Batch 01 Reservation page so visitors never hit a dead Stripe 404.
 */
export function buildStripeCheckoutUrl(
  productId: CatalogProductId,
  colorId?: ColorId
): string {
  const baseUrl = STRIPE_PAYMENT_LINKS[productId];
  if (baseUrl.includes("PLACEHOLDER")) {
    const colorParam = colorId ? `&color=${encodeURIComponent(colorId)}` : "";
    return `/order?sku=${encodeURIComponent(productId)}${colorParam}`;
  }
  const separator = baseUrl.includes("?") ? "&" : "?";
  const colorPart = colorId ? `color=${encodeURIComponent(colorId)}&` : "";
  const clientRef = `calten_${productId}${colorId ? `_${colorId}` : ""}`.replace(
    /-/g,
    "_"
  );
  return `${baseUrl}${separator}${colorPart}client_reference_id=${encodeURIComponent(
    clientRef
  )}`;
}

export interface SystemStep {
  stepNumber: string;
  label: string;
  title: string;
  thickness: string;
  dryTime: string;
  coverageRate: string;
  description: string;
}

export const SYSTEM_STEPS: SystemStep[] = [
  {
    stepNumber: "01",
    label: "01 / PRIME",
    title: "High-Bond Contact Primer",
    thickness: "0.15 mm film",
    dryTime: "60–90 min @ 70°F",
    coverageRate: "300 sq ft / gal",
    description:
      "Roll our high-bond quartz contact primer directly over existing ceramic tile, cement backer board, ANSI A118.10 membranes, or scuffed laminate.",
  },
  {
    stepNumber: "02",
    label: "02 / BASE",
    title: "Mesh-Reinforced Polymer Base",
    thickness: "1.1–1.3 mm (2 passes)",
    dryTime: "3–4 hrs / pass",
    coverageRate: "160 gsm AR Mesh",
    description:
      "Embed 160 gsm alkali-resistant fiberglass mesh into the flexible German VAE polymer base coat to bridge grout joints and stop substrate telegraphing.",
  },
  {
    stepNumber: "03",
    label: "03 / FINISH",
    title: "Burnished or Matte Mineral Coat",
    thickness: "0.6–0.8 mm (2 passes)",
    dryTime: "2–3 hrs / pass",
    coverageRate: "1.8–2.2 mm total",
    description:
      "Trowel tight with burnishable polymer-lime mineral paste for a quiet stone sheen, or brush-apply for an organic, raw architectural plaster texture.",
  },
  {
    stepNumber: "04",
    label: "04 / SEAL",
    title: "Waterborne 2K Matte Urethane",
    thickness: "2× micro-roller coats",
    dryTime: "12 hr walk · 72 hr shower",
    coverageRate: "< 8 GU Dead-Matte",
    description:
      "Lock out standing shower water, espresso, olive oil, and soap with two coats of zero-yellowing commercial waterborne 2K aliphatic polyurethane.",
  },
];

export const BOX_CONTENTS_LIST = [
  {
    code: "CHM-01",
    item: "High-Bond Quartz Contact Primer",
    detail:
      "Silica-loaded acrylic bonding dispersion for tile, membranes & laminate",
  },
  {
    code: "RDP-02",
    item: "German VAE Polymer Concentrate Pouches",
    detail:
      "Pre-dosed flexible base (5044 N) & burnishable finish (5010 N) RDP + HPMC + Agitan defoamer",
  },
  {
    code: "PIG-03",
    item: "Pre-Measured Iron-Oxide Mineral Pigments",
    detail:
      "UV-stable inorganic earth pigments weighed per 10 lb local dry batch",
  },
  {
    code: "SLR-04",
    item: "Waterborne 2K Matte Aliphatic PU Sealer",
    detail:
      "Commercial Part A + pre-measured Part B hardener (<8 GU dead-matte, zero yellowing)",
  },
  {
    code: "MSH-05",
    item: "160 gsm Alkali-Resistant Mesh + Bilingual SOP",
    detail:
      "Crack-bridging fiberglass mesh roll + waterproof EN/ES jobsite mix card with QR video link",
  },
];

export const LOCAL_SUPPLY_LIST = [
  {
    code: "LOC-01",
    item: "Fine Mason or Silica/Quartz Sand (40–50 Grit)",
    estCost: "~$10",
    detail:
      "2× 50 lb bags washed kiln-dried silica or fine mason sand at any supply house",
  },
  {
    code: "LOC-02",
    item: "Type S Hydrated Lime (ASTM C207 — Wet Rooms)",
    estCost: "~$6",
    detail:
      "1× 50 lb bag dolomitic hydrated lime for System 01 buttery tadelakt-hybrid slip",
  },
  {
    code: "LOC-03",
    item: "White Portland Cement (ASTM C150 Type I/II)",
    estCost: "~$9",
    detail:
      "1× bag white Portland cement (0.5 lb/batch in Wet Rooms · 5 lbs/batch on Countertops)",
  },
];

export interface CalculatorResult {
  inputSqFt: number;
  effectiveSqFt: number;
  wetRoomKits: number;
  countertopKits: number;
  primaryProductId: CoreKitId;
  kitLabel: string;
  calxConcentrateCost: number;
  localAggregateCost: number;
  totalMaterialCost: number;
  costPerSqFt: number;
  europeanMicrocementTotal: number;
  traditionalTileTotal: number;
  savingsVsEuropean: number;
  savingsVsTile: number;
  localBagsSummary: string;
}

export function calculateProjectCoverage(
  rawSqFt: number,
  application: ProjectApplication,
  includeWasteBuffer = true
): CalculatorResult {
  const clampedSqFt = Math.max(10, Math.min(2500, Math.round(rawSqFt || 0)));
  const effectiveSqFt = includeWasteBuffer
    ? Math.ceil(clampedSqFt * 1.1)
    : clampedSqFt;

  let bestWetKits = 0;
  let bestCounterKits = 1;
  let lowestCost = Infinity;

  const maxWet = Math.ceil(effectiveSqFt / 150) + 1;
  for (let w = 0; w <= maxWet; w++) {
    const remaining = Math.max(0, effectiveSqFt - w * 150);
    const c = remaining === 0 ? 0 : Math.ceil(remaining / 50);
    if (w === 0 && c === 0) continue;
    const cost = w * 545 + c * 245;
    const capacity = w * 150 + c * 50;
    if (capacity >= effectiveSqFt && cost < lowestCost) {
      lowestCost = cost;
      bestWetKits = w;
      bestCounterKits = c;
    }
  }

  const calxConcentrateCost = bestWetKits * 545 + bestCounterKits * 245;
  const kitUnits = Math.max(1, bestWetKits + bestCounterKits * 0.5);
  const localAggregateCost = Math.round(Math.max(25, kitUnits * 25));
  const totalMaterialCost = calxConcentrateCost + localAggregateCost;
  const costPerSqFt = totalMaterialCost / clampedSqFt;

  const europeanRate = application === "wet-room" ? 17.5 : 16.0;
  const europeanFreight = clampedSqFt > 75 ? 165 : 75;
  const europeanMicrocementTotal = Math.round(
    clampedSqFt * europeanRate + europeanFreight
  );

  const tileRate = application === "wet-room" ? 16.5 : 26.0;
  const traditionalTileTotal = Math.round(clampedSqFt * tileRate);

  const parts: string[] = [];
  if (bestWetKits > 0) {
    parts.push(`${bestWetKits}× Wet Room Kit (${bestWetKits * 150} sq ft)`);
  }
  if (bestCounterKits > 0) {
    parts.push(
      `${bestCounterKits}× Countertop / Vanity Kit (${bestCounterKits * 50} sq ft)`
    );
  }

  const primaryProductId: CoreKitId =
    bestWetKits > 0 ? "wet-room-kit" : "countertop-kit";

  const localBagsSummary =
    application === "wet-room"
      ? "40–50 grit fine mason sand + Type S hydrated lime + white Portland"
      : "50-grit silica/quartz sand + ASTM C150 white Portland cement";

  return {
    inputSqFt: clampedSqFt,
    effectiveSqFt,
    wetRoomKits: bestWetKits,
    countertopKits: bestCounterKits,
    primaryProductId,
    kitLabel: parts.join(" + "),
    calxConcentrateCost,
    localAggregateCost,
    totalMaterialCost,
    costPerSqFt,
    europeanMicrocementTotal,
    traditionalTileTotal,
    savingsVsEuropean: Math.max(
      0,
      europeanMicrocementTotal - totalMaterialCost
    ),
    savingsVsTile: Math.max(0, traditionalTileTotal - totalMaterialCost),
    localBagsSummary,
  };
}
