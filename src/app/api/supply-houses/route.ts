import { NextRequest, NextResponse } from "next/server";
import metrosData from "@/data/metros.json";
import { getYardsForMetro, type MetroRecord } from "@/lib/metroYards";
import {
  calculateLocalPickList,
  type SupplyYard,
  type YardCategory,
} from "@/lib/supplyFinder";
import type { ProjectApplication } from "@/config/products";

const THIRTY_DAYS_SECONDS = 30 * 24 * 60 * 60; // 2,592,000s
const THIRTY_DAYS_MS = THIRTY_DAYS_SECONDS * 1000;

interface CachedZipResult {
  expiresAt: number;
  source: "google_places_new" | "mock_fallback";
  regionLabel: string;
  yards: SupplyYard[];
}

// 30-day in-memory cache keyed by 5-digit ZIP code to minimize Google Places API spend
const zipSupplyCache = new Map<string, CachedZipResult>();

interface GooglePlaceItem {
  id?: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  nationalPhoneNumber?: string;
  regularOpeningHours?: { weekdayDescriptions?: string[] };
  googleMapsUri?: string;
  location?: { latitude?: number; longitude?: number };
}

function haversineMiles(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 3958.8; // Earth radius in miles
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function isBigBoxName(name: string): boolean {
  const lower = name.toLowerCase();
  return (
    lower.includes("home depot") ||
    lower.includes("lowe's") ||
    lower.includes("lowes") ||
    lower.includes("menards") ||
    lower.includes("ace hardware")
  );
}

function summarizeHours(descriptions?: string[]): string {
  if (!descriptions || descriptions.length === 0) {
    return "Mon–Fri 7:00 AM – 4:30 PM (Call counter to confirm Saturday hours)";
  }
  const mon = descriptions[0] ?? "";
  const sat = descriptions[5] ?? "";
  if (mon && sat) {
    return `${mon.replace("Monday:", "Mon–Fri")} · ${sat.replace(
      "Saturday:",
      "Sat"
    )}`;
  }
  return mon;
}

async function fetchGooglePlacesNew(
  zip: string,
  apiKey: string
): Promise<SupplyYard[] | null> {
  const endpoint = "https://places.googleapis.com/v1/places:searchText";
  const fieldMask = [
    "places.id",
    "places.displayName",
    "places.formattedAddress",
    "places.nationalPhoneNumber",
    "places.regularOpeningHours.weekdayDescriptions",
    "places.googleMapsUri",
    "places.location",
  ].join(",");

  const headers = {
    "Content-Type": "application/json",
    "X-Goog-Api-Key": apiKey,
    "X-Goog-FieldMask": fieldMask,
  };

  const [proRes, boxRes] = await Promise.all([
    fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({
        textQuery: `masonry supply stucco supply concrete plaster materials near ${zip}`,
        maxResultCount: 6,
      }),
      next: { revalidate: THIRTY_DAYS_SECONDS },
    }),
    fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({
        textQuery: `Home Depot or Lowes near ${zip}`,
        maxResultCount: 3,
      }),
      next: { revalidate: THIRTY_DAYS_SECONDS },
    }),
  ]);

  if (!proRes.ok) {
    return null;
  }

  const proJson = (await proRes.json()) as { places?: GooglePlaceItem[] };
  const boxJson = boxRes.ok
    ? ((await boxRes.json()) as { places?: GooglePlaceItem[] })
    : { places: [] };

  const rawPro = (proJson.places ?? []).filter(
    (p) => p.displayName?.text && !isBigBoxName(p.displayName.text)
  );
  const rawBox = (boxJson.places ?? []).filter((p) => p.displayName?.text);

  const anchorLoc =
    rawPro[0]?.location ?? rawBox[0]?.location ?? null;

  const seenIds = new Set<string>();
  const combined: SupplyYard[] = [];

  const mapPlace = (place: GooglePlaceItem, category: YardCategory) => {
    const id = place.id || `${category}-${combined.length}`;
    if (seenIds.has(id)) return;
    seenIds.add(id);

    const name = place.displayName?.text || "Local Masonry Supply";
    let distanceMiles = "Near " + zip;
    if (
      anchorLoc?.latitude !== undefined &&
      anchorLoc?.longitude !== undefined &&
      place.location?.latitude !== undefined &&
      place.location?.longitude !== undefined
    ) {
      const dist = Math.max(
        0.8,
        haversineMiles(
          anchorLoc.latitude,
          anchorLoc.longitude,
          place.location.latitude,
          place.location.longitude
        )
      );
      distanceMiles = `~${dist.toFixed(1)} mi`;
    }

    combined.push({
      id,
      name,
      category,
      distanceMiles,
      address: place.formattedAddress || `ZIP ${zip} Service Area`,
      phone: place.nationalPhoneNumber || "Call via Google Maps listing",
      hours: summarizeHours(place.regularOpeningHours?.weekdayDescriptions),
      mapsUrl:
        place.googleMapsUri ||
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `${name} near ${zip}`
        )}`,
      stockNote:
        category === "PRO MASONRY / STUCCO YARD"
          ? "Best local source for 40–50 grit kiln-dried silica sand, Type S hydrated lime, and 94 lb White Type I/II Portland."
          : "Weekend DIY fallback; call Pro Desk ahead to confirm pure White Portland and fine silica/pool-filter sand grit.",
    });
  };

  for (const place of rawPro.slice(0, 3)) {
    mapPlace(place, "PRO MASONRY / STUCCO YARD");
  }
  for (const place of rawBox.slice(0, 2)) {
    mapPlace(place, "BIG BOX FALLBACK");
  }
  // Top up to 5 total yards if fewer big-box or pro yards returned
  for (const place of rawPro.slice(3)) {
    if (combined.length >= 5) break;
    mapPlace(place, "PRO MASONRY / STUCCO YARD");
  }

  return combined.length > 0 ? combined.slice(0, 5) : null;
}

function buildMockFallbackForZip(zip: string): {
  regionLabel: string;
  yards: SupplyYard[];
} {
  const prefix3 = zip.slice(0, 3);
  const matchedMetro = metrosData.find(
    (m) => m.centerZip === zip || m.zipPrefixes.includes(prefix3)
  );

  if (matchedMetro) {
    return {
      regionLabel: `${matchedMetro.city}, ${matchedMetro.state}`,
      yards: getYardsForMetro(matchedMetro as MetroRecord),
    };
  }

  // Regionalized realistic U.S. fallback directory keyed by first digit of ZIP
  const firstDigit = zip[0];
  const regionalProNames: Record<string, [string, string, string, string]> = {
    "0": [
      "Northeast Region",
      "New England Masonry & Stucco Supply",
      "White Cap Construction Supply — Regional Branch",
      "Atlantic Brick, Lime & Plaster Materials",
    ],
    "1": [
      "Mid-Atlantic / Tri-State",
      "Tri-State Masonry & Plastering Supply",
      "Kamco / White Cap Regional Building Materials",
      "Keystone Lime, Silica & Stone Yard",
    ],
    "2": [
      "Mid-Atlantic South",
      "Piedmont Masonry & Stucco Supply",
      "White Cap Construction Supply — Regional Yard",
      "Chesapeake Brick & Plaster Aggregate Co.",
    ],
    "3": [
      "Southeast Region",
      "Southern Stucco & Masonry Materials",
      "White Cap Construction Supply — Pro Branch",
      "Coastal Silica, Lime & Cement Supply",
    ],
    "4": [
      "Great Lakes / Ohio Valley",
      "Midwest Dolomitic Lime & Masonry Supply",
      "Reading / Richards Regional Building Materials",
      "White Cap Construction Supply — Industrial Branch",
    ],
    "5": [
      "Upper Midwest",
      "Northland Masonry & Stucco Supply",
      "Twin Cities / Heartland Aggregate & Plaster Yard",
      "White Cap Construction Supply — Regional Yard",
    ],
    "6": [
      "Central Plains / Illinois Basin",
      "Ottawa Silica & Prairie Masonry Supply",
      "Richards Building & Stucco Materials",
      "White Cap Construction Supply — Pro Yard",
    ],
    "7": [
      "South Central / Texas-Gulf",
      "Acme / Southwest Masonry & Stucco Supply",
      "Lone Star Plastering Sand & White Cement Yard",
      "White Cap Construction Supply — Regional Branch",
    ],
    "8": [
      "Mountain West",
      "Front Range / Desert Stucco & Masonry Supply",
      "Western Plastering Silica & Lime Yard",
      "White Cap Construction Supply — Mountain Branch",
    ],
    "9": [
      "West Coast",
      "Pacific Plastering & Stucco Supply",
      "Western Aggregate, Lime & White Cement Yard",
      "White Cap Construction Supply — West Coast Branch",
    ],
  };

  const [regionName, yard1, yard2, yard3] =
    regionalProNames[firstDigit] ?? regionalProNames["7"];

  return {
    regionLabel: `${regionName} (ZIP ${zip})`,
    yards: [
      {
        id: `mock-${zip}-1`,
        name: yard1,
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "3.2 mi",
        address: `Industrial Masonry Corridor · Near ZIP ${zip}`,
        phone: "See Google Maps listing for local counter phone",
        hours: "Mon–Fri 6:30 AM – 4:30 PM · Sat 7:00 AM – 12:00 PM",
        mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `masonry and stucco supply near ${zip}`
        )}`,
        stockNote:
          "Best selection of 40–50 grit kiln-dried silica sand, ASTM C207 Type S hydrated lime, and 94 lb White Type I/II Portland.",
      },
      {
        id: `mock-${zip}-2`,
        name: yard2,
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "4.8 mi",
        address: `Commercial Contractor Park · Near ZIP ${zip}`,
        phone: "See Google Maps listing for local counter phone",
        hours: "Mon–Fri 6:30 AM – 4:30 PM",
        mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `White Cap concrete masonry supply near ${zip}`
        )}`,
        stockNote:
          "Stocks #45/#50 graded industrial quartz sandbags, alkali-resistant mesh, and stainless steel finishing trowels.",
      },
      {
        id: `mock-${zip}-3`,
        name: yard3,
        category: "PRO MASONRY / STUCCO YARD",
        distanceMiles: "6.1 mi",
        address: `Aggregate & Concrete Supply District · Near ZIP ${zip}`,
        phone: "See Google Maps listing for local counter phone",
        hours: "Mon–Fri 7:00 AM – 4:00 PM",
        mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `concrete plaster masonry materials near ${zip}`
        )}`,
        stockNote:
          "Call before driving to confirm single-bag credit-card retail checkout on white Portland and fine plaster sand.",
      },
      {
        id: `mock-${zip}-4`,
        name: `The Home Depot Pro Desk — Serving ${zip}`,
        category: "BIG BOX FALLBACK",
        distanceMiles: "2.4 mi",
        address: `Nearest Retail Location · ZIP ${zip}`,
        phone: "Call local Pro Desk via Google Maps",
        hours: "Mon–Sat 6:00 AM – 10:00 PM · Sun 7:00 AM – 8:00 PM",
        mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `The Home Depot near ${zip}`
        )}`,
        stockNote:
          "Weekend DIY fallback; call Pro Desk directly to verify bay count on Type S Lime, pool-filter/fine silica sand, and pure White Portland.",
      },
      {
        id: `mock-${zip}-5`,
        name: `Lowe's Pro Supply Desk — Serving ${zip}`,
        category: "BIG BOX FALLBACK",
        distanceMiles: "3.9 mi",
        address: `Nearest Retail Location · ZIP ${zip}`,
        phone: "Call local Pro Desk via Google Maps",
        hours: "Mon–Sat 6:00 AM – 9:00 PM · Sun 8:00 AM – 8:00 PM",
        mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `Lowes near ${zip}`
        )}`,
        stockNote:
          "Open evenings & Sundays; verify bags are pure ASTM C150 cement (not pre-blended concrete or mortar mix).",
      },
    ],
  };
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const zip = (searchParams.get("zip") || "78701").trim();
  const rawSystem = searchParams.get("system") || "wet-room";
  const system: ProjectApplication =
    rawSystem === "countertop" ? "countertop" : "wet-room";
  const sqft = Number.parseInt(searchParams.get("sqft") || "120", 10) || 120;

  if (!/^\d{5}$/.test(zip)) {
    return NextResponse.json(
      { error: "Please enter a valid 5-digit U.S. ZIP code." },
      { status: 400 }
    );
  }

  const pickList = calculateLocalPickList(sqft, system);
  const now = Date.now();
  const cached = zipSupplyCache.get(zip);

  if (cached && cached.expiresAt > now) {
    return NextResponse.json(
      {
        zip,
        regionLabel: cached.regionLabel,
        source: cached.source,
        cachedThirtyDays: true,
        yards: cached.yards,
        pickList,
      },
      {
        headers: {
          "Cache-Control": `public, s-maxage=${THIRTY_DAYS_SECONDS}, stale-while-revalidate=86400`,
          "X-Calten-Zip-Cache": "HIT",
        },
      }
    );
  }

  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  let yards: SupplyYard[] | null = null;
  let source: "google_places_new" | "mock_fallback" = "mock_fallback";
  let regionLabel = `ZIP ${zip}`;

  if (apiKey) {
    try {
      yards = await fetchGooglePlacesNew(zip, apiKey);
      if (yards) {
        source = "google_places_new";
      }
    } catch {
      yards = null;
    }
  }

  if (!yards) {
    const fallback = buildMockFallbackForZip(zip);
    yards = fallback.yards;
    regionLabel = fallback.regionLabel;
    source = "mock_fallback";
  }

  zipSupplyCache.set(zip, {
    expiresAt: now + THIRTY_DAYS_MS,
    source,
    regionLabel,
    yards,
  });

  return NextResponse.json(
    {
      zip,
      regionLabel,
      source,
      cachedThirtyDays: false,
      yards,
      pickList,
    },
    {
      headers: {
        "Cache-Control": `public, s-maxage=${THIRTY_DAYS_SECONDS}, stale-while-revalidate=86400`,
        "X-Calten-Zip-Cache": "MISS",
      },
    }
  );
}
