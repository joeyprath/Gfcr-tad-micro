"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, XOctagon } from "lucide-react";

type SurfaceKey =
  | "ceramic-tile"
  | "travertine"
  | "laminate"
  | "kerdi-board"
  | "cement-board"
  | "drywall"
  | "concrete-slab"
  | "plywood";

type ZoneKey = "wet-room" | "countertop" | "dry-wall";

const SURFACES: { key: SurfaceKey; label: string }[] = [
  { key: "ceramic-tile", label: "Ceramic / Porcelain Tile" },
  { key: "travertine", label: "Travertine / Natural Stone" },
  { key: "laminate", label: "Laminate Countertop" },
  { key: "kerdi-board", label: "Kerdi-Board / Foam Backer" },
  { key: "cement-board", label: "Cement Board (Durock / Hardie)" },
  { key: "drywall", label: "Greenboard / Drywall" },
  { key: "concrete-slab", label: "Interior Concrete Slab" },
  { key: "plywood", label: "Plywood / Wood Subfloor" },
];

const ZONES: { key: ZoneKey; label: string }[] = [
  { key: "wet-room", label: "Walk-In Shower / Wet Room" },
  { key: "countertop", label: "Kitchen Countertop / Vanity" },
  { key: "dry-wall", label: "Dry Wall / Fireplace" },
];

interface VerdictResult {
  status: "APPROVED" | "CONDITIONAL" | "STOP — DO NOT APPLY";
  headline: string;
  explanation: string;
  checklist: string[];
  recommendedKit: string;
  kitHref: string;
  playbookHref?: string;
}

function evaluateSurface(surface: SurfaceKey, zone: ZoneKey): VerdictResult {
  if (surface === "drywall" && zone === "wet-room") {
    return {
      status: "STOP — DO NOT APPLY",
      headline: "Never apply microcement over drywall or greenboard inside a shower.",
      explanation:
        "Paper-faced gypsum swells and delaminates behind wet-zone finishes and violates U.S. plumbing codes. Demo shower walls to studs and hang cement board or Kerdi-Board + ANSI A118.10 waterproofing first.",
      checklist: [
        "Remove greenboard/drywall in direct spray zones down to framing.",
        "Install 1/2 in cement board or waterproof foam backer (studs 16 in O.C.).",
        "Apply continuous ANSI A118.10 membrane (Kerdi, Hydro Ban, or RedGard).",
        "Then proceed with CALTEN 01 / PRIME + 160 gsm mesh + System 01.",
      ],
      recommendedKit: "System 01 Wet Room Kit ($545) — after replacing backer",
      kitHref: "/products#wet-room-kit",
      playbookHref: "/over/greenboard-drywall",
    };
  }

  if (surface === "plywood") {
    return {
      status: "STOP — DO NOT APPLY",
      headline: "Do not trowel microcement directly over bare plywood.",
      explanation:
        "Wood expands and contracts across seasons and absorbs water from wet cement, causing immediate delamination and cracking. Install an uncoupling cement board (1/4–1/2 in) glued & screwed over L/360 stiff framing first.",
      checklist: [
        "Confirm floor or counter framing meets L/360 minimum stiffness.",
        "Thin-set and screw 1/4 in or 1/2 in cement board over the plywood.",
        "Tape all board joints with alkali-resistant mesh tape (plus ANSI A118.10 membrane in wet zones).",
        "Apply CALTEN 01 / PRIME, 160 gsm mesh base, finish coats, and 2K matte sealer.",
      ],
      recommendedKit:
        zone === "countertop"
          ? "System 02 Countertop Kit ($245) — over cement board"
          : "System 01 Wet Room Kit ($545) — over waterproofed backer",
      kitHref:
        zone === "countertop"
          ? "/products#countertop-kit"
          : "/products#wet-room-kit",
      playbookHref: "/specs#substrate-matrix",
    };
  }

  if (surface === "travertine") {
    return {
      status: "CONDITIONAL",
      headline: "Approved only after alkaline stripping and 60-grit diamond grinding.",
      explanation:
        "Natural travertine pores trap years of stone sealers and soap tallow that block primer bond. Grind the surface crust open until water drops absorb in <30 seconds, flush-fill open pits, and waterproof older showers.",
      checklist: [
        "Strip old stone sealers/soap film with high-pH degreaser and rinse clean.",
        "Diamond-grind stone face with 40–60 grit cup wheel until absorbent.",
        "Flush-fill open travertine voids; roll liquid ANSI A118.10 membrane in wet zones.",
        "Apply 01 / PRIME + full 160 gsm AR mesh in Base Pass 1.",
      ],
      recommendedKit:
        zone === "countertop"
          ? "System 02 Countertop Kit ($245)"
          : "System 01 Wet Room Kit ($545)",
      kitHref:
        zone === "countertop"
          ? "/products#countertop-kit"
          : "/products#wet-room-kit",
      playbookHref: "/over/travertine-shower",
    };
  }

  if (surface === "concrete-slab") {
    return {
      status: "CONDITIONAL",
      headline: "Approved over cured (>28-day) slabs once moisture & control joints are verified.",
      explanation:
        "Slab-on-grade concrete can push hydrostatic moisture vapor up through 2K sealers, and saw-cut control joints will crack any 2 mm topping that bridges them.",
      checklist: [
        "Verify slab is >28 days cured and passes 24-hr plastic-sheet moisture check (<75% RH).",
        "Diamond-profile laitance and old curing sealers to CSP 1–2.",
        "Apply 01 / PRIME + 160 gsm AR mesh; honor every saw-cut control joint cleanly to surface.",
        "Use System 02 Hard-Shell Microcement for high-traffic abrasion resistance.",
      ],
      recommendedKit: "System 02 Hard-Shell Kit ($245 / 50 sq ft)",
      kitHref: "/products#countertop-kit",
      playbookHref: "/over/concrete-slab",
    };
  }

  if (surface === "laminate") {
    return {
      status: zone === "wet-room" ? "STOP — DO NOT APPLY" : "APPROVED",
      headline:
        zone === "wet-room"
          ? "Laminate is not approved inside direct shower spray zones."
          : "Approved for seamless zero-demo kitchen countertops & vanities.",
      explanation:
        zone === "wet-room"
          ? "Particleboard cores swell permanently under shower water. Use cement or foam backer + ANSI A118.10 membrane in showers."
          : "Once glossy Formica® is scuffed dull with 60-grit orbital sandpaper and raw sink cutouts are sealed with 100% silicone, CALTEN System 02 bonds permanently at 2.0 mm.",
      checklist: [
        "Re-glue any loose seams and verify solid, dry particleboard core.",
        "Orbital sand 100% of laminate glossy finish with 60-grit; seal raw sink cutouts with silicone.",
        "Roll undiluted 01 / PRIME quartz contact primer (dry 90 min).",
        "Embed fiberglass mesh over deck & edges in System 02 Base, finish, and seal with 2K Matte PU.",
      ],
      recommendedKit: "System 02 Countertop / Vanity Kit ($245 · 50 sq ft)",
      kitHref: "/products#countertop-kit",
      playbookHref: "/over/laminate-countertops",
    };
  }

  if (surface === "kerdi-board" || surface === "cement-board") {
    return {
      status: "APPROVED",
      headline: "Ideal architectural substrate once seams are banded and waterproofed.",
      explanation:
        zone === "wet-room"
          ? "Complete ANSI A118.10 seam banding (or liquid membrane over cement board), feather seam ridges wide, and embed full 160 gsm fiberglass mesh so foam/board joints never telegraph."
          : "Tape board joints flush with alkali-resistant mesh, roll 01 / PRIME, and trowel two base and two finish passes.",
      checklist: [
        zone === "wet-room"
          ? "Complete ANSI A118.10 waterproofing over all seams, corners & screw heads."
          : "Alkali-tape and thinset all board seams dead-flat.",
        "Feather seam ridges 8–10 in wide so raking light shows zero humps.",
        "Roll 01 / PRIME + laminate continuous 160 gsm AR mesh in Base Pass 1.",
        "Apply two pigmented Finish passes and two thin coats of 2K Matte PU.",
      ],
      recommendedKit:
        zone === "countertop"
          ? "System 02 Countertop Kit ($245)"
          : "System 01 Wet Room Kit ($545)",
      kitHref:
        zone === "countertop"
          ? "/products#countertop-kit"
          : "/products#wet-room-kit",
      playbookHref: "/over/kerdi-board",
    };
  }

  if (surface === "drywall") {
    return {
      status: "APPROVED",
      headline: "Approved for dry powder rooms, living walls, and fireplace surrounds.",
      explanation:
        "Level 3–4 taped drywall is an easy dry-zone substrate once porous joint compound is sealed with 01 / PRIME to prevent flashing.",
      checklist: [
        "Strip loose flaking paint or wallpaper glue; confirm drywall screws are snug.",
        "Roll 01 / PRIME across painted board and mudded joints (may dilute 10% water on bare gypsum).",
        "Embed fiberglass mesh over seams (or full wall) in Base Pass 1.",
        "Apply two pigmented Finish passes and 1–2 coats of 2K Matte PU for washability.",
      ],
      recommendedKit: "System 01 Wet Room Kit ($545 · 150 sq ft) or $245 50 sq ft Kit",
      kitHref: "/products#wet-room-kit",
      playbookHref: "/over/greenboard-drywall",
    };
  }

  // Default: ceramic-tile
  return {
    status: "APPROVED",
    headline: "Approved zero-demo overlay over sound ceramic or porcelain tile.",
    explanation:
      zone === "wet-room"
        ? "Tap-test for hollow tiles, diamond-scuff the glaze, flush-fill deep grout lines, and verify intact waterproofing behind the tile (or roll liquid ANSI A118.10 membrane over abraded tile) before priming."
        : "Degrease, 60-grit diamond-scuff the glaze, flush-fill grout lines, and embed 160 gsm fiberglass mesh so grout lines never ghost through.",
    checklist: [
      "Tap-test every tile and reset hollow spots; razor-remove 100% of old silicone caulk.",
      "Degrease and 60-grit diamond-abrade glossy glaze; flush-fill deep grout joints.",
      "Roll undiluted 01 / PRIME (plus liquid ANSI A118.10 membrane if wet-zone waterproofing is unknown).",
      "Embed full 160 gsm AR mesh in Base Pass 1, apply Base 2, 2 Finish coats, and 2K Matte PU.",
    ],
    recommendedKit:
      zone === "countertop"
        ? "System 02 Countertop Kit ($245 · 50 sq ft)"
        : "System 01 Wet Room Kit ($545 · 150 sq ft)",
    kitHref:
      zone === "countertop"
        ? "/products#countertop-kit"
        : "/products#wet-room-kit",
    playbookHref: "/over/ceramic-tile",
  };
}

export function SurfaceChecker() {
  const [surface, setSurface] = useState<SurfaceKey>("ceramic-tile");
  const [zone, setZone] = useState<ZoneKey>("wet-room");

  const verdict = evaluateSurface(surface, zone);

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
      {/* Left Selection Steps */}
      <div className="space-y-10 lg:col-span-6">
        <fieldset>
          <legend className="eyebrow">01 · What is on your surface right now?</legend>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {SURFACES.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setSurface(s.key)}
                aria-pressed={surface === s.key}
                className={`rounded-[2px] border px-4 py-3.5 text-left text-sm transition-colors ${
                  surface === s.key
                    ? "border-ink bg-ink text-plaster"
                    : "border-hairline bg-plaster text-ink hover:border-ink"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="eyebrow">02 · Where is the project?</legend>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {ZONES.map((z) => (
              <button
                key={z.key}
                type="button"
                onClick={() => setZone(z.key)}
                aria-pressed={zone === z.key}
                className={`rounded-[2px] border px-4 py-3.5 text-left text-sm transition-colors ${
                  zone === z.key
                    ? "border-ink bg-ink text-plaster"
                    : "border-hairline bg-plaster text-ink hover:border-ink"
                }`}
              >
                {z.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Right Instant Engineering Verdict */}
      <div className="lg:col-span-6">
        <div className="border border-ink bg-surface p-6 sm:p-10">
          <div className="flex items-center gap-2">
            {verdict.status === "APPROVED" && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-olive px-3.5 py-1 text-xs font-medium text-plaster">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {verdict.status}
              </span>
            )}
            {verdict.status === "CONDITIONAL" && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink bg-plaster px-3.5 py-1 text-xs font-medium text-ink">
                <AlertTriangle className="h-3.5 w-3.5 text-olive" />
                {verdict.status}
              </span>
            )}
            {verdict.status === "STOP — DO NOT APPLY" && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1 text-xs font-medium text-plaster">
                <XOctagon className="h-3.5 w-3.5" />
                {verdict.status}
              </span>
            )}
          </div>

          <h2 className="mt-5 text-2xl sm:text-3xl">{verdict.headline}</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            {verdict.explanation}
          </p>

          <div className="mt-8 border-t border-hairline pt-6">
            <p className="eyebrow">Required prep sequence</p>
            <ol className="mt-4 list-decimal space-y-2.5 pl-4 text-sm leading-relaxed text-ink">
              {verdict.checklist.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="mt-8 border-t border-hairline pt-6">
            <p className="eyebrow">Recommended system</p>
            <p className="mt-1 text-sm font-medium text-ink">
              {verdict.recommendedKit}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Link
                href="/order?sku=sample-box"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-plaster hover:bg-olive"
              >
                <span>Test with $59 Sample Box</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              {verdict.playbookHref && (
                <Link
                  href={verdict.playbookHref}
                  className="link-underline text-sm text-ink"
                >
                  Full surface playbook
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
