export interface TroubleshootingGuide {
  slug: string;
  kicker: string;
  title: string;
  summary: string;
  tldr: string;
  sections: {
    heading: string;
    body: string;
    bullets?: string[];
  }[];
  faqs: { question: string; answer: string }[];
  ctaLabel: string;
  ctaHref: string;
}

export const TROUBLESHOOTING_GUIDES: TroubleshootingGuide[] = [
  {
    slug: "why-microcement-cracks-over-tile",
    kicker: "Troubleshooting · Over-Tile",
    title: "Why Microcement Cracks Over Ceramic Tile (And How to Stop It)",
    summary:
      "The four root causes of hairline cracking and grout-line ghosting when installing microcement over existing ceramic or porcelain tile—and the exact prep sequence that prevents them.",
    tldr: "Microcement cracks over tile for four reasons: skipping 160 gsm alkali-resistant mesh, troweling over loose/hollow tiles, failing to flush-fill recessed grout joints first, or laying a rigid 2 mm mineral topping over a wood subfloor that flexes past L/360.",
    sections: [
      {
        heading: "1. Grout-joint differential shrinkage (the #1 cause)",
        body: "When you trowel a single base pass directly over 1/4-inch recessed grout lines, the mortar sits 4 mm deep inside the grout groove and 0.6 mm thin over the tile face. The thicker channel dries slower and shrinks more, telegraphing a faint hairline grid straight through your finish coats.",
        bullets: [
          "Fix: Flush-skim deep grout joints flat with polymer thinset or base coat on Day 1 and let cure firm.",
          "Embed continuous 160 gsm ZrO₂ alkali-resistant fiberglass mesh into Base Pass 1 across every tile joint.",
        ],
      },
      {
        heading: "2. Hollow tiles & silicone residue at corners",
        body: "Even one slightly debonded floor or wall tile rocks microscopically under foot traffic or thermal expansion, snapping a 2 mm veneer above it. Likewise, leftover bath silicone caulk acts as a bond breaker.",
        bullets: [
          "Tap-test every single tile with a metal margin trowel handle; reset or epoxy-fill any hollow sound.",
          "Razor-scrape 100% of old silicone out of inside corners and wipe with denatured alcohol before priming.",
        ],
      },
      {
        heading: "3. Glossy porcelain glaze without mechanical tooth",
        body: "Modern rectified porcelain has <0.5% water absorption. Rolling cheap latex primer on shiny glaze creates a skin that peels like sunburned skin once hot shower steam hits it.",
        bullets: [
          "Degrease soap oils, diamond-scuff the glaze with 60-grit abrasive, vacuum clean, and roll undiluted quartz contact primer (01 / PRIME).",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I install microcement over bathroom tile without fiberglass mesh?",
        answer:
          "No. Even over hairline 1/16 in grout lines, thermal expansion differences between ceramic tile and cementitious grout will eventually telegraph through an un-meshed 2 mm mineral finish. Continuous 160 gsm alkali-resistant fiberglass mesh embedded in Base Pass 1 is mandatory.",
      },
      {
        question: "How do you repair a hairline crack in sealed microcement?",
        answer:
          "Lightly diamond-open the crack, scuff the surrounding 2K sealer with 180-grit, flush-fill with pigmented Finish mix, sand feather-flat at 220-grit, and re-roll 2K matte polyurethane from corner to corner across the full wall plane so the repair blends invisibly.",
      },
    ],
    ctaLabel: "Read the Ceramic Tile Prep Playbook",
    ctaHref: "/over/ceramic-tile",
  },
  {
    slug: "fix-pinholes-in-gfrc-face-coat",
    kicker: "Troubleshooting · Cast GFRC",
    title: "How to Eliminate Pinholes & Bug Holes in GFRC Countertop Face Coats",
    summary:
      "Why air bubbles trap against melamine molds during architectural GFRC casting—and how PCE dosing, powder defoamers, mold wax technique, and misting eliminate bug holes.",
    tldr: "Bug holes in GFRC countertops happen when trapped air cannot escape a stiff face coat against a slick melamine form. Drop water/cement ratio to 0.32 with PCE superplasticizer, include 0.15% powder defoamer, wax lightly, and brush or hopper-mist a 3 mm face coat before packing the fiber backer.",
    sections: [
      {
        heading: "1. Mixing too fast whips micro-air into the face coat",
        body: "Running a high-RPM drill paddle pulls air vortices straight into viscous polymer-modified slurry. Without a powder defoamer (like Agitan P803), those micro-bubbles migrate to the glossy melamine mold face and cure as cratered pinholes.",
        bullets: [
          "Mix face coat at 350–450 RPM maximum with a low-shear paddle, then let the bucket sit 2 minutes and tap the bucket rim to pop surface bubbles.",
          "Include 0.15% powder defoamer (built into CALTEN System 03 GFRC Admixture Packs).",
        ],
      },
      {
        heading: "2. Over-waxing the melamine mold causes surface tension beads",
        body: "Heavy paste wax or silicone spray forces wet cement paste to bead away from the form, trapping flat air lenses across your show surface.",
        bullets: [
          "Wipe melamine clean with denatured alcohol, apply one micro-thin coat of hard carnauba mold wax, and buff completely dry.",
        ],
      },
      {
        heading: "3. Face coat thickness & compaction",
        body: "Pouring the fiber backer too hard knocks air down to the face. Spray or brush an even 3 mm un-fibered face coat, wait until it reaches soft cream-cheese tack (~15–20 min), then hand-pack the AR-glass-fiber backer gently and roll with a ribbed GFRC compaction roller.",
      },
    ],
    faqs: [
      {
        question: "What water-to-cement ratio prevents pinholes in GFRC face coats?",
        answer:
          "Target 0.31 to 0.34 water-to-cement ratio using a Polycarboxylate Ether (PCE) high-range water reducer. That produces a fluid, self-leveling cream that releases air effortlessly without excess bleed water that weakens the top skin.",
      },
      {
        question: "How do you slurry-fill leftover pinholes after demolding GFRC?",
        answer:
          "After light 200-grit wet diamond honing, rub a matching pigmented cement + polymer + metakaolin slurry across the damp slab with a rubber grout float, wipe tight, cure 24 hours, and re-polish lightly at 400-grit before applying 2K matte polyurethane.",
      },
    ],
    ctaLabel: "Open the GFRC Mix Calculator",
    ctaHref: "/gfrc-calculator",
  },
  {
    slug: "2k-sealer-turning-white-in-shower",
    kicker: "Troubleshooting · Wet-Room Sealing",
    title: "Why 2K Matte Microcement Sealer Turns Milky White in Showers",
    summary:
      "The exact chemistry behind cloudy white blushing in waterborne 2K matte polyurethane topcoats—and how moisture testing and thin cross-rolling prevent it permanently.",
    tldr: "Waterborne 2K matte polyurethane turns milky white for three reasons: rolling it over a damp mineral surface (>4% moisture), letting sealer puddle thick in shower corners or drains, or exposing the shower to hot water before the 72-hour full cross-link cure.",
    sections: [
      {
        heading: "1. Sealing before the mineral layers are bone-dry",
        body: "Microcement feels dry to the touch in 3 hours, but residual hydration moisture stays deep in the base coats for 12–24 hours (longer in cool, humid bathrooms). Trapping moisture under a 2K aliphatic film forces white osmotic blushing.",
        bullets: [
          "Always verify <4% moisture with a pinless moisture meter before opening Part B hardener.",
          "Run a dehumidifier or box fan overnight between Finish Pass 2 and Sealer Coat 1.",
        ],
      },
      {
        heading: "2. Puddling dead-matte silica matting agent in corners",
        body: "Dead-matte (<8 GU) urethanes use microscopic silica matting spheres to scatter light. When sealer pools thick in niches, benches, or inside corners, those matting particles pile up white.",
        bullets: [
          "Use a 1/4 in lint-free microfiber roller, load lightly, and immediately back-roll corners dry.",
          "Apply two thin coats 3–4 hours apart instead of one heavy coat.",
        ],
      },
      {
        heading: "3. Respecting the 90-minute pot life & 72-hour wet cure",
        body: "Once Part B aliphatic hardener is stirred into Part A, chemical cross-linking begins immediately. Rolling stale sealer past 90 minutes leaves chalky streaks, and turning on a hot shower at 24 hours swells the uncured film.",
      },
    ],
    faqs: [
      {
        question: "How do I fix a white cloudy spot in 2K polyurethane shower sealer?",
        answer:
          "If blushing is mild from early shower humidity, dry the shower completely with warm airflow for 48 hours—minor moisture haze sometimes clears as cross-linking finishes. If sealer puddled thick and cured milky, wet-sand the affected plane smoothly with 320–400 grit until the white haze is removed, dry completely, and roll one ultra-thin fresh coat of 2K matte PU across the entire wall.",
      },
      {
        question: "How long after sealing can I use a microcement shower?",
        answer:
          "Light sock-foot traffic is safe after 12 hours at 70°F, but wait a full 72 hours (96 hours in cool 55°F rooms) before exposing the shower to hot water, steam, soap, or shampoo.",
      },
    ],
    ctaLabel: "View Full Open-Time & Cure Table",
    ctaHref: "/specs#open-time-table",
  },
  {
    slug: "topciment-trinic-buddy-rhodes-alternatives",
    kicker: "Comparison · Market Guide",
    title: "Topciment, Trinic & Buddy Rhodes Alternatives in the USA (No $2,500 Seminar)",
    summary:
      "An honest breakdown of why American remodelers, painters, and concrete shops look for simpler alternatives to European microcement gatekeepers and old-school GFRC suppliers.",
    tldr: "European microcement brands ship heavy buckets of sand across the Atlantic and often gate access behind $1,500–$2,500 seminars; legacy GFRC suppliers skew toward shop-only concrete nerds or opaque proprietary bags. CALTEN ships lightweight German polymer concentrates, GFRC PCE/metakaolin packs, and commercial 2K matte sealers directly—paired with ~$25 of local sand, lime, and white Portland.",
    sections: [
      {
        heading: "Why European ready-mix microcement costs $15–$22/sq ft",
        body: "Brands like Topciment, Microtopping, and boutique Italian plasters make great finishes—but 75% of what sits inside their 40 lb pails is ordinary silica sand, limestone flour, and cement. Paying ocean freight and LTL trucking on sand pushes a single shower over $1,800 in materials alone, before mandatory dealer training.",
      },
      {
        heading: "Where Trinic and Buddy Rhodes fit—and where they leave a gap",
        body: "Buddy Rhodes helped invent artisanal cast concrete countertops in America, and Trinic pushed modern high-performance GFRC admixtures forward. Both earned their reputations among dedicated concrete fabrication shops—but if you are a design-build remodeler, tile setter, painter, or architect who just wants four timeless earth tones, clear English/Spanish SOPs, and both microcement overlays and GFRC under one clean roof, the market has been unnecessarily complicated.",
      },
      {
        heading: "How the CALTEN concentrate model works",
        body: "We ship only the high-precision chemistry you cannot buy locally: German VAE redispersible polymers, PCE superplasticizers, metakaolin pozzolans, 160 gsm AR mesh, 3/4 in zirconia glass fibers, pre-weighed mineral oxides, and commercial waterborne 2K matte polyurethane. You grab ~$25 of sand, Type S lime, or white Portland at any local masonry yard using our 250-city Supply Finder.",
      },
    ],
    faqs: [
      {
        question: "Do I need certification to buy CALTEN microcement or GFRC admixtures?",
        answer:
          "No. Everything—from the $59 Sample Box to 150 sq ft Wet Room Kits, System 03 GFRC Admixture Packs, and 25% Trade Pricing—is open to homeowners, tile setters, painters, plasterers, and design studios with zero paid seminar requirement.",
      },
      {
        question: "How much does CALTEN save compared to imported European microcement?",
        answer:
          "A 150 sq ft CALTEN Wet Room Kit ($545) plus ~$25 of local sand, lime, and white Portland totals ~$570 (~$3.80/sq ft)—roughly 65%–75% less than imported European microcement buckets plus LTL freight ($1,800–$2,600 for the same shower).",
      },
    ],
    ctaLabel: "Order the $59 Sample Box (Credited)",
    ctaHref: "/order?sku=sample-box",
  },
  {
    slug: "microcement-cost-per-square-foot-usa",
    kicker: "Pricing · 2026 USA Breakdown",
    title: "Microcement Cost Per Square Foot in the USA (2026 DIY vs. Pro Guide)",
    summary:
      "Real 2026 U.S. material and installed labor costs for microcement walk-in showers, bathroom floors, and kitchen countertops—comparing concentrate kits, pre-mixed European buckets, and porcelain tile.",
    tldr: "In the USA in 2026, DIY microcement materials cost $3.80–$5.30/sq ft using a U.S. polymer concentrate kit (like CALTEN + ~$25 local sand/lime/Portland), compared to $12–$22/sq ft for imported ready-mix European buckets. Professionally installed microcement averages $28–$55/sq ft (versus $35–$65/sq ft for tile plus demolition).",
    sections: [
      {
        heading: "1. Real project totals: Vanity, Walk-In Shower & Full Wet Room",
        body: "Material pricing varies wildly depending on whether you pay freight on heavy sand buckets or source dry aggregate locally. Here is what complete materials actually cost across three common U.S. projects:",
        bullets: [
          "50 sq ft Kitchen Countertop or Double Vanity: $245 CALTEN Kit + ~$18 local silica sand & white Portland = ~$263 total ($5.26/sq ft) vs. $750–$1,100 imported ready-mix or $3,500–$6,000 new stone slabs.",
          "135 sq ft Walk-In Shower (3 Walls + Curb): $545 CALTEN Wet Room Kit + ~$25 local sand, Type S lime & white Portland = ~$570 total ($4.22/sq ft) vs. $2,100–$2,800 imported European buckets.",
          "260 sq ft Full Primary Wet Room (Walls + Floor): 2× CALTEN Wet Room Kits ($1,090 retail / $817.50 Trade) + ~$50 local aggregate = ~$1,140 total ($4.38/sq ft DIY; ~$3.34/sq ft Trade).",
        ],
      },
      {
        heading: "2. What professional installers charge in U.S. metros",
        body: "Tile setters, plasterers, and design-build crews typically bill $35 to $55 per square foot installed for residential showers and countertops (higher in NYC, SF, and LA). Even at $45/sq ft installed, going over existing sound tile saves $1,500–$3,500 in jackhammer demolition, dumpster rental, and plumbing re-roughing.",
      },
      {
        heading: "3. Hidden costs to budget honestly",
        body: "Never forget substrate prep and waterproofing in your budget. If your shower is down to studs, budget $250–$450 for cement/foam backer board plus an ANSI A118.10 waterproof membrane (Kerdi, GoBoard, Hydro Ban, or RedGard), ~$45 for a flexible rounded stainless trowel, and ~$35 for sandpaper, rollers, and a NIOSH N95/P100 mask.",
      },
    ],
    faqs: [
      {
        question: "Is microcement cheaper than porcelain tile in a shower?",
        answer:
          "Yes—especially when renovating over existing sound tile. Complete CALTEN concentrate materials run ~$3.80–$4.50/sq ft compared to $12–$24/sq ft for quality large-format porcelain tile, thinset, grout, and Schluter trim profiles, while eliminating tear-out demolition labor.",
      },
      {
        question: "Why do some European microcement quotes hit $20+ per sq ft just for materials?",
        answer:
          "Imported brands ship 100–160 lbs of common sand and cement per bathroom across the ocean in plastic pails via LTL pallet freight, then layer distributor markups on top. Buying standard ASTM sand, lime, and white Portland two miles from your jobsite cuts 65%–75% off material cost.",
      },
    ],
    ctaLabel: "Run Your Exact Square Footage in the Calculator",
    ctaHref: "/calculator",
  },
  {
    slug: "stop-color-streaking-shooting-stars-microcement",
    kicker: "Troubleshooting · Pigment & Mixing",
    title: "How to Stop Color Streaking ('Shooting Stars') in Microcement & GFRC",
    summary:
      "Why dry iron-oxide pigments leave dark streaks ('shooting stars') across microcement walls and concrete countertops—and the 60-second dispersion fix that guarantees even tone.",
    tldr: "Color streaks ('shooting stars') happen when clumps of dry iron-oxide pigment aren't broken up before troweling—so the stainless steel trowel smears raw pigment streaks across the wall. Always dry-whisk pre-weighed pigment into your dry powder for 60 seconds (or pre-disperse pigment in your mix water first) and never add raw pigment to wet mortar.",
    sections: [
      {
        heading: "1. What causes 'shooting stars' in powder-mixed microcement?",
        body: "Synthetic iron and chromium oxides are ultra-fine electrostatic powders that naturally cling into microscopic BBs inside shipping bags. When applicators dump a color pack straight into a wet bucket (a common complaint with bulk powder micro-toppings), the paddle never shears those micro-clumps—until your steel trowel crushes them into dark comet streaks across Finish Pass 2.",
      },
      {
        heading: "2. The two foolproof dispersion methods",
        body: "Eliminate pigment streaking permanently by choosing one of these two shop rules before your trowel ever touches the wall:",
        bullets: [
          "Method A (Dry-Whisk Pre-Blend): Empty your batch-weighed CALTEN pigment/concentrate pouch into your dry sand/lime/Portland and whisk thoroughly with a dry paddle for 60 full seconds BEFORE adding a drop of water.",
          "Method B (Water-First Slurry): For liquid or loose mineral oxides, spin the pigment into your measured cool mix water at 450 RPM for 45 seconds first, then slowly sift dry powder into the tinted water.",
          "Always let the mixed bucket slake 5 minutes, then remix 30 seconds—this dissolves any remaining dry pockets.",
        ],
      },
      {
        heading: "3. Watch out for dark steel burnish marks on light shades",
        body: "Sometimes streaks aren't pigment clumps—they are metal transfer from a stiff carbon-steel drywall knife scraping quartz sand on Chalk or Raw Clay. Always use a flexible, rounded-corner stainless steel finishing trowel (0.5 mm blade) on finish coats.",
      },
    ],
    faqs: [
      {
        question: "Can you fix color streaks after the finish coat has dried?",
        answer:
          "Yes, as long as you haven't rolled the 2K polyurethane sealer yet. Lightly sand the streaked zone with 150-grit, vacuum dust clean, and apply one ultra-thin (0.3 mm) properly dispersed Finish coat across the full wall plane from corner to corner.",
      },
      {
        question: "Why does CALTEN pre-weigh pigment per 10 lb batch?",
        answer:
          "Eyeballing pigment scoops between buckets guarantees color shifts from wall to wall. Every CALTEN kit ships batch-weighed mineral oxide pouches matched to exact 10 lb dry local bases so Batch 1 matches Batch 6.",
      },
    ],
    ctaLabel: "Read the Full Bilingual Mixing SOP",
    ctaHref: "/specs",
  },
];
