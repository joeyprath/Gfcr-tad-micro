import metrosData from "../src/data/metros.json";
import { getYardsForMetro, type MetroRecord } from "../src/lib/metroYards";
import { calculateLocalPickList, type SupplyYard } from "../src/lib/supplyFinder";
import type { ProjectApplication } from "../src/config/products";

interface Env {
  ASSETS: { fetch: (req: Request) => Promise<Response> };
  YARD_VOTES?: {
    get: (key: string) => Promise<string | null>;
    put: (key: string, value: string) => Promise<void>;
  };
  GOOGLE_PLACES_API_KEY?: string;
  TRADE_WEBHOOK_URL?: string;
  RESEND_API_KEY?: string;
}

const memVotes = new Map<string, { diyYes: number; accountOnly: number }>();

async function handleYardVote(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }
  try {
    const body = (await request.json()) as {
      yardId?: string;
      vote?: "diy_yes" | "account_only";
    };
    if (!body.yardId || !body.vote) {
      return Response.json({ error: "Missing yardId or vote" }, { status: 400 });
    }

    let counts = memVotes.get(body.yardId) ?? { diyYes: 0, accountOnly: 0 };
    if (env.YARD_VOTES) {
      const stored = await env.YARD_VOTES.get(`vote:${body.yardId}`);
      if (stored) {
        try {
          counts = JSON.parse(stored) as { diyYes: number; accountOnly: number };
        } catch {
          // ignore parse error
        }
      }
    }

    if (body.vote === "diy_yes") counts.diyYes += 1;
    else counts.accountOnly += 1;

    memVotes.set(body.yardId, counts);
    if (env.YARD_VOTES) {
      await env.YARD_VOTES.put(`vote:${body.yardId}`, JSON.stringify(counts));
    }

    return Response.json({ ok: true, yardId: body.yardId, ...counts });
  } catch {
    return Response.json({ error: "Invalid payload" }, { status: 400 });
  }
}

const THIRTY_DAYS_SECONDS = 30 * 24 * 60 * 60;

async function handleSupplyHouses(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const zip = (url.searchParams.get("zip") || "78701").trim();
  const rawSystem = url.searchParams.get("system") || "wet-room";
  const system: ProjectApplication =
    rawSystem === "countertop" ? "countertop" : "wet-room";
  const sqft = Number.parseInt(url.searchParams.get("sqft") || "120", 10) || 120;

  if (!/^\d{5}$/.test(zip)) {
    return Response.json(
      { error: "Please enter a valid 5-digit U.S. ZIP code." },
      { status: 400 }
    );
  }

  const pickList = calculateLocalPickList(sqft, system);
  const prefix3 = zip.slice(0, 3);
  const matchedMetro = (metrosData as MetroRecord[]).find(
    (m) => m.centerZip === zip || m.zipPrefixes.includes(prefix3)
  );

  let yards: SupplyYard[] | null = null;
  let source: "google_places_new" | "mock_fallback" = "mock_fallback";
  const regionLabel = matchedMetro
    ? `${matchedMetro.city}, ${matchedMetro.state}`
    : `ZIP ${zip}`;

  // Optional live Google Places API (New) lookup when key is configured in Worker Secrets
  if (env.GOOGLE_PLACES_API_KEY?.trim()) {
    try {
      const endpoint = "https://places.googleapis.com/v1/places:searchText";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": env.GOOGLE_PLACES_API_KEY.trim(),
          "X-Goog-FieldMask":
            "places.id,places.displayName,places.formattedAddress,places.nationalPhoneNumber,places.regularOpeningHours.weekdayDescriptions,places.googleMapsUri",
        },
        body: JSON.stringify({
          textQuery: `masonry supply stucco supply concrete plaster materials near ${zip}`,
          maxResultCount: 5,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          places?: Array<{
            id?: string;
            displayName?: { text?: string };
            formattedAddress?: string;
            nationalPhoneNumber?: string;
            regularOpeningHours?: { weekdayDescriptions?: string[] };
            googleMapsUri?: string;
          }>;
        };
        if (data.places && data.places.length > 0) {
          source = "google_places_new";
          yards = data.places.map((p, idx) => {
            const name = p.displayName?.text || "Local Masonry Supply";
            const isBox = /home depot|lowe/i.test(name);
            return {
              id: p.id || `gp-${idx}`,
              name,
              category: isBox ? "BIG BOX FALLBACK" : "PRO MASONRY / STUCCO YARD",
              distanceMiles: `Near ${zip}`,
              address: p.formattedAddress || `ZIP ${zip}`,
              phone: p.nationalPhoneNumber || "Call via Google Maps",
              hours:
                p.regularOpeningHours?.weekdayDescriptions?.[0] ||
                "Mon–Fri 7:00 AM – 4:30 PM",
              mapsUrl:
                p.googleMapsUri ||
                `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${name} ${zip}`
                )}`,
              stockNote: isBox
                ? "Weekend DIY fallback; confirm fine silica sand and pure White Portland."
                : "Pro masonry/stucco source for 40–50 grit silica, Type S lime, and White Portland.",
            };
          });
        }
      }
    } catch {
      yards = null;
    }
  }

  if (!yards) {
    const fallbackMetro: MetroRecord = matchedMetro || {
      slug: `zip-${zip}`,
      city: `ZIP ${zip}`,
      state: "US",
      stateFull: "United States",
      centerZip: zip,
      zipPrefixes: [prefix3],
      proCorridor: "Local Industrial Masonry District",
      localBagEstimateRange: "$25 – $38",
      regionalNote: "",
    };
    yards = getYardsForMetro(fallbackMetro);
  }

  return Response.json(
    { zip, regionLabel, source, yards, pickList },
    {
      headers: {
        "Cache-Control": `public, s-maxage=${THIRTY_DAYS_SECONDS}, stale-while-revalidate=86400`,
      },
    }
  );
}

async function handleTrade(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }
  try {
    const body = (await request.json()) as {
      name?: string;
      businessType?: string;
      monthlySqFt?: string;
      email?: string;
    };
    if (!body.name || !body.email) {
      return Response.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    const hashSeed = body.email
      .trim()
      .toLowerCase()
      .split("")
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const referenceCode = `TRD-26-${String(100 + (hashSeed % 900))}`;

    const payload = {
      referenceCode,
      name: body.name.trim(),
      businessType: body.businessType || "Trade / Batch 01",
      monthlySqFt: body.monthlySqFt || "Unspecified",
      email: body.email.trim(),
      submittedAt: new Date().toISOString(),
    };

    if (env.TRADE_WEBHOOK_URL?.trim()) {
      await fetch(env.TRADE_WEBHOOK_URL.trim(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => {});
    }

    if (env.RESEND_API_KEY?.trim()) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.RESEND_API_KEY.trim()}`,
        },
        body: JSON.stringify({
          from: "Calten Products <trade@caltenproducts.com>",
          to: ["trade@caltenproducts.com"],
          reply_to: payload.email,
          subject: `[${referenceCode}] Calten Lead — ${payload.name}`,
          text: JSON.stringify(payload, null, 2),
        }),
      }).catch(() => {});
    }

    return Response.json({
      ok: true,
      referenceCode,
      discountTier: "25% Trade Account",
    });
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/supply-houses") {
      return handleSupplyHouses(request, env);
    }
    if (url.pathname === "/api/trade") {
      return handleTrade(request, env);
    }
    if (url.pathname === "/api/yard-vote") {
      return handleYardVote(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
