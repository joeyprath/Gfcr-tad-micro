import { BRAND } from "@/config/brand";
import {
  CALTEN_KITS,
  MINERAL_COLORS,
  SITE_URL,
  STANDALONE_PRODUCTS,
  buildStripeCheckoutUrl,
} from "@/config/products";

export interface FaqEntry {
  question: string;
  answer: string;
}

export const AEO_COMPARISON_FAQS: FaqEntry[] = [
  {
    question:
      "Is microcement waterproof enough for a walk-in shower without a membrane?",
    answer:
      "No. Mineral finishes are decorative architectural wear layers—not primary structural waterproofing. Walk-in showers and wet rooms require an ANSI A118.10 compliant waterproof membrane underneath (such as Schluter-KERDI, Laticrete Hydro Ban, or Custom RedGard) prior to rolling CALTEN 01 / PRIME and applying the polymer-modified mineral coats and 2K aliphatic polyurethane sealer.",
  },
  {
    question:
      "What is the difference between polymer-modified microcement and traditional Moroccan tadelakt?",
    answer:
      "Traditional tadelakt uses un-modified hydraulic Marrakech lime burnished with river stones and olive-oil black soap (forming hydrophobic calcium oleate soap crystals) at 4–7 mm thickness, requiring specialized artisan timing and semi-annual soap re-waxing. CALTEN System 01 pairs Type S lime, white Portland, and fine sand with German VAE redispersible polymers (flexible base + burnishable finish) and a commercial waterborne 2K matte aliphatic polyurethane sealer at 1.8–2.2 mm thickness—eliminating soap maintenance and substrate delamination.",
  },
  {
    question:
      "Can CALTEN microcement be applied directly over existing bathroom tile or laminate countertops?",
    answer:
      "Yes, provided the underlying substrate is dry, rigid, free of loose tiles, and properly waterproofed in wet zones. Degrease and scuff-abrade the existing glaze or laminate, roll CALTEN 01 / PRIME high-bond quartz contact primer, and embed 160 gsm alkali-resistant fiberglass mesh into the 02 / BASE coat to bridge grout joints without demolition.",
  },
  {
    question:
      "Why does CALTEN ship polymer concentrate pouches instead of pre-mixed 40 lb buckets?",
    answer:
      "Most microcement and tadelakt brands charge $15 to $25 per sq ft because they ship heavy bags of sand across the country or ocean and gate instructions behind $2,500 workshops. CALTEN ships lightweight heat-sealed polymer concentrate pouches (VAE RDP, HPMC cellulose ether, powder defoamer, and iron-oxide pigments), primer, mesh, and commercial 2K matte PU sealer while you buy ~$25 of local 40–50 grit sand, Type S lime, and white Portland—reducing total material cost to roughly $3.80–$5.30 per sq ft.",
  },
  {
    question:
      "How thick is a finished CALTEN mineral surface on walls, shower floors, and countertops?",
    answer:
      "A complete 4-step CALTEN assembly measures 1.8 mm to 2.2 mm (approx. 5/64 inch) across primer, two mesh-reinforced base passes, two fine finish passes, and two micro-roller coats of 2K matte polyurethane. Existing door clearances, plumbing valve trims, and cabinet overhangs rarely require modification.",
  },
  {
    question:
      "How do you clean and maintain 2K-sealed microcement compared to grouted tile or tadelakt?",
    answer:
      "Clean weekly with warm water and a mild pH-neutral soap (pH 6–8); avoid bleach, vinegar, acidic descalers, or abrasive scouring pads. Unlike tile, there are zero porous cement grout lines to scrub or re-seal annually, and unlike olive-soaped tadelakt, the non-yellowing 2K aliphatic polyurethane topcoat resists espresso, red wine, olive oil, and shampoo for 5–8 years before needing a light scuff-and-roll topcoat refresh.",
  },
  {
    question:
      "Will microcement crack if a wood subfloor flexes or structural joints move?",
    answer:
      "Embedded 160 gsm alkali-resistant fiberglass mesh and flexible VAE polymer (VINNAPAS 5044 N grade) bridge static tile grout lines and prevent shrinkage crazing, but no 2 mm mineral topping can span active structural framing movement. Subfloors must meet at least L/360 stiffness, backer board joints must be taped, and existing expansion or perimeter movement joints must be honored with flexible neutral-cure silicone.",
  },
  {
    question:
      "Do contractors or DIYers need a paid certification seminar to buy and install CALTEN?",
    answer:
      "No. CALTEN sells directly to homeowners, remodelers, tile setters, painters, and design-build crews without gatekeeping seminars. Every kit ships with step-by-step English and Spanish SOPs, exact gram/pound batch ratios, and open TDS/SDS documentation—and we always recommend troweling and sealing a 2×2 ft sample board with the $59 Sample Box (credited back on your first kit) before starting a full room.",
  },
];

/**
 * Generates Schema.org Product JSON-LD covering core kits + GFRC admixture pack.
 */
export function getProductJsonLd() {
  const coreSchemas = CALTEN_KITS.map((product) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${SITE_URL}/#product-${product.id}`,
    name: `${BRAND.name} ${product.name}`,
    sku: product.sku,
    mpn: product.sku,
    description: product.summary,
    category: "Architectural Mineral Finishes & Microcement Kits",
    brand: {
      "@type": "Brand",
      name: BRAND.name,
    },
    material:
      "VAE redispersible polymer concentrate, quartz contact primer, 160 gsm alkali-resistant mesh, iron-oxide pigments, waterborne 2K matte aliphatic polyurethane sealer",
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Coverage Area",
        value: `${product.coverageSqFt} sq ft`,
      },
      {
        "@type": "PropertyValue",
        name: "System Thickness",
        value: "1.8 - 2.2 mm",
      },
      {
        "@type": "PropertyValue",
        name: "Available Mineral Colors",
        value: MINERAL_COLORS.map((c) => c.name).join(", "),
      },
    ],
    offers: {
      "@type": "Offer",
      url: buildStripeCheckoutUrl(product.id, "chalk"),
      priceCurrency: "USD",
      price: product.priceUsd.toFixed(2),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: BRAND.fullName,
      },
    },
  }));

  const gfrcPack = STANDALONE_PRODUCTS[0];
  const gfrcSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${SITE_URL}/products#product-${gfrcPack.id}`,
    name: `${BRAND.name} ${gfrcPack.name}`,
    sku: gfrcPack.sku,
    mpn: gfrcPack.sku,
    description: gfrcPack.summary,
    category: "GFRC Concrete Admixtures & Architectural Casting",
    brand: { "@type": "Brand", name: BRAND.name },
    offers: {
      "@type": "Offer",
      url: buildStripeCheckoutUrl(gfrcPack.id),
      priceCurrency: "USD",
      price: gfrcPack.priceUsd.toFixed(2),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: BRAND.fullName },
    },
  };

  return [...coreSchemas, gfrcSchema];
}

/**
 * Generates Schema.org HowTo JSON-LD for the 4-Step CALTEN Microcement SOP.
 */
export function getHowToJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${SITE_URL}/specs#howto-calten-4-step-system`,
    name: "How to Mix and Apply CALTEN 4-Step Polymer-Modified Mineral Finish",
    description:
      "Step-by-step architectural SOP for priming tile/backer/laminate, embedding 160 gsm mesh in flexible VAE polymer base coat, applying burnished mineral finish coats, and sealing with 2K matte aliphatic polyurethane.",
    totalTime: "PT48H",
    estimatedCost: {
      "@type": "MonetaryAmount",
      currency: "USD",
      value: "570.00",
    },
    supply: [
      {
        "@type": "HowToSupply",
        name: "CALTEN Concentrate + Sealer Kit (System 01 Wet Room or System 02 Countertop)",
      },
      {
        "@type": "HowToSupply",
        name: "40-50 Grit Washed Fine Mason or Silica/Quartz Sand",
      },
      {
        "@type": "HowToSupply",
        name: "ASTM C207 Type S Hydrated Lime (System 01 Wet Rooms)",
      },
      {
        "@type": "HowToSupply",
        name: "ASTM C150 Type I/II White Portland Cement",
      },
    ],
    tool: [
      {
        "@type": "HowToTool",
        name: "Flexible Rounded-Corner Stainless Steel Finishing Trowel",
      },
      { "@type": "HowToTool", name: "Low-Speed Paddle Mixer (300-450 RPM)" },
      {
        "@type": "HowToTool",
        name: "Digital Kitchen / Jobsite Gram & Pound Scale",
      },
      { "@type": "HowToTool", name: "1/4 in Microfiber Sealer Roller" },
    ],
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "01 / PRIME — High-Bond Quartz Contact Primer",
        url: `${SITE_URL}/specs#step-01-prime`,
        text: "Confirm ANSI A118.10 waterproofing in showers. Degrease and scuff glossy tile or laminate, then roll one even coat of CALTEN Quartz Contact Primer and let dry 60–90 minutes until translucent and gritty.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "02 / BASE — Mesh-Reinforced Polymer Base Coat",
        url: `${SITE_URL}/specs#step-02-base`,
        text: "Dry-blend CALTEN Base Concentrate Pouch (flexible 5044 N RDP, HPMC, defoamer) into 10 lbs local sand/lime/Portland base, add clean water to peanut-butter consistency, slake 5 minutes, and trowel first pass embedding 160 gsm alkali-resistant fiberglass mesh. Apply second tight base pass once dry (3–4 hrs).",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "03 / FINISH — Pigmented Fine Mineral Coats",
        url: `${SITE_URL}/specs#step-03-finish`,
        text: "Blend CALTEN Finish Concentrate Pouch (burnishable 5010 N RDP, HPMC, defoamer, iron-oxide pigment) with local dry base and water. Apply two thin 0.35 mm passes 2–3 hours apart—troweling tight for a burnished stone sheen or brushing for quiet matte texture.",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "04 / SEAL — Waterborne 2K Matte Aliphatic Polyurethane",
        url: `${SITE_URL}/specs#step-04-seal`,
        text: "Once cured dry (<4% moisture), combine Part A urethane with pre-measured Part B aliphatic hardener, stir gently 2 minutes, let induct 5 minutes, and micro-roll two thin coats 3–4 hours apart. Cure 12 hours for foot traffic and 72 hours before direct shower water.",
      },
    ],
  };
}

/**
 * Generates Schema.org FAQPage JSON-LD for AI citation and Rich Results.
 */
export function getFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/compare/microcement-vs-tadelakt-vs-tile#faq`,
    mainEntity: AEO_COMPARISON_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
