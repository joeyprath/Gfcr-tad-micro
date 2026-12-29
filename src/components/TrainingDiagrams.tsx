import React from "react";

export function WetRoomCutawaySvg() {
  return (
    <svg
      viewBox="0 0 720 310"
      role="img"
      aria-label="Architectural cross-section of CALTEN 4-step wet room assembly over ANSI A118.10 waterproof membrane"
      className="h-auto w-full border border-hairline bg-plaster"
    >
      <rect width="720" height="310" fill="#F4F1EC" />
      {/* Header rule */}
      <text
        x="20"
        y="26"
        fill="#5A614D"
        fontFamily="monospace"
        fontSize="11"
        fontWeight="600"
      >
        FIG. T-01 // 4-STEP WET-ROOM ASSEMBLY CROSS-SECTION (1.8–2.2 MM MINERAL BUILD)
      </text>
      <line x1="20" y1="36" x2="700" y2="36" stroke="#D6CFC4" strokeWidth="1" />

      {/* Layer 1: Framing + Backer Board */}
      <rect x="28" y="60" width="95" height="215" fill="#E0D9CD" stroke="#1C1B19" strokeWidth="1" />
      <text x="40" y="165" fill="#635E56" fontFamily="monospace" fontSize="10">CEMENT OR</text>
      <text x="40" y="179" fill="#635E56" fontFamily="monospace" fontSize="10">FOAM BACKER</text>

      {/* Layer 2: ANSI A118.10 Membrane */}
      <rect x="123" y="60" width="24" height="215" fill="#5A614D" stroke="#1C1B19" strokeWidth="1" />

      {/* Layer 3: 01 / PRIME */}
      <rect x="147" y="60" width="12" height="215" fill="#D6CFC4" stroke="#1C1B19" strokeWidth="0.75" />

      {/* Layer 4: 02 / BASE + 160 gsm Mesh */}
      <rect x="159" y="60" width="44" height="215" fill="#EAE5DC" stroke="#1C1B19" strokeWidth="1" />
      {/* Mesh dashed grid inside Base */}
      <line x1="181" y1="62" x2="181" y2="273" stroke="#1C1B19" strokeWidth="1.2" strokeDasharray="4 3" />

      {/* Layer 5: 03 / FINISH (2 passes) */}
      <rect x="203" y="60" width="26" height="215" fill="#B3967E" fillOpacity="0.45" stroke="#1C1B19" strokeWidth="1" />

      {/* Layer 6: 04 / SEAL (2K Matte PU) */}
      <rect x="229" y="60" width="10" height="215" fill="#1C1B19" />

      {/* Architectural Callout Leader Lines */}
      {/* Membrane */}
      <line x1="135" y1="84" x2="290" y2="84" stroke="#5A614D" strokeWidth="1" />
      <circle cx="135" cy="84" r="2.5" fill="#F4F1EC" stroke="#1C1B19" />
      <text x="300" y="81" fill="#1C1B19" fontFamily="monospace" fontSize="11" fontWeight="600">
        ANSI A118.10 WATERPROOF MEMBRANE (MANDATORY)
      </text>
      <text x="300" y="95" fill="#635E56" fontFamily="sans-serif" fontSize="10.5">
        Schluter-KERDI, Laticrete Hydro Ban, or RedGard — primary wet-zone barrier
      </text>

      {/* 01 Prime */}
      <line x1="153" y1="126" x2="290" y2="126" stroke="#1C1B19" strokeWidth="0.8" />
      <circle cx="153" cy="126" r="2.5" fill="#1C1B19" />
      <text x="300" y="123" fill="#5A614D" fontFamily="monospace" fontSize="11" fontWeight="600">
        01 / PRIME — QUARTZ CONTACT PRIMER (0.15 MM)
      </text>
      <text x="300" y="137" fill="#635E56" fontFamily="sans-serif" fontSize="10.5">
        Silica-loaded bonding film; dry 60–90 min before troweling base
      </text>

      {/* 02 Base + Mesh */}
      <line x1="181" y1="170" x2="290" y2="170" stroke="#1C1B19" strokeWidth="0.8" />
      <circle cx="181" cy="170" r="2.5" fill="#1C1B19" />
      <text x="300" y="167" fill="#5A614D" fontFamily="monospace" fontSize="11" fontWeight="600">
        02 / BASE — 2 PASSES + 160 GSM AR MESH (1.2 MM)
      </text>
      <text x="300" y="181" fill="#635E56" fontFamily="sans-serif" fontSize="10.5">
        Flexible 5044 N polymer + mesh embedded flat in Pass 1; sand 80-grit
      </text>

      {/* 03 Finish */}
      <line x1="216" y1="214" x2="290" y2="214" stroke="#1C1B19" strokeWidth="0.8" />
      <circle cx="216" cy="214" r="2.5" fill="#1C1B19" />
      <text x="300" y="211" fill="#5A614D" fontFamily="monospace" fontSize="11" fontWeight="600">
        03 / FINISH — 2 PIGMENTED PASSES (0.65 MM)
      </text>
      <text x="300" y="225" fill="#635E56" fontFamily="sans-serif" fontSize="10.5">
        Burnishable 5010 N polymer + iron-oxide shade; lightly buff 220-grit
      </text>

      {/* 04 Seal */}
      <line x1="234" y1="256" x2="290" y2="256" stroke="#1C1B19" strokeWidth="0.8" />
      <circle cx="234" cy="256" r="2.5" fill="#F4F1EC" stroke="#1C1B19" />
      <text x="300" y="253" fill="#1C1B19" fontFamily="monospace" fontSize="11" fontWeight="600">
        04 / SEAL — 2× WATERBORNE 2K MATTE PU (&lt;8 GU)
      </text>
      <text x="300" y="267" fill="#635E56" fontFamily="sans-serif" fontSize="10.5">
        Cross-roll 2 thin coats 3–4 hrs apart; 72 hr cure before hot shower
      </text>

      {/* Dimension bracket under mineral build */}
      <line x1="147" y1="288" x2="239" y2="288" stroke="#1C1B19" strokeWidth="1" />
      <line x1="147" y1="282" x2="147" y2="294" stroke="#1C1B19" strokeWidth="1" />
      <line x1="239" y1="282" x2="239" y2="294" stroke="#1C1B19" strokeWidth="1" />
      <text x="155" y="302" fill="#1C1B19" fontFamily="monospace" fontSize="10" fontWeight="600">
        1.8–2.2 MM TOTAL
      </text>
    </svg>
  );
}

export function TrowelAngleSvg() {
  const panels = [
    { x: 20, angle: "15°", label: "LAYING BASE", desc: "Spread 0.6 mm even bed", x2: 145, y2: 122 },
    { x: 192, angle: "30°", label: "EMBED MESH", desc: "Press 160 gsm flat", x2: 306, y2: 96 },
    { x: 364, angle: "45°", label: "TIGHT FINISH", desc: "Compress & burnish", x2: 462, y2: 74 },
    { x: 536, angle: "60°", label: "FEATHER EDGE", desc: "Zero lap ridge lines", x2: 616, y2: 58 },
  ];

  return (
    <svg
      viewBox="0 0 720 220"
      role="img"
      aria-label="Trowel blade angle guide showing 15, 30, 45, and 60 degree pass mechanics"
      className="h-auto w-full border border-hairline bg-plaster"
    >
      <rect width="720" height="220" fill="#F4F1EC" />
      <text x="20" y="26" fill="#5A614D" fontFamily="monospace" fontSize="11" fontWeight="600">
        FIG. T-02 // STAINLESS TROWEL BLADE ANGLES &amp; PASS MECHANICS
      </text>
      <line x1="20" y1="36" x2="700" y2="36" stroke="#D6CFC4" strokeWidth="1" />

      {panels.map((p) => (
        <g key={p.angle}>
          <rect
            x={p.x}
            y="48"
            width="162"
            height="156"
            fill="#EAE5DC"
            fillOpacity="0.45"
            stroke="#D6CFC4"
            strokeWidth="1"
          />
          {/* Substrate datum line */}
          <line x1={p.x + 14} y1="146" x2={p.x + 148} y2="146" stroke="#1C1B19" strokeWidth="2" />
          {/* Trowel blade vector */}
          <line
            x1={p.x + 36}
            y1="146"
            x2={p.x2}
            y2={p.y2}
            stroke="#5A614D"
            strokeWidth="3"
          />
          {/* Angle text */}
          <text
            x={p.x + 14}
            y="72"
            fill="#1C1B19"
            fontFamily="monospace"
            fontSize="18"
            fontWeight="700"
          >
            {p.angle}
          </text>
          <text
            x={p.x + 14}
            y="172"
            fill="#5A614D"
            fontFamily="monospace"
            fontSize="10"
            fontWeight="600"
          >
            {p.label}
          </text>
          <text x={p.x + 14} y="188" fill="#635E56" fontFamily="sans-serif" fontSize="10.5">
            {p.desc}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function OverTileMeshSvg() {
  return (
    <svg
      viewBox="0 0 720 250"
      role="img"
      aria-label="Comparison diagram showing grout telegraphing without mesh versus dead-flat plane with flush-fill and 160 gsm fiberglass mesh"
      className="h-auto w-full border border-hairline bg-plaster"
    >
      <rect width="720" height="250" fill="#F4F1EC" />
      <text x="20" y="26" fill="#5A614D" fontFamily="monospace" fontSize="11" fontWeight="600">
        FIG. T-03 // OVER-TILE GROUT BRIDGING: WHY FLUSH-FILL + 160 GSM MESH IS MANDATORY
      </text>
      <line x1="20" y1="36" x2="700" y2="36" stroke="#D6CFC4" strokeWidth="1" />

      {/* Left: Failure Mode */}
      <rect x="20" y="50" width="330" height="182" fill="#EAE5DC" fillOpacity="0.4" stroke="#D6CFC4" />
      <text x="34" y="72" fill="#1C1B19" fontFamily="monospace" fontSize="10.5" fontWeight="700">
        WRONG // NO FLUSH-FILL &amp; NO MESH
      </text>
      {/* Existing Tiles */}
      <rect x="34" y="160" width="136" height="44" fill="#D6CFC4" stroke="#1C1B19" />
      <rect x="196" y="160" width="136" height="44" fill="#D6CFC4" stroke="#1C1B19" />
      {/* Recessed grout */}
      <rect x="170" y="176" width="26" height="28" fill="#635E56" />
      {/* Dipping mortar overlay */}
      <path
        d="M34 138 L160 138 Q183 152 206 138 L332 138 L332 160 L196 160 L196 176 L170 176 L170 160 L34 160 Z"
        fill="#B3967E"
        fillOpacity="0.5"
        stroke="#1C1B19"
      />
      <text x="112" y="118" fill="#1C1B19" fontFamily="monospace" fontSize="9.5">
        SHRINKAGE DIP + SHADOW
      </text>
      <line x1="183" y1="123" x2="183" y2="144" stroke="#1C1B19" strokeWidth="1" />
      <text x="34" y="220" fill="#635E56" fontFamily="sans-serif" fontSize="10">
        Thicker mortar over open grout cures slower &amp; telegraphs grid lines.
      </text>

      {/* Right: CALTEN Approved Spec */}
      <rect x="370" y="50" width="330" height="182" fill="#F4F1EC" stroke="#5A614D" strokeWidth="1.2" />
      <text x="384" y="72" fill="#5A614D" fontFamily="monospace" fontSize="10.5" fontWeight="700">
        CALTEN SPEC // FLUSH-FILL + 160 GSM AR MESH
      </text>
      {/* Existing Tiles */}
      <rect x="384" y="160" width="136" height="44" fill="#D6CFC4" stroke="#1C1B19" />
      <rect x="546" y="160" width="136" height="44" fill="#D6CFC4" stroke="#1C1B19" />
      {/* Flush filled grout */}
      <rect x="520" y="160" width="26" height="44" fill="#635E56" />
      {/* Dead-flat base + mesh + finish */}
      <rect x="384" y="132" width="298" height="28" fill="#EAE5DC" stroke="#1C1B19" />
      <line x1="386" y1="146" x2="680" y2="146" stroke="#5A614D" strokeWidth="2" strokeDasharray="5 3" />
      <rect x="384" y="120" width="298" height="12" fill="#B3967E" fillOpacity="0.55" stroke="#1C1B19" />
      <text x="438" y="110" fill="#5A614D" fontFamily="monospace" fontSize="9.5" fontWeight="600">
        DEAD-FLAT MONOLITHIC PLANE (0 GROUT SHADOW)
      </text>
      <text x="384" y="220" fill="#635E56" fontFamily="sans-serif" fontSize="10">
        Uniform base thickness + continuous 160 gsm mesh locks tiles together.
      </text>
    </svg>
  );
}

export function GfrcMoldCrossSectionSvg() {
  return (
    <svg
      viewBox="0 0 720 260"
      role="img"
      aria-label="System 03 GFRC cast-face-down melamine mold cross-section showing 3 mm face coat and 12 to 15 mm AR glass fiber backer coat"
      className="h-auto w-full border border-hairline bg-plaster"
    >
      <rect width="720" height="260" fill="#F4F1EC" />
      <text x="20" y="26" fill="#5A614D" fontFamily="monospace" fontSize="11" fontWeight="600">
        FIG. T-04 // SYSTEM 03 GFRC CAST-FACE-DOWN MOLD CROSS-SECTION (15–18 MM TOTAL)
      </text>
      <line x1="20" y1="36" x2="700" y2="36" stroke="#D6CFC4" strokeWidth="1" />

      {/* Melamine Form Base & Side Walls */}
      <rect x="44" y="196" width="320" height="22" fill="#1C1B19" />
      <rect x="44" y="96" width="18" height="100" fill="#1C1B19" />
      <rect x="346" y="96" width="18" height="100" fill="#1C1B19" />
      <text x="122" y="211" fill="#F4F1EC" fontFamily="monospace" fontSize="10">
        3/4 IN MELAMINE MOLD (CAST FACE DOWN)
      </text>

      {/* 3 mm Un-fibered Face Coat */}
      <rect x="62" y="176" width="284" height="20" fill="#B3967E" fillOpacity="0.6" stroke="#1C1B19" />

      {/* 12-15 mm AR Glass Fiber Backer Coat */}
      <rect x="62" y="114" width="284" height="62" fill="#EAE5DC" stroke="#1C1B19" />
      {/* Chopped AR fiber strokes */}
      <g stroke="#5A614D" strokeWidth="1.5">
        <line x1="80" y1="132" x2="104" y2="128" />
        <line x1="125" y1="150" x2="152" y2="142" />
        <line x1="175" y1="128" x2="198" y2="136" />
        <line x1="215" y1="156" x2="245" y2="150" />
        <line x1="265" y1="130" x2="294" y2="138" />
        <line x1="302" y1="158" x2="328" y2="148" />
        <line x1="94" y1="162" x2="118" y2="154" />
        <line x1="160" y1="164" x2="188" y2="158" />
      </g>

      {/* Callouts on Right */}
      <line x1="346" y1="144" x2="395" y2="144" stroke="#5A614D" strokeWidth="1" />
      <text x="404" y="136" fill="#5A614D" fontFamily="monospace" fontSize="11" fontWeight="600">
        BACKER COAT (12–15 MM)
      </text>
      <text x="404" y="150" fill="#635E56" fontFamily="sans-serif" fontSize="10.5">
        3%–5% 3/4 in AR Glass Fibers (≥16% ZrO₂)
      </text>
      <text x="404" y="164" fill="#635E56" fontFamily="sans-serif" fontSize="10.5">
        Hand-packed + rolled with ribbed compaction roller
      </text>

      <line x1="346" y1="186" x2="395" y2="186" stroke="#1C1B19" strokeWidth="1" />
      <text x="404" y="185" fill="#1C1B19" fontFamily="monospace" fontSize="11" fontWeight="600">
        FACE COAT (3 MM — ZERO FIBERS)
      </text>
      <text x="404" y="199" fill="#635E56" fontFamily="sans-serif" fontSize="10.5">
        PCE fluid mix (0.32 w/c) brushed/misted for glass-smooth face
      </text>

      <text x="404" y="90" fill="#1C1B19" fontFamily="monospace" fontSize="10.5" fontWeight="600">
        DEMOLD @ 24 HRS → FLIP → 2K MATTE PU SEAL
      </text>
      <text x="404" y="105" fill="#635E56" fontFamily="sans-serif" fontSize="10.5">
        Half the weight of 2 in steel-rebar concrete; zero rebar rust
      </text>
    </svg>
  );
}
