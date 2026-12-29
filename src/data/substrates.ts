import type { ProjectApplication } from "@/config/products";

export type SubstrateVerdict = "APPROVED" | "CONDITIONAL" | "NOT RECOMMENDED";

export interface SubstratePlaybook {
  slug: string;
  name: string;
  shortTitle: string;
  verdict: SubstrateVerdict;
  verdictSummary: string;
  recommendedSystem: ProjectApplication;
  recommendedSystemLabel: string;
  bondMechanism: string;
  waterproofingMandate: string;
  meshRequirement: string;
  nominalBuildMm: string;
  prepSequence: {
    stepCode: string;
    title: string;
    detail: string;
  }[];
  failureRisks: {
    risk: string;
    consequence: string;
    prevention: string;
  }[];
}

export const SUBSTRATE_PLAYBOOKS: SubstratePlaybook[] = [
  {
    slug: "ceramic-tile",
    name: "Existing Ceramic & Porcelain Tile",
    shortTitle: "Microcement Over Ceramic Tile",
    verdict: "APPROVED",
    verdictSummary:
      "Ideal zero-demolition substrate when tiles are solidly bonded to a rigid backer. Requires mechanical glaze abrasion, undiluted quartz contact primer, and full-surface 160 gsm fiberglass mesh to prevent grout-line telegraphing.",
    recommendedSystem: "wet-room",
    recommendedSystemLabel: "System 01 (Wet Rooms) or System 02 (Floors/Counters)",
    bondMechanism: "60-grit diamond scratch + CALTEN 01 / PRIME silica bridge",
    waterproofingMandate:
      "In showers, verify intact waterproofing behind tile—or roll 2 coats liquid ANSI A118.10 membrane (Hydro Ban / RedGard) over abraded tile prior to 01 / PRIME.",
    meshRequirement: "Mandatory 100% coverage 160 gsm Alkali-Resistant Mesh",
    nominalBuildMm: "2.0 – 2.4 mm over tile face",
    prepSequence: [
      {
        stepCode: "01 / SOUNDNESS",
        title: "Tap-Test Every Tile & Excavate Loose Caulk",
        detail:
          "Tap across the assembly with a steel margin trowel handle. Remove and thinset-patch any hollow or rocking tiles, and razor out 100% of old silicone caulk at corners (nothing bonds to silicone).",
      },
      {
        stepCode: "02 / ABRADE",
        title: "Degrease & Diamond-Scuff the Ceramic Glaze",
        detail:
          "Scrub soap film and body oils with alkaline tile degreaser, rinse clean, and abrade the glossy glaze using a 60-grit diamond cup wheel or silicon-carbide pad attached to a HEPA shop vac.",
      },
      {
        stepCode: "03 / FLUSH-FILL",
        title: "Flush-Skim Deep Grout Joints (>2 mm Recessed)",
        detail:
          "If wide 1/4 in grout joints sit deeply recessed, tight-skim joints flush using CALTEN Base Coat mix (or rapid polymer thinset) before main base application so uneven drying thickness cannot ghost through.",
      },
      {
        stepCode: "04 / PRIME & MESH",
        title: "Roll Undiluted 01 / PRIME & Embed 160 gsm AR Mesh",
        detail:
          "Roll one full coat of CALTEN Quartz Contact Primer (dry 60–90 min). Trowel Base Pass 1 (~0.6 mm) and press 160 gsm fiberglass mesh flat across all grout lines; sand 80-grit once dry and apply Base Pass 2.",
      },
      {
        stepCode: "05 / FINISH & 2K SEAL",
        title: "Apply Two Pigmented Finish Passes & Two 2K Matte PU Coats",
        detail:
          "Trowel two tight 0.35 mm Finish passes, cure overnight (<4% moisture), and micro-roll two thin coats of CALTEN Waterborne 2K Matte Aliphatic Polyurethane.",
      },
    ],
    failureRisks: [
      {
        risk: "Grout-line ghosting (telegraphing)",
        consequence:
          "Faint grid shadows appear under raking shower light because thicker mortar inside deep grout lines cures slower and shrinks slightly.",
        prevention:
          "Pre-fill deep joints flush first AND embed continuous 160 gsm mesh in Base Pass 1 before applying Base Pass 2.",
      },
      {
        risk: "Residue of old silicone caulk in corners",
        consequence:
          "Primer crawls/fisheyes and microcement peels along perimeter transitions.",
        prevention:
          "Mechanically scrape corners down to bare tile, solvent-wipe with denatured alcohol, and abrade.",
      },
      {
        risk: "Assuming 1990s tile over bare drywall is waterproof",
        consequence:
          "Moisture vapor trapped behind degraded grout softens old gypsum backing.",
        prevention:
          "If existing shower lacks a modern membrane, apply 2 coats of ANSI A118.10 liquid waterproofing over the abraded, flush-filled tile before priming.",
      },
    ],
  },
  {
    slug: "travertine-shower",
    name: "Existing Travertine & Tumbled Stone Showers",
    shortTitle: "Microcement Over Travertine Shower",
    verdict: "CONDITIONAL",
    verdictSummary:
      "Approved ONLY after deep alkaline stripping and diamond grinding. Natural travertine voids harbor years of impregnating stone sealers, soap tallow, and biological film that will block primer adhesion unless mechanically removed.",
    recommendedSystem: "wet-room",
    recommendedSystemLabel: "System 01 — Wet Room & Shower Concentrate",
    bondMechanism: "Mechanical diamond open-pore grind + ANSI A118.10 membrane + 01 / PRIME",
    waterproofingMandate:
      "Mandatory: Roll 2 coats liquid ANSI A118.10 membrane (Laticrete Hydro Ban) over ground/filled travertine walls & pan if substrate membrane is older or unknown.",
    meshRequirement: "Mandatory 160 gsm Alkali-Resistant Mesh across all walls, benches & curbs",
    nominalBuildMm: "2.2 – 2.6 mm",
    prepSequence: [
      {
        stepCode: "01 / STRIP",
        title: "Strip Impregnating Wax/Silane Sealers & Soap Tallow",
        detail:
          "Scrub travertine thoroughly with heavy-duty high-pH stone stripper/degreaser and stiff nylon brush, extracting slurry with a wet vac and rinsing twice with clean hot water.",
      },
      {
        stepCode: "02 / GRIND",
        title: "Diamond-Grind Surface Crust & Water-Drop Test",
        detail:
          "Grind top 0.3 mm of stone with a 40–60 grit diamond cup wheel to expose fresh, absorbent calcium carbonate. Place water drops across walls—water must absorb within 30 seconds (no beading).",
      },
      {
        stepCode: "03 / PORE-FILL & WATERPROOF",
        title: "Scratch-Fill Open Travertine Pits & Apply Liquid Membrane",
        detail:
          "Tight-trowel polymer thinset or CALTEN Base mix to fill open travertine pinholes flush. In older showers, roll two continuous coats of ANSI A118.10 liquid membrane over cured fill coat.",
      },
      {
        stepCode: "04 / PRIME & MESH",
        title: "Apply 01 / PRIME & Two Mesh-Embedded Base Passes",
        detail:
          "Roll CALTEN Quartz Contact Primer over cured membrane/stone, dry 90 min, then embed 160 gsm fiberglass mesh into Base Pass 1 followed by Base Pass 2.",
      },
      {
        stepCode: "05 / FINISH & 2K SEAL",
        title: "Trowel Two Tadelakt-Hybrid Finish Coats & 2K Matte PU",
        detail:
          "Apply two thin System 01 Finish coats, cure dry (<4% moisture), and seal with two coats of Waterborne 2K Matte Aliphatic Polyurethane (72 hr wet cure).",
      },
    ],
    failureRisks: [
      {
        risk: "Hidden silicone/fluoropolymer stone sealer in travertine pores",
        consequence:
          "Delamination blisters form months later under hot shower steam.",
        prevention:
          "Never skip mechanical diamond grinding and the 30-second water-drop absorption check across every wall.",
      },
      {
        risk: "Unfilled travertine pits outgassing air bubbles",
        consequence:
          "Pinholes crater through the finish coats and compromise continuous 2K sealer film.",
        prevention:
          "Scratch-fill all open stone voids tight on Day 1 before main base passes.",
      },
    ],
  },
  {
    slug: "laminate-countertops",
    name: "High-Pressure Laminate (Formica®) Countertops",
    shortTitle: "Microcement Over Laminate Countertops",
    verdict: "APPROVED",
    verdictSummary:
      "Fastest high-impact upgrade in residential remodeling when the underlying particleboard/MDF core is dry, rigid, and unswollen. Requires 60-grit orbital sanding, raw-cutout waterproofing, and mesh edge wrapping.",
    recommendedSystem: "countertop",
    recommendedSystemLabel: "System 02 — Hard-Shell Countertop Concentrate",
    bondMechanism: "60-grit orbital scratch + undiluted CALTEN 01 / PRIME quartz film",
    waterproofingMandate:
      "Seal all raw particleboard edges at sink/cooktop cutouts and dishwasher undersides with 100% silicone or epoxy sealer prior to priming.",
    meshRequirement: "Mandatory 110–160 gsm AR Mesh across deck and wrapped over front edges",
    nominalBuildMm: "1.8 – 2.2 mm",
    prepSequence: [
      {
        stepCode: "01 / INSPECT CORE",
        title: "Check Seam Swelling, Overhang Flex & Loose Laminate",
        detail:
          "Re-glue any lifting laminate edges with contact cement. Add steel support brackets if unsupported bar overhangs exceed 10 inches, and replace water-swollen particleboard sections around old sinks.",
      },
      {
        stepCode: "02 / PROFILE",
        title: "60-Grit Orbital Abrasion & Cutout Edge Sealing",
        detail:
          "Remove sink if possible (or mask cleanly). Sand 100% of glossy laminate with 60-grit orbital discs until completely dull, crisp up rolled post-form bullnoses, and waterproof raw sink cutout wood with neutral silicone.",
      },
      {
        stepCode: "03 / PRIME",
        title: "Roll Undiluted CALTEN 01 / PRIME Contact Primer",
        detail:
          "Vacuum dust and tack-wipe with denatured alcohol. Roll one even coat of undiluted Quartz Contact Primer across deck, edges, and integral backsplash; dry 60–90 minutes.",
      },
      {
        stepCode: "04 / HARD-SHELL BASE",
        title: "Embed Mesh in System 02 White-Cement/Silica Base",
        detail:
          "Mix System 02 Base (1:1 50-grit quartz sand + white Portland + CALTEN Base Pouch). Trowel Pass 1 embedding fiberglass mesh flat over deck and front edge transitions; dry 3–4 hrs, sand 80-grit, apply Pass 2.",
      },
      {
        stepCode: "05 / FINISH & 2K SEAL",
        title: "Trowel Two Fine Passes & Two Coats Commercial 2K Matte PU",
        detail:
          "Apply two thin System 02 Finish passes, buff 220-grit once cured overnight, and apply two micro-roller coats of Waterborne 2K Matte Aliphatic PU. Cure 72 hrs before setting wet pots, coffee, or olive oil.",
      },
    ],
    failureRisks: [
      {
        risk: "Unsealed particleboard swelling around undermount/drop-in sink",
        consequence:
          "Water wicking under a loose sink rim expands MDF core and cracks the 2 mm mineral shell.",
        prevention:
          "Coat raw sink cutout edges thoroughly with waterproof silicone/epoxy before priming and bed sink rim in 100% neutral-cure silicone.",
      },
      {
        risk: "Setting 450°F cast-iron pans directly from stove onto sealer",
        consequence:
          "Aliphatic polyurethanes resist boiling water and hot mugs (~250°F), but direct oven/burner pans cause thermal scorch marks.",
        prevention:
          "Always use trivets for direct-from-burner cookware, just as with engineered quartz or butcher block.",
      },
    ],
  },
  {
    slug: "kerdi-board",
    name: "Schluter® KERDI-BOARD & Foam Shower Backers",
    shortTitle: "Microcement Over Kerdi-Board & Foam Backers",
    verdict: "APPROVED",
    verdictSummary:
      "Fully compatible code-compliant wet-room assembly when installed over minimum 1/2 in wall board (studs 16 in O.C.) with all seams/screws banded per ANSI A118.10 and reinforced with 160 gsm fiberglass mesh against point-load denting.",
    recommendedSystem: "wet-room",
    recommendedSystemLabel: "System 01 — Wet Room & Shower Concentrate",
    bondMechanism: "Mechanical lock into fleece + CALTEN 01 / PRIME + 160 gsm AR Mesh",
    waterproofingMandate:
      "Band all board joints, corners, pipe penetrations, and washer screws with KERDI-BAND + unmodified/approved thinset or KERDI-COLL-L per manufacturer flood-test spec.",
    meshRequirement: "Mandatory 160 gsm Structural AR Mesh (critical over XPS foam core)",
    nominalBuildMm: "2.0 – 2.3 mm",
    prepSequence: [
      {
        stepCode: "01 / FRAMING & BANDING",
        title: "Verify 16 in O.C. Stud Stiffness & ANSI A118.10 Seam Banding",
        detail:
          "Confirm minimum 1/2 in board thickness on 16 in O.C. framing with zero wall pillowing. Complete all waterproof seam banding and 24-hour pan flood testing prior to plaster prep.",
      },
      {
        stepCode: "02 / FEATHER",
        title: "Feather KERDI-BAND Lap Ridges Flat",
        detail:
          "Banded seams create a ~1.5 mm step-up over field board. Feather out lap transitions 8–10 inches wide with thinset or CALTEN Base mix so walls plane dead-flat under raking downlights.",
      },
      {
        stepCode: "03 / PRIME",
        title: "Roll CALTEN 01 / PRIME Over Fleece & Feathered Seams",
        detail:
          "Apply one uniform coat of Quartz Contact Primer across all fleece and thinset-feathered zones to unify suction rates and eliminate uneven tonal drying; let dry 90 minutes.",
      },
      {
        stepCode: "04 / MESH LAMINATION",
        title: "Laminate Full 160 gsm AR Mesh in Flexible Base Coat",
        detail:
          "Embed continuous 160 gsm fiberglass mesh into System 01 Base Pass 1 (5044 N flexible VAE polymer) across all walls and shower pan; dry 4 hrs, sand 80-grit, and trowel Base Pass 2.",
      },
      {
        stepCode: "05 / FINISH & 2K SEAL",
        title: "Apply Two System 01 Finish Passes & Two Coats 2K Matte PU",
        detail:
          "Trowel two tight mineral finish passes, cure overnight (<4% moisture), and roll two thin coats of Waterborne 2K Matte Aliphatic Polyurethane (100% silicone at drain flange perimeter).",
      },
    ],
    failureRisks: [
      {
        risk: "Skipping 160 gsm mesh over extruded foam shower pans or lower walls",
        consequence:
          "Dropped shampoo bottles or point heel loads compress low-density XPS foam beneath a thin 2 mm skin, causing star-cracks.",
        prevention:
          "Always embed full-weight 160 gsm structural mesh (double-layer mesh on foam shower pan floors or specify cementitious mud pan).",
      },
      {
        risk: "Unfeathered waterproof seam bands",
        consequence:
          "Horizontal and vertical band humps telegraph visibly on monolithic plaster walls.",
        prevention:
          "Skim-feather all seam steps wide with a 12 in taping knife/trowel before applying Base Pass 1.",
      },
    ],
  },
  {
    slug: "greenboard-drywall",
    name: "Moisture-Resistant Greenboard & Standard Drywall",
    shortTitle: "Microcement Over Greenboard / Drywall",
    verdict: "NOT RECOMMENDED",
    verdictSummary:
      "PROHIBITED inside direct shower spray zones, tub surrounds, or wet floors—greenboard paper facing and gypsum core are NOT waterproof and violate IRC/IPC wet-area tile/plaster codes. Approved ONLY on dry bathroom vanity walls, powder rooms, and living walls.",
    recommendedSystem: "wet-room",
    recommendedSystemLabel: "Dry Walls Only (In Showers: Replace w/ Cement or Kerdi Backer)",
    bondMechanism: "Dry zones only: CALTEN 01 / PRIME + seam/full fiberglass mesh",
    waterproofingMandate:
      "Do NOT install inside showers—even behind liquid membranes, paper-faced greenboard has low wet shear strength. Demo shower walls to studs and hang cement/foam backer + ANSI A118.10 membrane.",
    meshRequirement: "In dry zones: tape joints + 160 gsm mesh across wall planes",
    nominalBuildMm: "1.8 – 2.0 mm (dry feature walls only)",
    prepSequence: [
      {
        stepCode: "01 / ZONE AUDIT",
        title: "Verify Surface Is Strictly Outside Direct Shower/Tub Wet Zone",
        detail:
          "If surface is inside a shower stall, wet room splash zone, or steam room: STOP. Remove greenboard/drywall and install ANSI A118.9 cement board or ANSI A118.10 waterproof foam board.",
      },
      {
        stepCode: "02 / SURFACE PREP (DRY WALLS)",
        title: "Inspect Level 3–4 Taped Drywall & Strip Loose Paint",
        detail:
          "On approved dry powder-room or fireplace walls, confirm drywall screws are snug, paper tape joints are sound, and peel away any elastomeric/glossy latex paint or wallpaper glue.",
      },
      {
        stepCode: "03 / PRIME SUCTION",
        title: "Seal Joint Compound Porosity with CALTEN 01 / PRIME",
        detail:
          "Raw drywall mud absorbs water 3× faster than painted field board. Roll one full coat of CALTEN Contact Primer (may dilute 10% clean water over bare gypsum) and dry 90 minutes.",
      },
      {
        stepCode: "04 / BASE + FINISH + SEAL",
        title: "Apply Mesh-Reinforced Base, Two Finish Coats & Matte Sealer",
        detail:
          "Embed mesh over all drywall seams (or full wall) in Base Pass 1, apply Base Pass 2, trowel two pigmented Finish passes, and roll 1–2 coats of 2K Matte PU for washable stain protection.",
      },
    ],
    failureRisks: [
      {
        risk: "Applying microcement over greenboard inside an active shower",
        consequence:
          "Any pinhole around a mixing valve escutcheon saturates the gypsum core, causing paper facing delamination and black mold behind the wall.",
        prevention:
          "Never treat greenboard as shower backer; invest half a day installing cement backer + ANSI A118.10 membrane first.",
      },
      {
        risk: "Differential suction flashing over unprimed drywall tape joints",
        consequence:
          "4-foot vertical stripes appear darker or flatter along every stud line.",
        prevention:
          "Always apply full-coverage 01 / PRIME across painted board and mudded joints before troweling.",
      },
    ],
  },
  {
    slug: "concrete-slab",
    name: "Interior Concrete Slabs & Screeds",
    shortTitle: "Microcement Over Concrete Slab Floors",
    verdict: "CONDITIONAL",
    verdictSummary:
      "Approved over cured (>28-day) interior structural slabs ONLY after confirming low hydrostatic moisture vapor emission, mechanically profiling surface laitance, and honoring all saw-cut control joints to the finished surface.",
    recommendedSystem: "countertop",
    recommendedSystemLabel: "System 02 — Hard-Shell Microcement (High-Traffic Floor Spec)",
    bondMechanism: "CSP 1–2 diamond grind + CALTEN 01 / PRIME + 160 gsm AR Mesh",
    waterproofingMandate:
      "Verify <3 lbs MVER (ASTM F1869) or <75% internal RH (ASTM F2170); if slab lacks a sub-slab vapor retarder or exceeds limits, apply a 2-coat epoxy moisture vapor barrier broadcast with silica first.",
    meshRequirement: "Mandatory 160 gsm AR Mesh + honored saw-cut control joints",
    nominalBuildMm: "2.0 – 2.4 mm",
    prepSequence: [
      {
        stepCode: "01 / MOISTURE TEST",
        title: "Verify 28-Day Cure & Conduct Plastic-Sheet / Calcium Chloride Check",
        detail:
          "Tape a 24×24 in polyethylene sheet airtight to the slab for 24 hrs (or run ASTM F1869 test). If dark condensation forms underneath, install an epoxy MVB primer before proceeding.",
      },
      {
        stepCode: "02 / DIAMOND PROFILE",
        title: "Grind Curing Compounds & Laitance to ICRI CSP 1–2",
        detail:
          "Mechanically diamond-grind weak surface laitance, paint drips, and acrylic curing sealers until concrete pores open cleanly. Vacuum thoroughly with a dual-motor HEPA extractor.",
      },
      {
        stepCode: "03 / CRACK & JOINT PREP",
        title: "Stitch Static Hairline Cracks & Mark Active Saw-Cut Control Joints",
        detail:
          "Chase and fill static non-moving shrinkage cracks with rigid epoxy/sand. NEVER bridge straight saw-cut expansion/control joints—mark them clearly and honor them cleanly through all coats.",
      },
      {
        stepCode: "04 / PRIME & HARD-SHELL BASE",
        title: "Roll 01 / PRIME & Trowel Two Mesh-Reinforced System 02 Base Passes",
        detail:
          "Roll Quartz Contact Primer (dry 60–90 min). Apply System 02 Base Pass 1 (1:1 50-grit quartz + white Portland + polymer) embedding 160 gsm fiberglass mesh, sand 80-grit, and apply Base Pass 2.",
      },
      {
        stepCode: "05 / FINISH & 2K SEAL",
        title: "Trowel Two Fine Passes, Seal w/ 2K Matte PU & Caulk Control Joints",
        detail:
          "Apply two tight System 02 Finish passes, buff 220-grit once dry, micro-roll two coats of commercial Waterborne 2K Matte Aliphatic PU, and fill honored control joints with color-matched architectural urethane sealant.",
      },
    ],
    failureRisks: [
      {
        risk: "Troweling straight across saw-cut slab control joints",
        consequence:
          "Seasonal thermal slab movement shears a jagged crack directly down the hidden control joint line.",
        prevention:
          "Always snap chalk lines, score cleanly along saw cuts through every coat, and finish with color-matched flexible polyurethane joint sealant.",
      },
      {
        risk: "Hydrostatic ground vapor pressure on un-retarded basement slabs",
        consequence:
          "Osmotic vapor blisters lift the 2K polyurethane topcoat and cause white efflorescence halos.",
        prevention:
          "Always run moisture verification on slab-on-grade or below-grade concrete and apply an epoxy moisture vapor barrier whenever RH exceeds 75%.",
      },
    ],
  },
  {
    slug: "goboard",
    name: "Johns Manville GoBoard® Waterproof Backer",
    shortTitle: "Microcement Over GoBoard Shower Walls",
    verdict: "APPROVED",
    verdictSummary:
      "Fully approved code-compliant shower wall substrate once all seams, inside corners, and washer fasteners are sealed with GoBoard® Sealant per ANSI A118.10. Requires feathering cured sealant beads flat and embedding full 160 gsm alkali-resistant fiberglass mesh to distribute point-load impact over the polyiso foam core.",
    recommendedSystem: "wet-room",
    recommendedSystemLabel: "System 01 — Wet Room & Shower Concentrate",
    bondMechanism: "Fiberglass-mat facer + CALTEN 01 / PRIME + 160 gsm AR Mesh",
    waterproofingMandate:
      "Seal 100% of board joints, corners, fastener heads, and pipe penetrations with polyurethane GoBoard® Sealant (or ANSI A118.10 waterproof tape) and cure per manufacturer instructions prior to 01 / PRIME.",
    meshRequirement: "Mandatory 160 gsm Structural AR Mesh across all walls & niches",
    nominalBuildMm: "2.0 – 2.3 mm",
    prepSequence: [
      {
        stepCode: "01 / FRAMING & FASTENERS",
        title: "Confirm 16 in O.C. Framing & Recessed Washer Screws",
        detail:
          "Verify 1/2 in GoBoard is fastened flat with zero proud screw heads or wall flex. Complete all polyurethane seam and corner sealing and allow sealant to skin/cure fully (minimum 24 hrs).",
      },
      {
        stepCode: "02 / FEATHER SEAMS",
        title: "Knock Down Sealant Ridges & Skim-Feather Flat",
        detail:
          "Cured GoBoard sealant creates a slight crowned bead along every 4-foot seam. Lightly abrade glossy sealant skins, roll 01 / PRIME, and feather seams 8–10 in wide with Base Coat mix so raking shower light shows zero vertical lines.",
      },
      {
        stepCode: "03 / PRIME",
        title: "Roll Undiluted CALTEN 01 / PRIME Over Entire GoBoard Surface",
        detail:
          "Roll one uniform coat of Quartz Contact Primer across fiberglass-mat facer and cured sealant bands to unify suction and provide sharp mechanical bite; dry 60–90 minutes.",
      },
      {
        stepCode: "04 / MESH LAMINATION",
        title: "Embed Continuous 160 gsm AR Mesh in Flexible Base Coat",
        detail:
          "Trowel Base Pass 1 (~0.6 mm) and press 160 gsm fiberglass mesh dead-flat across all walls, niches, and benches. Dry 3–4 hrs, sand 80-grit, and apply tight Base Pass 2 (~0.6 mm).",
      },
      {
        stepCode: "05 / FINISH & 2K SEAL",
        title: "Apply Two Pigmented Finish Passes & Two Coats 2K Matte PU",
        detail:
          "Trowel two tight 0.35 mm Finish coats, cure dry (<4% moisture), and micro-roll two thin coats of Waterborne 2K Matte Aliphatic Polyurethane (72-hour cure before hot shower use).",
      },
    ],
    failureRisks: [
      {
        risk: "Skipping 160 gsm mesh over lightweight polyiso foam backer",
        consequence:
          "Impact from a dropped shower bottle or elbow dents the rigid foam core beneath a thin un-reinforced plaster skin.",
        prevention:
          "Always laminate full 160 gsm alkali-resistant fiberglass mesh into Base Pass 1 across 100% of GoBoard surfaces.",
      },
      {
        risk: "Troweling over thick unfeathered polyurethane sealant beads",
        consequence:
          "Smooth flexible sealant rejects thin plaster or shows raised seam humps under overhead downlights.",
        prevention:
          "Tool sealant flat while wet, scuff lightly once cured, prime with 01 / PRIME, and feather wide with Base Pass 1.",
      },
    ],
  },
  {
    slug: "pool-deck",
    name: "Exterior Concrete Pool Decks & Patios",
    shortTitle: "Microcement Over Concrete Pool Decks & Patios",
    verdict: "CONDITIONAL",
    verdictSummary:
      "Approved over structurally sound, well-drained exterior concrete slabs ONLY when paired with System 02 Hard-Shell Microcement, positive water drainage slope (≥1/4 in per ft), honored expansion joints, and UV-stable 2K aliphatic polyurethane topcoat with fine aluminum-oxide anti-slip grit.",
    recommendedSystem: "countertop",
    recommendedSystemLabel: "System 02 — Hard-Shell Microcement + Anti-Slip 2K Aliphatic PU",
    bondMechanism: "CSP 2–3 diamond grind / pressure wash + 01 / PRIME + 160 gsm Mesh",
    waterproofingMandate:
      "Verify positive surface drainage away from pool coping with zero birdbath ponding; never bridge active expansion joints or cantilevered coping joints.",
    meshRequirement: "Mandatory 160 gsm AR Mesh (cut cleanly at every control/expansion joint)",
    nominalBuildMm: "2.2 – 2.6 mm exterior deck build",
    prepSequence: [
      {
        stepCode: "01 / DRAINAGE & PROFILE",
        title: "Pressure Wash, Strip Acrylic Sealers & Diamond-Grind CSP 2–3",
        detail:
          "Strip any peeling Kool Deck® or acrylic patio paint completely. Diamond-grind concrete to clean open pores (CSP 2–3) and verify water absorbs evenly across the deck.",
      },
      {
        stepCode: "02 / JOINTS & SLOPE",
        title: "Repair Spalls & Mask Active Deck Expansion Joints",
        detail:
          "Fill localized spalls with polymer-modified patching mortar. Mark every saw-cut control joint and coping mastic joint—never trowel continuously across moving joints.",
      },
      {
        stepCode: "03 / PRIME & BASE",
        title: "Apply 01 / PRIME & Mesh-Reinforced System 02 Base (Shade Conditions)",
        detail:
          "Work in early morning shade (deck surface temp <85°F) so polymer mix never flash-dries. Roll 01 / PRIME, embed 160 gsm mesh in System 02 Base Pass 1, and apply tight Base Pass 2.",
      },
      {
        stepCode: "04 / FINISH & NON-SLIP 2K SEAL",
        title: "Trowel Textured Finish & Roll UV-Stable 2K Aliphatic PU + Slip Grit",
        detail:
          "Apply two thin System 02 Finish passes (light matte texture for barefoot traction). Seal with two coats of zero-yellowing 2K aliphatic polyurethane, broadcasting fine 120-grit aluminum oxide anti-slip additive into Coat 2 for wet barefoot grip.",
      },
    ],
    failureRisks: [
      {
        risk: "Applying over hot sun-baked concrete (>90°F slab temperature)",
        consequence:
          "Flash-drying kills polymer coalescence and causes powdery surface dusting and delamination.",
        prevention:
          "Trowel early morning or under pop-up shade canopies when slab temperature sits between 55°F and 80°F.",
      },
      {
        risk: "Smooth burnished finish around wet pool coping without slip additive",
        consequence:
          "Bare wet feet slip on dead-smooth sealed mineral surfaces.",
        prevention:
          "Keep exterior finish slightly textured and stir fine anti-slip polymer/aluminum-oxide grit into the final 2K aliphatic topcoat.",
      },
    ],
  },
];
