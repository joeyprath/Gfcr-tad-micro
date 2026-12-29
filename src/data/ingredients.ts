import type { ProjectApplication } from "@/config/products";

export interface IngredientGuide {
  slug: string;
  materialName: string;
  shortName: string;
  astmSpec: string;
  typicalBagSize: string;
  typicalPriceRange: string;
  defaultSystem: ProjectApplication;
  headline: string;
  intro: string;
  whereToFind: string[];
  whatToAvoid: string[];
  counterScript: string;
  caltenBridgeTitle: string;
  caltenBridgeBody: string;
  caltenCtaLabel: string;
  caltenCtaHref: string;
  faqs: { question: string; answer: string }[];
}

export const INGREDIENT_GUIDES: IngredientGuide[] = [
  {
    slug: "white-portland-cement",
    materialName: "White Portland Cement",
    shortName: "White Portland",
    astmSpec: "ASTM C150 Type I or Type I/II White",
    typicalBagSize: "94 lb (or 92.6 lb) bag",
    typicalPriceRange: "$24 – $34 / bag",
    defaultSystem: "countertop",
    headline: "Where to Buy White Portland Cement Near You",
    intro:
      "Pure White Type I/II Portland cement is the structural backbone of light-toned microcement countertops, tadelakt-hybrid wet rooms, and architectural GFRC concrete—yet big-box stores rarely keep it in the main concrete aisle. Here is where to buy single retail bags locally and what to ask for at the counter.",
    whereToFind: [
      "Commercial masonry, brick, and stucco supply yards (Acme Brick, Mutual Materials, Rio Grande, Banner Supply, Elston Materials, local block yards) almost always stock 94 lb Lehigh, Cemex, or Federal White Type I/II Portland.",
      "Plastering and pool-marcite supply houses (SCP, PoolCorp, stucco distributors) carry pure white Portland year-round because pool plasterers use it daily.",
      "Home Depot & Lowe's Pro Desks in stucco-heavy states (CA, FL, TX, AZ) sometimes stock 92.6 lb white Portland—always call the Pro Desk to confirm bay count before driving.",
    ],
    whatToAvoid: [
      "Do NOT buy yellow-bag Quikrete Concrete Mix (contains coarse gravel).",
      "Do NOT buy Type N or Type S Masonry Mortar Cement (already pre-blended with gray lime/air-entrainers that weaken thin overlays and GFRC).",
      "Do NOT buy Rapid Set Cement All for standard microcement recipes (sets in 15 minutes and ruins trowel open time).",
      "Avoid gray Type I/II Portland if you are mixing Chalk, Raw Clay, or light Aged Olive—gray iron impurities muddy light earth tones.",
    ],
    counterScript:
      "Hi, I'm doing a thin architectural concrete/plaster project—do you stock pure White Type I or Type I/II Portland cement (ASTM C150, 94 lb bag) for single-bag card/cash retail?",
    caltenBridgeTitle: "Mixing microcement or casting GFRC with that white Portland?",
    caltenBridgeBody:
      "Buying white Portland locally saves $165+ in LTL pallet freight. Pair it with CALTEN System 02 (Countertop Concentrate) or System 03 (GFRC PCE + Metakaolin Admixture Pack) for 0.32 w/c fluidity, zero shrinkage cracks, and a dead-matte 2K polyurethane finish.",
    caltenCtaLabel: "Shop Countertop & GFRC Concentrates",
    caltenCtaHref: "/products",
    faqs: [
      {
        question: "Does Home Depot or Lowe's sell pure White Portland Cement?",
        answer:
          "Only selectively by region. Home Depot and Lowe's stores in Florida, Southern California, Texas, and Arizona frequently stock 92.6 lb bags of Cemex or Lehigh White Portland, while Northern and Midwest big-box stores usually stock only gray Portland or pre-mixed mortar. In most U.S. cities, a local masonry or stucco yard is faster and cheaper.",
      },
      {
        question: "Can I substitute gray Portland cement for white Portland?",
        answer:
          "Structurally yes—both meet ASTM C150—but visually gray Portland shifts light shades like Chalk and Raw Clay toward cool dark gray. Only substitute gray Portland if you are intentionally mixing deep charcoal tones like Basalt.",
      },
      {
        question: "How long does an opened 94 lb bag of white Portland stay good?",
        answer:
          "If you immediately transfer leftover dry cement into a gasketed 5-gallon bucket with a Gamma Seal lid (away from damp garage floors), it stays fresh and lump-free for 6 to 12 months.",
      },
    ],
  },
  {
    slug: "silica-sand",
    materialName: "40–50 Grit Kiln-Dried Silica & Quartz Sand",
    shortName: "Fine Silica Sand",
    astmSpec: "40–50 Mesh (#30/#50/#60) Washed Kiln-Dried Silica",
    typicalBagSize: "50 lb bag",
    typicalPriceRange: "$7 – $14 / bag",
    defaultSystem: "wet-room",
    headline: "Where to Buy 40–50 Grit Fine Silica Sand Near You",
    intro:
      "The difference between buttery, glass-smooth microcement and a gritty, dragging mess comes down to sand gradation. Coarse concrete sand tears a 2 mm coat apart, and play sand is full of clay silt that ruins polymer bond. Here is where to buy clean 40–50 grit kiln-dried silica locally.",
    whereToFind: [
      "Masonry, stucco, and plastering yards carry graded #30, #45, #50, and #60 kiln-dried silica sand (e.g., US Silica / Ottawa Silica / Fairmount Santrol) in 50 lb bags.",
      "Industrial sandblasting & concrete supply branches (White Cap, Grainger, local abrasive suppliers) stock ultra-clean #40/#50 quartz blasting media in 50 lb sacks.",
      "Pool supply stores and big-box pool aisles carry #20/#30/#40 washed silica pool filter sand—check the bag mesh size (finer 40–50 grit is ideal for finish coats; #30 works well for base coats).",
    ],
    whatToAvoid: [
      "Do NOT buy play sand (contains unwashed clay, organic silt, and inconsistent pebbles that weaken cement hydration).",
      "Do NOT buy polymeric paver jointing sand (contains dry binding waxes that cause fisheyes and delamination under 2K polyurethane sealers).",
      "Do NOT buy coarse ASTM C33 concrete sand (contains 1/8 in grit that drags grooves across a 0.6 mm trowel pass).",
    ],
    counterScript:
      "Hi, I need 2 bags of washed, kiln-dried 40 to 50 grit fine silica sand (or ultra-fine plaster/stucco sand) for a thin decorative overlay—do you sell single 50 lb bags over the counter?",
    caltenBridgeTitle: "Pair local $8 silica sand with German VAE polymer concentrates.",
    caltenBridgeBody:
      "Most microcement companies charge $15–$22/sq ft because they ship heavy buckets of sand across the ocean. Pick up two 50 lb bags locally and mix them with a CALTEN Wet Room or Countertop Kit to drop total material cost under $4/sq ft.",
    caltenCtaLabel: "Size Your Kit & Bag Count",
    caltenCtaHref: "/calculator",
    faqs: [
      {
        question: "Can I use pool filter sand for microcement or GFRC?",
        answer:
          "Clean, kiln-dried silica pool filter sand (#20–#30 mesh) works well for GFRC backer coats and microcement 02 / BASE coats, though it is slightly coarser than ideal for a tight 0.35 mm finish coat. For the smoothest finish pass, ask a stucco or abrasive yard for #50 or #60 mesh silica sand (or screen dry fine mason sand through a window-screen mesh).",
      },
      {
        question: "Is there a low-silica alternative to quartz sand for countertops?",
        answer:
          "Yes. If you want a near-zero crystalline silica workflow (such as in California following the December 2026 engineered-stone rules), ask your plaster or stone-flour supplier for graded 40–60 mesh crushed white marble / calcium carbonate aggregate (CaCO₃).",
      },
      {
        question: "How many 50 lb bags of sand do I need for a 150 sq ft shower?",
        answer:
          "With a 15% jobsite waste allowance, a 150 sq ft CALTEN Wet Room Kit uses roughly 90 lbs of fine sand—so two 50 lb bags (~$16–$20 total) cover the entire shower with spare sand left over.",
      },
    ],
  },
  {
    slug: "type-s-hydrated-lime",
    materialName: "Type S Hydrated Dolomitic Lime",
    shortName: "Type S Lime",
    astmSpec: "ASTM C207 Type S Hydrated Lime",
    typicalBagSize: "50 lb bag",
    typicalPriceRange: "$9 – $15 / bag",
    defaultSystem: "wet-room",
    headline: "Where to Buy Type S Hydrated Lime (ASTM C207) Near You",
    intro:
      "Type S hydrated dolomitic lime gives wet-room mineral plaster its buttery trowel hang, organic cloud-like movement, and breathable tadelakt-hybrid warmth. Unlike agricultural garden lime, Type S is pressure-hydrated for immediate plasticity with zero popping.",
    whereToFind: [
      "Virtually every commercial masonry, brick, and stucco supply yard stocks 50 lb bags of Western Miracle Lime, Graymont, Carmeuse, or Lhoist Type S Hydrated Lime.",
      "Most Home Depot and Lowe's stores carry 50 lb Type S Hydrated Mason's Lime in the concrete/masonry aisle (typically $10–$14 per bag).",
      "Regional farm & ranch supply stores occasionally carry hydrated lime, but verify the bag explicitly prints 'ASTM C207 Type S' on the front.",
    ],
    whatToAvoid: [
      "Do NOT buy pulverized agricultural/garden limestone (calcium carbonate CaCO₃—inert chalk powder that has zero hydraulic/pozzolanic binding plasticity).",
      "Do NOT buy quicklime (unslaked calcium oxide CaO—violently exothermic and hazardous when mixed with water).",
      "Avoid Type N hydrated lime unless slaked in water for 24+ hours prior to use; Type S is pre-pressure-hydrated and ready immediately.",
    ],
    counterScript:
      "Hi, do you have 50 lb bags of ASTM C207 Type S Hydrated Masonry Lime in stock for retail pickup today?",
    caltenBridgeTitle: "Traditional lime feel, modernized for U.S. showers.",
    caltenBridgeBody:
      "Pure lime tadelakt cracks over wood-framed walls and needs olive-oil re-soaping twice a year. CALTEN System 01 blends local Type S lime with flexible German VAE polymers and a dead-matte 2K aliphatic polyurethane topcoat.",
    caltenCtaLabel: "Read Tadelakt vs. Microcement Chemistry",
    caltenCtaHref: "/learn",
    faqs: [
      {
        question: "What is the difference between Type S lime and garden lime?",
        answer:
          "Garden lime is simply ground raw limestone rock (calcium carbonate) used to raise soil pH; it has zero binding plasticity. Type S Hydrated Lime (ASTM C207) has been kiln-calcined and pressure-slaked into fine calcium/magnesium hydroxide powder that gives plaster its creamy workability and carbonation strength.",
      },
      {
        question: "How much Type S lime do I need for a shower?",
        answer:
          "A single 50 lb bag (~$11) is more than enough for an entire 150 sq ft CALTEN Wet Room Kit (which uses roughly 32 lbs across all base and finish passes).",
      },
    ],
  },
  {
    slug: "alkali-resistant-glass-fiber",
    materialName: "Alkali-Resistant (AR) Glass Fiber for GFRC",
    shortName: "AR Glass Fiber",
    astmSpec: "ASTM C1666 High-Zirconia (≥16% ZrO₂) Chopped Strands",
    typicalBagSize: "5 lb bag (3/4 in strands)",
    typicalPriceRange: "$35 – $48 / 5 lb bag",
    defaultSystem: "countertop",
    headline: "Where to Buy Alkali-Resistant (AR) Glass Fiber for GFRC",
    intro:
      "You cannot buy true GFRC chopped glass fibers at Home Depot or Lowe's—standard fiberglass cloth or polypropylene crack fibers will either dissolve in pH 13 Portland cement or fail to carry structural countertop flex. Here is what to look for and how to source it fast.",
    whereToFind: [
      "Order directly by parcel in 5 lb bags from CALTEN ($39 retail / $29.25 trade) with zero minimum order or specialty concrete dealer gatekeeping.",
      "Specialty decorative concrete distributors in major metros occasionally stock Nippon Electric Glass (NEG) or Owens Corning Anti-Crak HP 3/4 in AR fibers—call ahead because most sell only 40–44 lb commercial cartons.",
      "Combine local sand + white Portland from the yard locator below with parcel-shipped CALTEN System 03 GFRC Admixture Pack + 5 lb AR Glass Fibers.",
    ],
    whatToAvoid: [
      "Do NOT substitute fiberglass boat-repair chopped strand mat (E-glass dissolves and embrittles inside alkaline pH 13 Portland cement within months).",
      "Do NOT substitute 1/2 in white polypropylene 'micro-fibers' from big-box concrete aisles (they reduce plastic shrinkage only; they provide zero structural flexural strength for 3/4 in cast countertops).",
    ],
    counterScript:
      "Hi, do you stock ASTM C1666 high-zirconia (16%+ ZrO2) 3/4-inch Alkali-Resistant chopped glass fibers for GFRC in small 5 lb quantities, or only full 44 lb boxes?",
    caltenBridgeTitle: "Order 5 lb AR Glass Fiber bags & System 03 GFRC packs direct.",
    caltenBridgeBody:
      "Skip 44 lb commercial minimums. CALTEN ships 5 lb bags of 3/4 in high-zirconia AR glass fibers ($39) and System 03 PCE + Metakaolin Admixture Packs ($165) via UPS Ground.",
    caltenCtaLabel: "Open GFRC Mix Calculator",
    caltenCtaHref: "/gfrc-calculator",
    faqs: [
      {
        question: "Why does regular fiberglass fail inside concrete countertops?",
        answer:
          "Wet Portland cement pore water sits at pH 12.5–13.5, which chemically etches ordinary E-glass silica strands until they snap. True GFRC AR glass fibers contain at least 16% zirconium dioxide (ZrO₂), forming an alkali-proof shield that preserves flexural strength for decades.",
      },
      {
        question: "How much AR glass fiber do I need for a concrete vanity or island?",
        answer:
          "Standard architectural GFRC backer coats use 3% to 5% AR glass fiber by total backer batch weight. A 72×24 in double vanity typically uses roughly 4 to 5 lbs of 3/4 in chopped strands—use our free GFRC Calculator to weigh out your exact mold.",
      },
    ],
  },
];
