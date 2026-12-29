import type { ProjectApplication } from "@/config/products";

export type YardCategory = "PRO MASONRY / STUCCO YARD" | "BIG BOX FALLBACK";

export interface SupplyYard {
  id: string;
  name: string;
  category: YardCategory;
  distanceMiles: string;
  address: string;
  phone: string;
  hours: string;
  mapsUrl: string;
  stockNote: string;
}

export interface BagLineItem {
  code: string;
  material: string;
  bagSizeLabel: string;
  bagsToBuy: number;
  exactWeightLbs: number;
  estimatedBagPriceUsd: number;
  estimatedLineTotalUsd: number;
  buySpec: string;
  avoidWarning: string;
}

export interface LocalPickList {
  system: ProjectApplication;
  systemLabel: string;
  netSqFt: number;
  grossSqFtWithWaste: number;
  wastePercent: number;
  totalDryWeightLbs: number;
  tenLbBatchCount: number;
  items: BagLineItem[];
  estimatedLocalSubtotalUsd: number;
}

/**
 * Calculates exact 50-lb / 94-lb local masonry bag counts with a 15% waste factor,
 * plus explicit "What to Buy" and "DO NOT BUY" counter specifications.
 */
export function calculateLocalPickList(
  rawSqFt: number,
  system: ProjectApplication
): LocalPickList {
  const netSqFt = Math.max(10, Math.min(5000, Math.round(rawSqFt || 100)));
  const wastePercent = 15;
  const grossSqFtWithWaste = Math.ceil(netSqFt * 1.15);

  // 4-coat aggregate build (2 base passes + 2 finish passes) consumes ~0.75 lb dry local base per sq ft
  const totalDryWeightLbs = Math.ceil(grossSqFtWithWaste * 0.75);
  const tenLbBatchCount = Number((totalDryWeightLbs / 10).toFixed(1));

  const items: BagLineItem[] = [];

  if (system === "wet-room") {
    // System 01: 70% Fine Sand | 25% Type S Hydrated Lime | 5% White Portland Cement
    const sandLbs = Math.ceil(totalDryWeightLbs * 0.7);
    const limeLbs = Math.ceil(totalDryWeightLbs * 0.25);
    const cementLbs = Math.max(2, Math.ceil(totalDryWeightLbs * 0.05));

    const sandBags = Math.max(1, Math.ceil(sandLbs / 50));
    const limeBags = Math.max(1, Math.ceil(limeLbs / 50));
    const cementBags = Math.max(1, Math.ceil(cementLbs / 94));

    items.push(
      {
        code: "LOC-SAND-50",
        material: "Fine Washed Mason Sand or 40–50 Grit Silica Sand",
        bagSizeLabel: "50 lb bag",
        bagsToBuy: sandBags,
        exactWeightLbs: sandLbs,
        estimatedBagPriceUsd: 8,
        estimatedLineTotalUsd: sandBags * 8,
        buySpec:
          "40–50 grit kiln-dried silica blast/filter sand OR ultra-fine washed plaster/stucco mason sand.",
        avoidWarning:
          "DO NOT buy coarse concrete sand (ASTM C33), polymeric jointing sand, or unwashed beach/play sand (clay silt ruins polymer bond).",
      },
      {
        code: "LOC-LIME-50",
        material: "Type S Hydrated Lime (ASTM C207)",
        bagSizeLabel: "50 lb bag",
        bagsToBuy: limeBags,
        exactWeightLbs: limeLbs,
        estimatedBagPriceUsd: 11,
        estimatedLineTotalUsd: limeBags * 11,
        buySpec:
          "Masonry-grade Type S Hydrated Dolomitic Lime (ASTM C207) in a 50 lb paper sack.",
        avoidWarning:
          "DO NOT buy pulverized agricultural/garden limestone, Type N lime, or quicklime (unslaked calcium oxide).",
      },
      {
        code: "LOC-WPC-94",
        material: "White Type I/II Portland Cement (ASTM C150)",
        bagSizeLabel: "94 lb bag (or 47 lb half-sack)",
        bagsToBuy: cementBags,
        exactWeightLbs: cementLbs,
        estimatedBagPriceUsd: 26,
        estimatedLineTotalUsd: cementBags * 26,
        buySpec:
          "Pure White Type I or Type I/II Portland Cement (ASTM C150 — e.g., Lehigh White, Cemex White, Federal White).",
        avoidWarning:
          "DO NOT buy pre-blended concrete mix (Quikrete yellow bag), Type N/S masonry mortar cement, or rapid-set patching cement. Gray Portland alters Chalk/Clay tones.",
      }
    );
  } else {
    // System 02 Countertop Overlay: 50% 50-Grit Silica/Quartz Sand | 50% White Portland Cement
    const sandLbs = Math.ceil(totalDryWeightLbs * 0.5);
    const cementLbs = Math.ceil(totalDryWeightLbs * 0.5);

    const sandBags = Math.max(1, Math.ceil(sandLbs / 50));
    const cementBags = Math.max(1, Math.ceil(cementLbs / 94));

    items.push(
      {
        code: "LOC-SIL-50",
        material: "40–50 Grit Kiln-Dried Silica / Quartz Sand",
        bagSizeLabel: "50 lb bag",
        bagsToBuy: sandBags,
        exactWeightLbs: sandLbs,
        estimatedBagPriceUsd: 10,
        estimatedLineTotalUsd: sandBags * 10,
        buySpec:
          "50-grit (#45/#50 mesh) washed, kiln-dried industrial quartz/silica sand for high-density countertop abrasion resistance.",
        avoidWarning:
          "DO NOT buy coarse concrete gravel sand, play sand, or polymeric paver sand (contains wax additives that cause sealer fisheyes).",
      },
      {
        code: "LOC-WPC-94",
        material: "White Type I/II Portland Cement (ASTM C150)",
        bagSizeLabel: "94 lb bag",
        bagsToBuy: cementBags,
        exactWeightLbs: cementLbs,
        estimatedBagPriceUsd: 26,
        estimatedLineTotalUsd: cementBags * 26,
        buySpec:
          "Pure White Type I or Type I/II Portland Cement (ASTM C150) — zero pre-mixed gravel or lime.",
        avoidWarning:
          "DO NOT buy pre-mixed mortar/stucco mix or gray Portland cement (shifts Chalk and Raw Clay color accuracy).",
      }
    );
  }

  const estimatedLocalSubtotalUsd = items.reduce(
    (sum, item) => sum + item.estimatedLineTotalUsd,
    0
  );

  return {
    system,
    systemLabel:
      system === "wet-room"
        ? "System 01 — Wet Room & Shower (Modified Mineral / Tadelakt-Hybrid)"
        : "System 02 — Countertop Overlay (Hard-Shell Microcement)",
    netSqFt,
    grossSqFtWithWaste,
    wastePercent,
    totalDryWeightLbs,
    tenLbBatchCount,
    items,
    estimatedLocalSubtotalUsd,
  };
}

export function formatPickListForClipboard(
  pickList: LocalPickList,
  zip?: string
): string {
  const lines: string[] = [
    `CALTEN LOCAL SUPPLY COUNTER PICK LIST${zip ? ` (ZIP ${zip})` : ""}`,
    `Project: ${pickList.systemLabel}`,
    `Area: ${pickList.netSqFt} sq ft net (${pickList.grossSqFtWithWaste} sq ft w/ 15% waste = ${pickList.totalDryWeightLbs} lbs dry mix)`,
    "------------------------------------------------------------",
  ];

  for (const item of pickList.items) {
    lines.push(
      `[ ] ${item.bagsToBuy}x ${item.bagSizeLabel} — ${item.material} (need ${item.exactWeightLbs} lbs)`
    );
    lines.push(`    BUY: ${item.buySpec}`);
    lines.push(`    AVOID: ${item.avoidWarning}`);
  }

  lines.push("------------------------------------------------------------");
  lines.push(
    `Est. Local Yard Checkout: ~$${pickList.estimatedLocalSubtotalUsd} (full bags; surplus dry material stores sealed 12+ mos)`
  );
  return lines.join("\n");
}

export const VERBATIM_COUNTER_SCRIPT =
  "Hi, I'm doing a thin decorative trowel overlay—do you carry 50-grit kiln-dried silica sand (or ultra-fine plaster/stucco sand), Type S hydrated lime, and white Portland in single bags for cash/card retail?";

export const PRO_YARD_TACTICAL_RULES = [
  {
    number: "01",
    title: "Call before driving",
    detail:
      "Confirm single-bag retail/credit-card sales (some commercial yards are contractor account-only).",
  },
  {
    number: "02",
    title: "Skip the 6:30–8:30 AM rush",
    detail:
      "Go between 10:00 AM and 2:00 PM when counter staff have time to help.",
  },
  {
    number: "03",
    title: "Know the Will-Call / Yard workflow",
    detail:
      "You usually pay at the indoor counter, get a paper pick ticket, and drive around back to the warehouse bay where a forklift guy loads your trunk—bring a tarp or trash bags for dusty/nicked paper sacks.",
  },
  {
    number: "04",
    title: "Big-box Pro Desk hack",
    detail:
      "For orders over 5 bags or specific masonry SKUs at Home Depot/Lowe's, call the Pro Desk directly to verify bay count before showing up.",
  },
];
