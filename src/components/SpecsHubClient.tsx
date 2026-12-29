"use client";

import React, { useState } from "react";
import { Download, FileCheck2, Globe, ShieldAlert } from "lucide-react";

type Lang = "en" | "es";

interface BilingualCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  toggleLabel: string;
  csiButton: string;
  sdsButton: string;
  ppeNoticeTitle: string;
  ppeNoticeBody: string;
  navRatios: string;
  navSteps: string;
  navOpenTime: string;
  navSubstrates: string;
  ratiosEyebrow: string;
  ratiosHeading: string;
  ratiosNote: string;
  sys1Title: string;
  sys1Subtitle: string;
  sys2Title: string;
  sys2Subtitle: string;
  colComponent: string;
  colWeight: string;
  colFunction: string;
  sys1Rows: { component: string; weight: string; role: string }[];
  sys2Rows: { component: string; weight: string; role: string }[];
  stepsEyebrow: string;
  stepsHeading: string;
  steps: {
    id: string;
    code: string;
    title: string;
    tools: string;
    targetThickness: string;
    instructions: string[];
  }[];
  openTimeEyebrow: string;
  openTimeHeading: string;
  openTimeCols: [string, string, string, string, string, string];
  openTimeRows: [string, string, string, string, string, string][];
  substrateEyebrow: string;
  substrateHeading: string;
  substrateCols: [string, string, string, string, string];
  substrateRows: {
    substrate: string;
    zones: string;
    waterproofing: string;
    prep: string;
    meshAndPrime: string;
  }[];
}

const COPY: Record<Lang, BilingualCopy> = {
  en: {
    eyebrow: "TDS-01 // JOBSITE STANDARD OPERATING PROCEDURE (NON-PDF HTML)",
    title: "SOP & Technical Specification Hub",
    subtitle:
      "Field-ready batch mixing weights, ambient cure windows, and substrate prep matrices for System 01 (Wet Rooms) and System 02 (Countertop Overlays). Built for fast mobile reference on active job sites.",
    toggleLabel: "JOBSITE LANGUAGE",
    csiButton: "CSI 09 67 23 Spec (Placeholder .TXT)",
    sdsButton: "OSHA GHS SDS Summary (Placeholder .TXT)",
    ppeNoticeTitle: "MANDATORY PPE & SILICA / ISOCYANATE SAFETY",
    ppeNoticeBody:
      "Wear a NIOSH N95/P100 dust respirator when weighing dry silica sand, white Portland cement, or sanding cured coats. Wear 6-mil nitrile gloves and eye protection when mixing alkaline lime/cement pastes (pH 12+) and rolling 2K aliphatic polyurethane (Part B hardener).",
    navRatios: "01. Mixing Ratios",
    navSteps: "02. 4-Step Application",
    navOpenTime: "03. Open-Time Table",
    navSubstrates: "04. Substrate Matrix",
    ratiosEyebrow: "BENCH-VERIFIED BATCH WEIGHTS // PER 10 LBS DRY LOCAL BASE",
    ratiosHeading: "Step-by-Step Mixing Ratios",
    ratiosNote:
      "Always dry-whisk the CALTEN Concentrate Pouch into your dry local sand/lime/cement for 60 seconds BEFORE adding water. Mix with a low-speed paddle (300–450 RPM) for 2.5 minutes to Jif peanut-butter consistency, let slake 5 minutes, then remix 30 seconds.",
    sys1Title: "System 01 — Wet Room & Shower Concentrate",
    sys1Subtitle: "Modified Mineral / Tadelakt-Hybrid (~28–32 sq ft per 10 lb batch)",
    sys2Title: "System 02 — Countertop Overlay Concentrate",
    sys2Subtitle: "Hard-Shell Microcement (~24–28 sq ft per 10 lb batch)",
    colComponent: "Component",
    colWeight: "Per 10 lb Batch",
    colFunction: "Architectural Role",
    sys1Rows: [
      {
        component: "Local Fine Mason / Silica Sand (40–50 grit)",
        weight: "7.0 lbs (3,175 g)",
        role: "Graded structural mineral skeleton & low shrinkage",
      },
      {
        component: "Local Type S Hydrated Lime (ASTM C207)",
        weight: "2.5 lbs (1,134 g)",
        role: "Buttery trowel slip & organic tadelakt tonal depth",
      },
      {
        component: "Local White Portland Cement (ASTM C150)",
        weight: "0.5 lb (227 g)",
        role: "Early hydraulic set & moisture resistance",
      },
      {
        component: "CALTEN System 01 Polymer + Oxide Pouch",
        weight: "0.65 lb (~295 g)",
        role: "VAE RDP (5044 N Base / 5010 N Finish) + HPMC + Agitan defoamer + pigment",
      },
      {
        component: "Clean Cool Potable Water",
        weight: "1.05 – 1.20 qt (1.0 – 1.15 L)",
        role: "Adjust by 2 oz increments to stiff peanut-butter hang",
      },
    ],
    sys2Rows: [
      {
        component: "Local 50-Grit Silica / Quartz Sand",
        weight: "5.0 lbs (2,268 g)",
        role: "High-density impact & scratch-resistant aggregate",
      },
      {
        component: "Local White Portland Cement (ASTM C150)",
        weight: "5.0 lbs (2,268 g)",
        role: "High compressive strength (>4,500 psi) hard-shell matrix",
      },
      {
        component: "CALTEN System 02 Base or Finish Pouch",
        weight: "0.75 lb (~340 g)",
        role: "4% VAE RDP + HPMC + defoamer + micronized marble filler (Finish) + pigment",
      },
      {
        component: "Clean Cool Potable Water",
        weight: "1.00 – 1.15 qt (0.95 – 1.10 L)",
        role: "Mix at 350 RPM; never over-water or exceed 0.48 w/c ratio",
      },
    ],
    stepsEyebrow: "FIELD EXECUTION SEQUENCE // 1.8–2.2 MM TOTAL BUILD",
    stepsHeading: "4-Step Jobsite Application Protocol",
    steps: [
      {
        id: "step-01-prime",
        code: "01 / PRIME",
        title: "Substrate Verification & High-Bond Quartz Contact Primer",
        tools: "3/8 in nap roller, degreaser, 60–80 grit diamond cup or orbital sander",
        targetThickness: "0.15 mm dry film",
        instructions: [
          "Verify wet zones have a cured, flood-tested ANSI A118.10 waterproof membrane (Kerdi, Hydro Ban, or RedGard).",
          "Degrease existing tile or laminate with alkaline cleaner; mechanically scuff glossy glazes or laminate with 60–80 grit abrasive and vacuum dust clean.",
          "Stir CALTEN Contact Primer thoroughly (do not dilute over dense tile or laminate) and roll one uniform cross-hatched coat. Let dry 60–90 min until translucent with crisp quartz grit.",
        ],
      },
      {
        id: "step-02-base",
        code: "02 / BASE",
        title: "Two-Pass Flexible Polymer Base + 160 gsm Fiberglass Mesh",
        tools: "Flexible stainless steel trowel, margin trowel, utility shears, 80-grit sandpaper",
        targetThickness: "1.1 – 1.3 mm (2 passes)",
        instructions: [
          "Pre-cut 160 gsm alkali-resistant fiberglass mesh panels to fit walls, niches, or countertops (butt seams tight; do not overlap >1/4 in).",
          "Trowel Base Pass 1 (~0.6 mm) using flexible Base Concentrate mix and immediately press mesh flat into wet mortar with the trowel blade at a 30° angle until mesh pattern disappears.",
          "Allow 3–4 hours to dry firm, knock down high ridges with 80-grit paper, vacuum dust, and apply tight Base Pass 2 (~0.6 mm) to completely eliminate any mesh or grout-joint shadow.",
        ],
      },
      {
        id: "step-03-finish",
        code: "03 / FINISH",
        title: "Two-Pass Pigmented Fine Mineral Finish",
        tools: "Flexible rounded-corner stainless trowel, mist bottle, 180–220 grit silicon carbide pad",
        targetThickness: "0.6 – 0.8 mm (2 passes)",
        instructions: [
          "Mix Finish Concentrate Pouch (5010 N burnishable RDP + pre-dosed pigment) with dry local base and cool water; let slake 5 full minutes.",
          "Apply Finish Pass 1 tight to the grain (~0.35 mm) in sweeping arcs. Avoid straight grid rows. Let dry 2–3 hours and lightly kiss high burrs with 120–150 grit.",
          "Apply Finish Pass 2 (~0.35 mm). As surface goes leather-hard (20–35 min), compress tight with clean stainless steel trowel for subtle stone burnish, or cross-brush for raw matte plaster texture. Cure overnight (12–16 hrs), then lightly buff with 220-grit.",
        ],
      },
      {
        id: "step-04-seal",
        code: "04 / SEAL",
        title: "Two-Coat Waterborne 2K Matte Aliphatic Polyurethane",
        tools: "1/4 in lint-free microfiber roller, clean mixing cup, nitrile gloves",
        targetThickness: "2 thin micro-coats (<8 GU matte)",
        instructions: [
          "Confirm mineral surface is bone-dry (<4% pinless moisture meter reading) and completely vacuumed with a clean microfiber tack wipe.",
          "Pour pre-measured Part B aliphatic hardener into Part A urethane resin. Stir gently by hand for 2 minutes (do not whip air bubbles) and let induct 5 minutes. Mixed pot life is strictly 90 minutes.",
          "Roll Coat 1 thin and even—never let sealer puddle in corners or drain transitions. Dry 3–4 hours, then roll Coat 2 perpendicular to Coat 1. Allow 12 hrs before light foot traffic and 72 hrs before hot shower water, shampoo, or countertop oils.",
        ],
      },
    ],
    openTimeEyebrow: "AMBIENT TEMPERATURE & HUMIDITY SCHEDULE (50% RH)",
    openTimeHeading: "Pot Life, Open Time & Cure Table",
    openTimeCols: [
      "Ambient Temp",
      "Mortar Pot Life",
      "Trowel Open Time",
      "Base/Finish Recoat",
      "2K Sealer Pot Life",
      "Full Water Cure",
    ],
    openTimeRows: [
      [
        "55°F (13°C) · Cool",
        "75 – 90 min",
        "40 – 50 min",
        "4.5 – 6.0 hrs",
        "110 min",
        "96 hrs",
      ],
      [
        "70°F (21°C) · Ideal",
        "55 – 65 min",
        "25 – 35 min",
        "2.5 – 3.5 hrs",
        "90 min",
        "72 hrs",
      ],
      [
        "85°F (29°C) · Warm",
        "35 – 40 min",
        "15 – 20 min",
        "1.5 – 2.5 hrs",
        "60 min",
        "48 – 60 hrs",
      ],
    ],
    substrateEyebrow: "ARCHITECTURAL PREP REQUIREMENTS",
    substrateHeading: "Substrate Compatibility Matrix",
    substrateCols: [
      "Existing Substrate",
      "Approved Zones",
      "Waterproofing Requirement",
      "Surface Prep & Profiling",
      "Mesh & Primer Spec",
    ],
    substrateRows: [
      {
        substrate: "Ceramic / Porcelain Tile",
        zones: "Showers*, Wet Floors, Walls, Backsplashes",
        waterproofing:
          "*Existing assembly must have intact waterproofing behind tile; otherwise apply liquid ANSI A118.10 membrane over abraded tile first.",
        prep: "Tap-test & replace hollow tiles; degrease; diamond-grind glaze 60-grit; flush-fill deep grout joints.",
        meshAndPrime: "1× undiluted 01 / PRIME + full 160 gsm mesh in Base Pass 1",
      },
      {
        substrate: "Cement Board / Foam Backer",
        zones: "Walk-In Showers, Tub Surrounds, Wet Rooms",
        waterproofing:
          "Mandatory continuous ANSI A118.10 sheet or liquid membrane (Kerdi, Hydro Ban, RedGard) over all seams & screw heads.",
        prep: "Alkali-tape & thinset all board joints per manufacturer spec prior to waterproofing membrane.",
        meshAndPrime: "1× 01 / PRIME over cured membrane + full 160 gsm mesh",
      },
      {
        substrate: "Laminate Countertop",
        zones: "Kitchen Counters, Bath Vanities, Tables",
        waterproofing:
          "Seal raw particleboard sink cutouts with 100% silicone or epoxy edge sealer before priming.",
        prep: "Verify laminate is firmly bonded (glue loose seams); orbital sand entire glossy surface with 60-grit.",
        meshAndPrime: "1× undiluted 01 / PRIME + full mesh wrap over bullnose/square edges",
      },
      {
        substrate: "Drywall (Gypsum Board)",
        zones: "Dry Living Walls, Powder Rooms, Ceilings ONLY",
        waterproofing:
          "NOT approved inside direct shower spray zones. Use cement/foam backer + ANSI A118.10 membrane in wet zones.",
        prep: "Level 3–4 taped finish free of flaking paint or wallpaper adhesive; prime raw joint compound.",
        meshAndPrime: "1× 01 / PRIME (may dilute 10% water on bare drywall) + mesh over seams",
      },
    ],
  },
  es: {
    eyebrow: "TDS-01 // PROCEDIMIENTO ESTÁNDAR DE OBRA (HTML SIN PDF)",
    title: "Manual Técnico y SOP de Aplicación",
    subtitle:
      "Proporciones exactas de mezcla por lote, tiempos abiertos por temperatura y matriz de preparación de sustratos para Sistema 01 (Baños/Duchas) y Sistema 02 (Cubiertas/Mesones). Optimizado para lectura móvil en obra.",
    toggleLabel: "IDIOMA EN OBRA",
    csiButton: "Especificación CSI 09 67 23 (Borrador .TXT)",
    sdsButton: "Hoja de Seguridad SDS GHS (Resumen .TXT)",
    ppeNoticeTitle: "EPP OBLIGATORIO // SÍLICE CRISTALINA E ISOCIANATOS",
    ppeNoticeBody:
      "Use mascarilla NIOSH N95/P100 al pesar arena sílice seca, cemento Portland o al lijar capas secas. Use guantes de nitrilo de 6 mil y gafas ANSI Z87.1 al mezclar cal/cemento alcalino (pH 12+) y al aplicar el sellador de poliuretano 2K (catalizador Parte B).",
    navRatios: "01. Proporciones",
    navSteps: "02. Aplicación 4 Pasos",
    navOpenTime: "03. Tiempos Abiertos",
    navSubstrates: "04. Matriz de Sustratos",
    ratiosEyebrow: "PESOS EXACTOS POR LOTE // POR CADA 10 LBS DE BASE SECA LOCAL",
    ratiosHeading: "Proporciones de Mezcla Paso a Paso",
    ratiosNote:
      "Mezcle siempre en seco la bolsa de concentrado CALTEN con su arena/cal/cemento local durante 60 segundos ANTES de agregar agua. Bata a baja velocidad (300–450 RPM) por 2.5 minutos hasta consistencia de mantequilla de maní, deje reposar 5 minutos y re-mezcle 30 segundos.",
    sys1Title: "Sistema 01 — Concentrado para Duchas y Cuartos Húmedos",
    sys1Subtitle: "Mineral Modificado / Híbrido Tadelakt (~28–32 pies² por lote de 10 lb)",
    sys2Title: "Sistema 02 — Concentrado para Cubiertas y Mesones",
    sys2Subtitle: "Microcemento de Alta Dureza (~24–28 pies² por lote de 10 lb)",
    colComponent: "Componente",
    colWeight: "Por Lote de 10 lb",
    colFunction: "Función Técnica",
    sys1Rows: [
      {
        component: "Arena Fina Lavada / Sílice Local (malla 40–50)",
        weight: "7.0 lbs (3,175 g)",
        role: "Esqueleto mineral graduado y control de contracción",
      },
      {
        component: "Cal Hidratada Tipo S Local (ASTM C207)",
        weight: "2.5 lbs (1,134 g)",
        role: "Deslizamiento suave de llana y profundidad tonal orgánica",
      },
      {
        component: "Cemento Portland Blanco Local (ASTM C150)",
        weight: "0.5 lb (227 g)",
        role: "Fraguado hidráulico inicial y resistencia a humedad",
      },
      {
        component: "Bolsa Concentrado Polímero + Pigmento CALTEN S-01",
        weight: "0.65 lb (~295 g)",
        role: "Polímero VAE (5044 N Base / 5010 N Fino) + HPMC + antiespumante + óxidos",
      },
      {
        component: "Agua Limpia y Fresca",
        weight: "1.05 – 1.20 qt (1.0 – 1.15 L)",
        role: "Ajustar de 2 en 2 oz hasta pasta firme que no escurra en la llana",
      },
    ],
    sys2Rows: [
      {
        component: "Arena Sílice / Cuarzo Local (malla 50)",
        weight: "5.0 lbs (2,268 g)",
        role: "Agregado de alta densidad contra impactos y rayaduras",
      },
      {
        component: "Cemento Portland Blanco Local (ASTM C150)",
        weight: "5.0 lbs (2,268 g)",
        role: "Matriz dura de alta compresión (>4,500 psi)",
      },
      {
        component: "Bolsa Concentrado Base o Fino CALTEN S-02",
        weight: "0.75 lb (~340 g)",
        role: "4% Polímero VAE + HPMC + antiespumante + polvo de mármol (Fino) + pigmento",
      },
      {
        component: "Agua Limpia y Fresca",
        weight: "1.00 – 1.15 qt (0.95 – 1.10 L)",
        role: "Batir a 350 RPM; nunca exceder de agua para evitar micro-fisuras",
      },
    ],
    stepsEyebrow: "SECUENCIA EN OBRA // ESPESOR TOTAL 1.8–2.2 MM",
    stepsHeading: "Protocolo de Aplicación en 4 Pasos",
    steps: [
      {
        id: "step-01-prime",
        code: "01 / PRIME",
        title: "Revisión de Sustrato e Imprimación de Contacto con Cuarzo",
        tools: "Rodillo de 3/8 pulg, desengrasante, copa de diamante o lija grano 60–80",
        targetThickness: "0.15 mm película seca",
        instructions: [
          "Verifique que duchas y zonas húmedas cuenten con membrana impermeable ANSI A118.10 curada (Kerdi, Hydro Ban o RedGard).",
          "Desengrase azulejo o laminado existente; lije mecánicamente el esmalte brillante con grano 60–80 y aspire todo el polvo.",
          "Agite bien el Primer CALTEN (no diluir sobre azulejo o laminado) y aplique una mano uniforme con rodillo. Deje secar 60–90 min hasta quedar translúcido y áspero.",
        ],
      },
      {
        id: "step-02-base",
        code: "02 / BASE",
        title: "Dos Manos de Capa Base Flexible + Malla de Fibra 160 gsm",
        tools: "Llana flexible de acero inoxidable, tijeras, lija grano 80",
        targetThickness: "1.1 – 1.3 mm (2 manos)",
        instructions: [
          "Pre-corte la malla de fibra de vidrio resistente al álcali (160 gsm) a medida; una los bordes a tope sin traslapar más de 6 mm.",
          "Aplique la Mano Base 1 (~0.6 mm) y embeba de inmediato la malla fresca presionando con la llana a 30° hasta cubrir la cuadrícula.",
          "Deje secar 3–4 horas, lije rebabas con grano 80, aspire el polvo y aplique la Mano Base 2 al ras (~0.6 mm) para borrar por completo juntas o marcas de malla.",
        ],
      },
      {
        id: "step-03-finish",
        code: "03 / FINISH",
        title: "Dos Manos de Acabado Mineral Fino Pigmentado",
        tools: "Llana inoxidable de puntas redondeadas, atomizador, lija carburo 180–220",
        targetThickness: "0.6 – 0.8 mm (2 manos)",
        instructions: [
          "Mezcle la bolsa de Acabado Fino (polímero bruñible 5010 N + pigmento dosificado) con la base seca local y agua fresca; repose 5 minutos.",
          "Aplique Mano Fina 1 muy delgada (~0.35 mm) en abanicos cortos irregulares. Seque 2–3 horas y lije suavemente rebabas con grano 150.",
          "Aplique Mano Fina 2 (~0.35 mm). Al ponerse firme al tacto (20–35 min), comprima con llana limpia para brillo pétreo sutil, o pase brocha suave para textura mate orgánica. Deje secar toda la noche (12–16 hrs) y pula suave con grano 220.",
        ],
      },
      {
        id: "step-04-seal",
        code: "04 / SEAL",
        title: "Dos Manos de Sellador Poliuretano Alifático 2K Mate al Agua",
        tools: "Rodillo microfibra de 1/4 pulg sin pelusa, recipiente limpio, guantes de nitrilo",
        targetThickness: "2 micro-capas (<8 GU mate)",
        instructions: [
          "Confirme que el recubrimiento esté completamente seco (<4% de humedad) y libre de polvo con paño de microfibra seco.",
          "Vierta el catalizador Parte B dentro de la resina Parte A. Mezcle suavemente a mano por 2 minutos (sin generar espuma) y repose 5 minutos. La vida útil mezclada es de 90 minutos exactos.",
          "Aplique Capa 1 estirando bien sin dejar charcos en esquinas. Seque 3–4 horas y aplique Capa 2 cruzada. Espere 12 hrs para tránsito peatonal ligero y 72 hrs antes de usar agua caliente en ducha o aceites en cocina.",
        ],
      },
    ],
    openTimeEyebrow: "TABLA DE CURADO SEGÚN TEMPERATURA AMBIENTE (50% HR)",
    openTimeHeading: "Vida en Cubeta, Tiempo Abierto y Curado",
    openTimeCols: [
      "Temp. Ambiente",
      "Vida en Cubeta",
      "Tiempo Abierto",
      "Entre Capas",
      "Vida Sellador 2K",
      "Uso con Agua",
    ],
    openTimeRows: [
      [
        "55°F (13°C) · Frío",
        "75 – 90 min",
        "40 – 50 min",
        "4.5 – 6.0 hrs",
        "110 min",
        "96 hrs",
      ],
      [
        "70°F (21°C) · Ideal",
        "55 – 65 min",
        "25 – 35 min",
        "2.5 – 3.5 hrs",
        "90 min",
        "72 hrs",
      ],
      [
        "85°F (29°C) · Cálido",
        "35 – 40 min",
        "15 – 20 min",
        "1.5 – 2.5 hrs",
        "60 min",
        "48 – 60 hrs",
      ],
    ],
    substrateEyebrow: "PREPARACIÓN TÉCNICA POR SUPERFICIE",
    substrateHeading: "Matriz de Compatibilidad de Sustratos",
    substrateCols: [
      "Sustrato Existente",
      "Zonas Aprobadas",
      "Impermeabilización Requerida",
      "Preparación Mecánica",
      "Malla e Imprimación",
    ],
    substrateRows: [
      {
        substrate: "Azulejo Cerámico / Porcelanato",
        zones: "Duchas*, Pisos de Baño, Muros, Salpicaderos",
        waterproofing:
          "*En duchas debe existir impermeabilización sana bajo el azulejo; si hay duda, aplique membrana líquida ANSI A118.10 sobre el azulejo lijado.",
        prep: "Retirar piezas huecas; desengrasar; desbastar brillo con diamante grano 60; nivelar juntas profundas.",
        meshAndPrime: "1× 01 / PRIME puro + malla completa 160 gsm en Base 1",
      },
      {
        substrate: "Panel de Cemento / Espuma (Backer)",
        zones: "Duchas Walk-In, Tinas, Cuartos Húmedos",
        waterproofing:
          "Obligatorio aplicar membrana continua ANSI A118.10 (Kerdi, Hydro Ban o RedGard) sobre uniones y tornillos.",
        prep: "Encintar juntas con malla alcalina y mortero antes de impermeabilizar.",
        meshAndPrime: "1× 01 / PRIME sobre membrana seca + malla completa 160 gsm",
      },
      {
        substrate: "Cubierta Laminada (Formica®)",
        zones: "Mesones de Cocina, Tocadores de Baño, Mesas",
        waterproofing:
          "Sellar cantos expuestos de aglomerado en tarjas con silicón neutro o epóxico antes de imprimar.",
        prep: "Verificar adherencia firme del laminado; lijar toda la superficie brillante con orbital grano 60.",
        meshAndPrime: "1× 01 / PRIME puro + malla envolviendo cantos y bordes",
      },
      {
        substrate: "Panel de Yeso (Drywall)",
        zones: "Muros Interiores Secos, Medios Baños, Plafones",
        waterproofing:
          "NO aprobado dentro de área de regadera directa. En zonas húmedas usar panel de cemento + membrana ANSI A118.10.",
        prep: "Acabado nivel 3–4 firme sin pintura suelta ni restos de papel tapiz.",
        meshAndPrime: "1× 01 / PRIME (dilución 10% agua opcional) + malla en juntas",
      },
    ],
  },
};

export function SpecsHubClient() {
  const [lang, setLang] = useState<Lang>("en");
  const t = COPY[lang];

  return (
    <main lang={lang} className="bg-plaster text-ink">
      {/* Top Technical Header + EN/ES Bilingual Switcher */}
      <section className="border-b border-hairline bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-3xl">
              <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
                {t.eyebrow}
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
                {t.title}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {t.subtitle}
              </p>
            </div>

            {/* Bilingual EN / ES Toggle Box */}
            <div className="shrink-0 rounded-[2px] border border-ink bg-plaster p-3.5">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                <Globe className="h-3.5 w-3.5 text-olive" aria-hidden="true" />
                <span>{t.toggleLabel}</span>
              </div>
              <div
                role="group"
                aria-label="Toggle jobsite instructions between English and Spanish"
                className="mt-2 grid grid-cols-2 gap-1.5"
              >
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  aria-pressed={lang === "en"}
                  className={`h-9 rounded-[2px] border px-3.5 font-mono text-xs font-semibold tracking-[0.08em] uppercase transition-colors ${
                    lang === "en"
                      ? "border-ink bg-ink text-plaster"
                      : "border-hairline bg-surface text-ink hover:border-ink"
                  }`}
                >
                  EN · English
                </button>
                <button
                  type="button"
                  onClick={() => setLang("es")}
                  aria-pressed={lang === "es"}
                  className={`h-9 rounded-[2px] border px-3.5 font-mono text-xs font-semibold tracking-[0.08em] uppercase transition-colors ${
                    lang === "es"
                      ? "border-ink bg-ink text-plaster"
                      : "border-hairline bg-surface text-ink hover:border-ink"
                  }`}
                >
                  ES · Español
                </button>
              </div>
            </div>
          </div>

          {/* Downloadable SDS / CSI Spec Placeholder Buttons + Mobile Quick Jump */}
          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-hairline pt-6 lg:flex-row lg:items-center">
            <nav
              aria-label="SOP section jump links"
              className="flex flex-wrap gap-2"
            >
              <a
                href="#mixing-ratios"
                className="rounded-[2px] border border-hairline bg-plaster px-3 py-1.5 font-mono text-[11px] text-ink transition-colors hover:border-ink"
              >
                {t.navRatios}
              </a>
              <a
                href="#application-steps"
                className="rounded-[2px] border border-hairline bg-plaster px-3 py-1.5 font-mono text-[11px] text-ink transition-colors hover:border-ink"
              >
                {t.navSteps}
              </a>
              <a
                href="#open-time-table"
                className="rounded-[2px] border border-hairline bg-plaster px-3 py-1.5 font-mono text-[11px] text-ink transition-colors hover:border-ink"
              >
                {t.navOpenTime}
              </a>
              <a
                href="#substrate-matrix"
                className="rounded-[2px] border border-hairline bg-plaster px-3 py-1.5 font-mono text-[11px] text-ink transition-colors hover:border-ink"
              >
                {t.navSubstrates}
              </a>
            </nav>

            <div className="flex flex-wrap gap-2.5">
              <a
                href="/docs/CALTEN-CSI-09-67-23-Spec-Draft.txt"
                download
                className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-ink bg-plaster px-3.5 font-mono text-[11px] font-medium tracking-[0.04em] text-ink uppercase transition-colors hover:bg-ink hover:text-plaster"
              >
                <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.csiButton}</span>
              </a>
              <a
                href="/docs/CALTEN-SDS-01-Polymer-Concentrate.txt"
                download
                className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-ink bg-ink px-3.5 font-mono text-[11px] font-medium tracking-[0.04em] text-plaster uppercase transition-colors hover:border-olive hover:bg-olive"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.sdsButton}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Mandatory Jobsite PPE Banner */}
      <section aria-label={t.ppeNoticeTitle} className="border-b border-hairline bg-plaster">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 border border-hairline bg-surface p-4">
            <ShieldAlert
              className="mt-0.5 h-4 w-4 shrink-0 text-olive"
              aria-hidden="true"
            />
            <div className="text-xs leading-relaxed">
              <strong className="font-mono tracking-[0.08em] text-ink uppercase">
                {t.ppeNoticeTitle}:{" "}
              </strong>
              <span className="text-muted">{t.ppeNoticeBody}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 01. Step-by-Step Mixing Ratios */}
      <section
        id="mixing-ratios"
        aria-labelledby="mixing-ratios-heading"
        className="border-b border-hairline py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
            {t.ratiosEyebrow}
          </p>
          <h2
            id="mixing-ratios-heading"
            className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
          >
            {t.ratiosHeading}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
            {t.ratiosNote}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* System 01 Table */}
            <article className="border border-hairline bg-surface">
              <div className="border-b border-hairline bg-plaster p-5">
                <span className="font-mono text-[10px] tracking-[0.12em] text-olive uppercase">
                  BATCH CARD // SYS-01
                </span>
                <h3 className="mt-1 text-base font-semibold text-ink">
                  {t.sys1Title}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-muted">
                  {t.sys1Subtitle}
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs tabular-specs">
                  <thead>
                    <tr className="border-b border-hairline bg-surface font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
                      <th scope="col" className="px-4 py-3 font-medium">
                        {t.colComponent}
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        {t.colWeight}
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        {t.colFunction}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline bg-plaster">
                    {t.sys1Rows.map((row) => (
                      <tr key={row.component}>
                        <th
                          scope="row"
                          className="px-4 py-3 font-medium text-ink"
                        >
                          {row.component}
                        </th>
                        <td className="px-4 py-3 font-mono whitespace-nowrap text-ink">
                          {row.weight}
                        </td>
                        <td className="px-4 py-3 text-muted">{row.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            {/* System 02 Table */}
            <article className="border border-hairline bg-surface">
              <div className="border-b border-hairline bg-plaster p-5">
                <span className="font-mono text-[10px] tracking-[0.12em] text-olive uppercase">
                  BATCH CARD // SYS-02
                </span>
                <h3 className="mt-1 text-base font-semibold text-ink">
                  {t.sys2Title}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-muted">
                  {t.sys2Subtitle}
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs tabular-specs">
                  <thead>
                    <tr className="border-b border-hairline bg-surface font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
                      <th scope="col" className="px-4 py-3 font-medium">
                        {t.colComponent}
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        {t.colWeight}
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        {t.colFunction}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline bg-plaster">
                    {t.sys2Rows.map((row) => (
                      <tr key={row.component}>
                        <th
                          scope="row"
                          className="px-4 py-3 font-medium text-ink"
                        >
                          {row.component}
                        </th>
                        <td className="px-4 py-3 font-mono whitespace-nowrap text-ink">
                          {row.weight}
                        </td>
                        <td className="px-4 py-3 text-muted">{row.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 02. 4-Step Field Application Protocol */}
      <section
        id="application-steps"
        aria-labelledby="application-steps-heading"
        className="border-b border-hairline bg-surface py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
            {t.stepsEyebrow}
          </p>
          <h2
            id="application-steps-heading"
            className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
          >
            {t.stepsHeading}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {t.steps.map((step) => (
              <article
                key={step.id}
                id={step.id}
                className="flex flex-col justify-between border border-hairline bg-plaster p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
                    <span className="font-mono text-xs font-semibold tracking-[0.12em] text-olive uppercase">
                      {step.code}
                    </span>
                    <span className="font-mono text-[11px] text-muted tabular-specs">
                      {step.targetThickness}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-ink">
                    {step.title}
                  </h3>

                  <ol className="mt-4 list-decimal space-y-2.5 pl-4 text-xs leading-relaxed text-ink">
                    {step.instructions.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ol>
                </div>

                <p className="mt-6 border-t border-hairline pt-3 font-mono text-[11px] text-muted">
                  <strong className="text-ink uppercase">TOOLS: </strong>
                  {step.tools}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03. Open-Time & Cure Schedule Table */}
      <section
        id="open-time-table"
        aria-labelledby="open-time-heading"
        className="border-b border-hairline bg-plaster py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
            {t.openTimeEyebrow}
          </p>
          <h2
            id="open-time-heading"
            className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
          >
            {t.openTimeHeading}
          </h2>

          <div className="mt-8 overflow-x-auto border border-hairline">
            <table className="w-full min-w-[640px] border-collapse text-left text-xs tabular-specs">
              <thead>
                <tr className="border-b border-hairline bg-surface font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                  {t.openTimeCols.map((col) => (
                    <th key={col} scope="col" className="px-4 py-3.5 font-medium">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline bg-plaster">
                {t.openTimeRows.map((row) => (
                  <tr key={row[0]}>
                    <th
                      scope="row"
                      className="px-4 py-3.5 font-mono font-semibold text-ink"
                    >
                      {row[0]}
                    </th>
                    <td className="px-4 py-3.5 font-mono text-ink">{row[1]}</td>
                    <td className="px-4 py-3.5 font-mono text-ink">{row[2]}</td>
                    <td className="px-4 py-3.5 font-mono text-ink">{row[3]}</td>
                    <td className="px-4 py-3.5 font-mono text-olive font-medium">
                      {row[4]}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-ink">{row[5]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 04. Substrate Compatibility Matrix */}
      <section
        id="substrate-matrix"
        aria-labelledby="substrate-matrix-heading"
        className="bg-surface py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs tracking-[0.14em] text-olive uppercase">
            {t.substrateEyebrow}
          </p>
          <h2
            id="substrate-matrix-heading"
            className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
          >
            {t.substrateHeading}
          </h2>

          <div className="mt-8 overflow-x-auto border border-hairline bg-plaster">
            <table className="w-full min-w-[780px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-hairline bg-surface/80 font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                  {t.substrateCols.map((col) => (
                    <th key={col} scope="col" className="px-4 py-3.5 font-medium">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {t.substrateRows.map((row) => (
                  <tr key={row.substrate}>
                    <th
                      scope="row"
                      className="px-4 py-4 align-top font-semibold text-ink whitespace-nowrap"
                    >
                      {row.substrate}
                    </th>
                    <td className="px-4 py-4 align-top font-medium text-olive">
                      {row.zones}
                    </td>
                    <td className="px-4 py-4 align-top leading-relaxed text-ink">
                      {row.waterproofing}
                    </td>
                    <td className="px-4 py-4 align-top leading-relaxed text-muted">
                      {row.prep}
                    </td>
                    <td className="px-4 py-4 align-top font-mono text-[11px] text-ink">
                      {row.meshAndPrime}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
