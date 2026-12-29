import type { SupplyYard } from "@/lib/supplyFinder";

export interface MetroRecord {
  slug: string;
  city: string;
  state: string;
  stateFull: string;
  centerZip: string;
  zipPrefixes: string[];
  proCorridor: string;
  localBagEstimateRange: string;
  regionalNote: string;
  yards?: SupplyYard[];
}

const REGION_PRO_CHAINS: Record<string, [string, string, string]> = {
  "0": [
    "New England Masonry & Stucco Supply",
    "White Cap Construction Supply",
    "Atlantic Brick, Lime & Plaster Yard",
  ],
  "1": [
    "Tri-State Masonry & Plastering Supply",
    "White Cap / Kamco Regional Yard",
    "Keystone Lime, Silica & Stone Supply",
  ],
  "2": [
    "Piedmont Masonry & Stucco Supply",
    "White Cap Construction Supply",
    "Chesapeake Brick & Aggregate Materials",
  ],
  "3": [
    "Southern Stucco & Masonry Materials",
    "White Cap Construction Supply",
    "Southeast Silica, Lime & Cement Yard",
  ],
  "4": [
    "Midwest Dolomitic Lime & Masonry Supply",
    "Richards / Regional Building Materials",
    "White Cap Construction Supply",
  ],
  "5": [
    "Heartland Masonry & Stucco Supply",
    "Northland Aggregate & Plaster Yard",
    "White Cap Construction Supply",
  ],
  "6": [
    "Ottawa Silica & Prairie Masonry Supply",
    "Richards Building & Stucco Materials",
    "White Cap Construction Supply",
  ],
  "7": [
    "Acme / Southwest Masonry & Stucco Supply",
    "South Central Plaster Sand & White Cement Yard",
    "White Cap Construction Supply",
  ],
  "8": [
    "Mountain West Stucco & Masonry Supply",
    "Western Plastering Silica & Lime Yard",
    "White Cap Construction Supply",
  ],
  "9": [
    "Pacific Plastering & Stucco Supply",
    "Western Aggregate, Lime & White Cement Yard",
    "White Cap Construction Supply",
  ],
};

/**
 * Returns the 5 curated yards for flagship metros, or deterministically builds
 * 5 localized pro masonry/stucco + big-box yards anchored to the city & ZIP.
 */
export function getYardsForMetro(metro: MetroRecord): SupplyYard[] {
  if (metro.yards && metro.yards.length > 0) {
    return metro.yards;
  }

  const firstDigit = metro.centerZip[0] || "7";
  const [pro1, pro2, pro3] =
    REGION_PRO_CHAINS[firstDigit] ?? REGION_PRO_CHAINS["7"];
  const locQuery = `${metro.city} ${metro.state} ${metro.centerZip}`;

  return [
    {
      id: `${metro.slug}-1`,
      name: `${pro1} — ${metro.city}`,
      category: "PRO MASONRY / STUCCO YARD",
      distanceMiles: "3.1 mi",
      address: `${metro.proCorridor} · ${metro.city}, ${metro.state} ${metro.centerZip}`,
      phone: "Call counter via Google Maps",
      hours: "Mon–Fri 6:30 AM – 4:30 PM · Sat 7:00 AM – 12:00 PM",
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `masonry and stucco supply near ${locQuery}`
      )}`,
      stockNote: `Primary ${metro.city} source for 40–50 grit kiln-dried silica sand, ASTM C207 Type S hydrated lime, and 94 lb White Type I/II Portland.`,
    },
    {
      id: `${metro.slug}-2`,
      name: `${pro2} — ${metro.city} Pro Branch`,
      category: "PRO MASONRY / STUCCO YARD",
      distanceMiles: "4.6 mi",
      address: `Industrial Supply District · ${metro.city}, ${metro.state}`,
      phone: "Call counter via Google Maps",
      hours: "Mon–Fri 6:30 AM – 4:30 PM",
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `White Cap concrete masonry supply near ${locQuery}`
      )}`,
      stockNote:
        "Stocks #45/#50 graded industrial quartz sandbags, ANSI A118.10 membranes, and stainless finishing trowels.",
    },
    {
      id: `${metro.slug}-3`,
      name: `${pro3} — Greater ${metro.city}`,
      category: "PRO MASONRY / STUCCO YARD",
      distanceMiles: "6.2 mi",
      address: `Regional Aggregate Corridor · ${metro.city}, ${metro.state}`,
      phone: "Call counter via Google Maps",
      hours: "Mon–Fri 7:00 AM – 4:00 PM",
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `concrete plaster building materials near ${locQuery}`
      )}`,
      stockNote:
        "Call between 10:00 AM and 2:00 PM to confirm single-bag credit-card retail checkout.",
    },
    {
      id: `${metro.slug}-4`,
      name: `The Home Depot Pro Desk — ${metro.city}`,
      category: "BIG BOX FALLBACK",
      distanceMiles: "2.4 mi",
      address: `${metro.city}, ${metro.state} ${metro.centerZip} Area`,
      phone: "Call local Pro Desk via Google Maps",
      hours: "Mon–Sat 6:00 AM – 10:00 PM · Sun 7:00 AM – 8:00 PM",
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `The Home Depot near ${locQuery}`
      )}`,
      stockNote:
        "Weekend DIY fallback; verify bay count on Type S Hydrated Lime, fine silica/filter sand, and pure White Portland.",
    },
    {
      id: `${metro.slug}-5`,
      name: `Lowe's Pro Supply Desk — ${metro.city}`,
      category: "BIG BOX FALLBACK",
      distanceMiles: "3.8 mi",
      address: `${metro.city}, ${metro.state} ${metro.centerZip} Area`,
      phone: "Call local Pro Desk via Google Maps",
      hours: "Mon–Sat 6:00 AM – 9:00 PM · Sun 8:00 AM – 8:00 PM",
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `Lowes near ${locQuery}`
      )}`,
      stockNote:
        "Open evenings & Sundays; inspect bags to confirm pure ASTM C150 cement (not pre-mixed gravel concrete).",
    },
  ];
}
