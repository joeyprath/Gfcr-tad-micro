"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calculator, Printer } from "lucide-react";
import { buildStripeCheckoutUrl } from "@/config/products";

const MOLD_PRESETS = [
  { label: "36×22 in Bath Vanity", length: 36, width: 22, dropFt: 5 },
  { label: "72×24 in Double Vanity", length: 72, width: 24, dropFt: 8 },
  { label: "96×36 in Kitchen Island", length: 96, width: 36, dropFt: 22 },
  { label: "48×18 in Fireplace Hearth", length: 48, width: 18, dropFt: 8 },
];

export function GfrcCalculator() {
  const [lengthIn, setLengthIn] = useState<string>("72");
  const [widthIn, setWidthIn] = useState<string>("24");
  const [backerThicknessIn, setBackerThicknessIn] = useState<string>("0.75");
  const [dropLinearFt, setDropLinearFt] = useState<string>("8");
  const [dropHeightIn, setDropHeightIn] = useState<string>("2");
  const [fiberPercent, setFiberPercent] = useState<number>(4);
  const [wcRatio, setWcRatio] = useState<number>(0.32);
  const [pigmentPercent, setPigmentPercent] = useState<number>(2.5);
  const [includeWaste, setIncludeWaste] = useState<boolean>(true);

  const L = Math.max(6, Number.parseFloat(lengthIn) || 0);
  const W = Math.max(6, Number.parseFloat(widthIn) || 0);
  const thickBacker = Math.max(0.375, Math.min(2, Number.parseFloat(backerThicknessIn) || 0.75));
  const dropFt = Math.max(0, Number.parseFloat(dropLinearFt) || 0);
  const dropH = Math.max(0, Number.parseFloat(dropHeightIn) || 0);

  const deckSqFt = (L * W) / 144;
  const dropSqFt = (dropFt * dropH) / 12;
  const netAreaSqFt = deckSqFt + dropSqFt;
  const grossAreaSqFt = includeWaste ? netAreaSqFt * 1.12 : netAreaSqFt;

  // Standard GFRC densities: ~132 lbs / cu ft wet mix
  // Face Coat: 1/8 in (0.125 in = 0.01042 ft) -> ~1.38 lbs total wet mix per sq ft
  // Backer Coat: backerThicknessIn (default 0.75 in = 0.0625 ft) -> ~8.25 lbs per sq ft
  const faceVolumeCuFt = (grossAreaSqFt * 0.125) / 12;
  const backerVolumeCuFt = (grossAreaSqFt * thickBacker) / 12;
  const totalVolumeCuFt = faceVolumeCuFt + backerVolumeCuFt;

  const faceTotalLbs = faceVolumeCuFt * 132;
  const backerTotalLbs = backerVolumeCuFt * 132;
  const curedSlabWeightLbs = Math.round(totalVolumeCuFt * 124);
  const solidRebarEquivalentLbs = Math.round(((netAreaSqFt * 2) / 12) * 145);

  // Split 1:1 White Portland : 50-Grit Sand + CALTEN System 03 Admixture (8% of cement+sand dry weight) + Water (wcRatio * cement)
  const calcBatch = (totalWetLbs: number, includeFibers: boolean) => {
    // Let C = cement lbs, S = sand lbs = C, Admix = 0.16 * C (8% of 2C), Water = wcRatio * C, Fibers = (fiberPercent/100) * total
    const fiberMultiplier = includeFibers ? 1 - fiberPercent / 100 : 1;
    const pasteAndAggLbs = totalWetLbs * fiberMultiplier;
    const denominator = 2 + 0.16 + wcRatio + pigmentPercent / 100;
    const cementLbs = pasteAndAggLbs / denominator;
    const sandLbs = cementLbs;
    const admixLbs = cementLbs * 0.16;
    const waterLbs = cementLbs * wcRatio;
    const pigmentLbs = cementLbs * (pigmentPercent / 100);
    const fiberLbs = includeFibers ? totalWetLbs * (fiberPercent / 100) : 0;

    return {
      cementLbs,
      sandLbs,
      admixLbs,
      waterLbs,
      pigmentLbs,
      fiberLbs,
    };
  };

  const face = calcBatch(faceTotalLbs, false);
  const backer = calcBatch(backerTotalLbs, true);

  const totalDryLocalLbs =
    face.cementLbs + face.sandLbs + backer.cementLbs + backer.sandLbs;
  const totalFiberLbs = backer.fiberLbs;

  const admixturePacksNeeded = Math.max(1, Math.ceil(totalDryLocalLbs / 150));
  const fiberBagsNeeded = Math.max(1, Math.ceil(totalFiberLbs / 5));

  const fmtLbsAndGrams = (lbs: number) =>
    `${lbs.toFixed(1)} lb (${Math.round(lbs * 453.592).toLocaleString()} g)`;

  return (
    <div className="grid grid-cols-1 border border-hairline bg-plaster lg:grid-cols-12">
      {/* Left Inputs */}
      <div className="no-print border-b border-hairline p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
          <Calculator className="h-3.5 w-3.5 text-olive" aria-hidden="true" />
          <span>MOLD GEOMETRY &amp; MIX PARAMETERS</span>
        </div>

        {/* Presets */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {MOLD_PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setLengthIn(String(p.length));
                setWidthIn(String(p.width));
                setDropLinearFt(String(p.dropFt));
              }}
              className="rounded-[2px] border border-hairline bg-surface px-2.5 py-1 font-mono text-[10px] text-muted hover:border-ink hover:text-ink"
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="gfrc-length"
              className="block font-mono text-[10px] text-ink uppercase"
            >
              Mold Length (in)
            </label>
            <input
              id="gfrc-length"
              type="number"
              min={6}
              max={240}
              value={lengthIn}
              onChange={(e) => setLengthIn(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-[2px] border border-ink bg-plaster px-3 font-mono text-sm font-semibold tabular-specs"
            />
          </div>
          <div>
            <label
              htmlFor="gfrc-width"
              className="block font-mono text-[10px] text-ink uppercase"
            >
              Mold Width (in)
            </label>
            <input
              id="gfrc-width"
              type="number"
              min={6}
              max={120}
              value={widthIn}
              onChange={(e) => setWidthIn(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-[2px] border border-ink bg-plaster px-3 font-mono text-sm font-semibold tabular-specs"
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          <div>
            <label
              htmlFor="gfrc-backer"
              className="block font-mono text-[10px] text-muted uppercase"
            >
              Backer (in)
            </label>
            <input
              id="gfrc-backer"
              type="number"
              step={0.125}
              min={0.375}
              max={2}
              value={backerThicknessIn}
              onChange={(e) => setBackerThicknessIn(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-[2px] border border-hairline bg-surface px-2.5 font-mono text-xs font-medium tabular-specs"
            />
          </div>
          <div>
            <label
              htmlFor="gfrc-drop-ft"
              className="block font-mono text-[10px] text-muted uppercase"
            >
              Drop Edge (ft)
            </label>
            <input
              id="gfrc-drop-ft"
              type="number"
              min={0}
              max={100}
              value={dropLinearFt}
              onChange={(e) => setDropLinearFt(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-[2px] border border-hairline bg-surface px-2.5 font-mono text-xs font-medium tabular-specs"
            />
          </div>
          <div>
            <label
              htmlFor="gfrc-drop-h"
              className="block font-mono text-[10px] text-muted uppercase"
            >
              Drop Ht (in)
            </label>
            <input
              id="gfrc-drop-h"
              type="number"
              min={0}
              max={36}
              value={dropHeightIn}
              onChange={(e) => setDropHeightIn(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-[2px] border border-hairline bg-surface px-2.5 font-mono text-xs font-medium tabular-specs"
            />
          </div>
        </div>

        {/* Fiber %, Water/Cement Ratio, Pigment % */}
        <div className="mt-6 space-y-4 border-t border-hairline pt-5">
          <div>
            <div className="flex justify-between font-mono text-[10px] uppercase">
              <span className="text-ink">AR Glass Fiber Load (Backer)</span>
              <span className="font-semibold text-olive">{fiberPercent}%</span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {[3, 4, 5].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setFiberPercent(pct)}
                  className={`h-9 rounded-[2px] border font-mono text-xs ${
                    fiberPercent === pct
                      ? "border-ink bg-ink text-plaster"
                      : "border-hairline bg-surface text-ink"
                  }`}
                >
                  {pct}% ZrO₂
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="gfrc-wc"
                className="block font-mono text-[10px] text-muted uppercase"
              >
                Water/Cement (PCE)
              </label>
              <select
                id="gfrc-wc"
                value={wcRatio}
                onChange={(e) => setWcRatio(Number(e.target.value))}
                className="mt-1.5 h-10 w-full rounded-[2px] border border-hairline bg-surface px-2.5 font-mono text-xs"
              >
                <option value={0.31}>0.31 (Stiff High-Strength)</option>
                <option value={0.32}>0.32 (Standard Fluid)</option>
                <option value={0.34}>0.34 (High Flow Face)</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="gfrc-pigment"
                className="block font-mono text-[10px] text-muted uppercase"
              >
                Iron-Oxide Pigment
              </label>
              <select
                id="gfrc-pigment"
                value={pigmentPercent}
                onChange={(e) => setPigmentPercent(Number(e.target.value))}
                className="mt-1.5 h-10 w-full rounded-[2px] border border-hairline bg-surface px-2.5 font-mono text-xs"
              >
                <option value={0}>0% (Natural White)</option>
                <option value={1}>1.0% (Chalk)</option>
                <option value={2.5}>2.5% (Raw Clay)</option>
                <option value={3.2}>3.2% (Aged Olive)</option>
                <option value={4}>4.0% (Basalt)</option>
              </select>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 text-xs text-ink">
            <input
              type="checkbox"
              checked={includeWaste}
              onChange={(e) => setIncludeWaste(e.target.checked)}
              className="h-4 w-4 accent-olive"
            />
            <span>Include 12% mixer &amp; bucket cling allowance</span>
          </label>
        </div>
      </div>

      {/* Right Output: Shop Batch Weight Ticket */}
      <div className="print-sheet flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
            <div>
              <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-olive uppercase">
                CALTEN SYSTEM 03 // SHOP BATCH SHEET
              </span>
              <h2 className="mt-1 text-lg font-semibold text-ink">
                {L}&Prime; × {W}&Prime; Mold ({netAreaSqFt.toFixed(1)} sq ft net
                w/ drops)
              </h2>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex h-9 items-center gap-1.5 rounded-[2px] border border-ink bg-surface px-3 font-mono text-[11px] font-medium text-ink uppercase hover:bg-ink hover:text-plaster"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print Batch Sheet</span>
            </button>
          </div>

          {/* Weight & Volume Telemetry */}
          <dl className="mt-5 grid grid-cols-3 divide-x divide-hairline border border-hairline bg-surface text-center font-mono tabular-specs">
            <div className="p-3">
              <dt className="text-[10px] text-muted">CAST VOLUME</dt>
              <dd className="mt-0.5 text-sm font-semibold text-ink">
                {totalVolumeCuFt.toFixed(2)} cu ft
              </dd>
            </div>
            <div className="p-3">
              <dt className="text-[10px] text-muted">EST. GFRC WEIGHT</dt>
              <dd className="mt-0.5 text-sm font-semibold text-olive">
                ~{curedSlabWeightLbs} lbs
              </dd>
            </div>
            <div className="p-3">
              <dt className="text-[10px] text-muted">VS. 2&Prime; REBAR SLAB</dt>
              <dd className="mt-0.5 text-sm font-semibold text-muted line-through">
                ~{solidRebarEquivalentLbs} lbs
              </dd>
            </div>
          </dl>

          {/* Batch Table: Face Coat + Backer Coat */}
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Face Coat */}
            <div className="border border-hairline bg-plaster">
              <div className="border-b border-hairline bg-surface px-4 py-2.5">
                <span className="font-mono text-[10px] font-semibold text-olive uppercase">
                  BATCH A // 3 MM FACE COAT (ZERO FIBERS)
                </span>
              </div>
              <dl className="divide-y divide-hairline px-4 text-xs tabular-specs">
                <div className="flex justify-between py-2">
                  <dt className="text-muted">White Portland (ASTM C150)</dt>
                  <dd className="font-mono font-medium text-ink">
                    {fmtLbsAndGrams(face.cementLbs)}
                  </dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-muted">50-Grit Silica / Marble Sand</dt>
                  <dd className="font-mono font-medium text-ink">
                    {fmtLbsAndGrams(face.sandLbs)}
                  </dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-muted">CALTEN Sys 03 Admixture</dt>
                  <dd className="font-mono font-semibold text-olive">
                    {fmtLbsAndGrams(face.admixLbs)}
                  </dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-muted">Iron-Oxide Pigment ({pigmentPercent}%)</dt>
                  <dd className="font-mono text-ink">
                    {fmtLbsAndGrams(face.pigmentLbs)}
                  </dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-muted">Cool Potable Water ({wcRatio} w/c)</dt>
                  <dd className="font-mono font-medium text-ink">
                    {fmtLbsAndGrams(face.waterLbs)}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Backer Coat */}
            <div className="border border-hairline bg-plaster">
              <div className="border-b border-hairline bg-surface px-4 py-2.5">
                <span className="font-mono text-[10px] font-semibold text-olive uppercase">
                  BATCH B // {thickBacker}&Prime; BACKER ({fiberPercent}% AR FIBER)
                </span>
              </div>
              <dl className="divide-y divide-hairline px-4 text-xs tabular-specs">
                <div className="flex justify-between py-2">
                  <dt className="text-muted">White Portland (ASTM C150)</dt>
                  <dd className="font-mono font-medium text-ink">
                    {fmtLbsAndGrams(backer.cementLbs)}
                  </dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-muted">50-Grit Silica / Marble Sand</dt>
                  <dd className="font-mono font-medium text-ink">
                    {fmtLbsAndGrams(backer.sandLbs)}
                  </dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-muted">CALTEN Sys 03 Admixture</dt>
                  <dd className="font-mono font-semibold text-olive">
                    {fmtLbsAndGrams(backer.admixLbs)}
                  </dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-ink font-medium">3/4&Prime; ZrO₂ AR Glass Fibers</dt>
                  <dd className="font-mono font-semibold text-olive">
                    {fmtLbsAndGrams(backer.fiberLbs)}
                  </dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-muted">Cool Potable Water ({wcRatio} w/c)</dt>
                  <dd className="font-mono font-medium text-ink">
                    {fmtLbsAndGrams(backer.waterLbs)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Kit Recommendation */}
          <div className="mt-6 border border-ink bg-surface p-4 text-xs">
            <p className="font-mono text-[10px] font-semibold tracking-[0.1em] text-olive uppercase">
              RECOMMENDED CALTEN SYSTEM 03 ORDER
            </p>
            <p className="mt-1 text-ink">
              <strong>
                {admixturePacksNeeded}× GFRC Face &amp; Backer Admixture Pack
              </strong>{" "}
              (${admixturePacksNeeded * 165}) +{" "}
              <strong>{fiberBagsNeeded}× 5-lb AR Glass Fiber Bag</strong> ($
              {fiberBagsNeeded * 39}) + ~{Math.ceil(totalDryLocalLbs)} lbs local
              1:1 White Portland &amp; 50-grit sand.
            </p>
          </div>
        </div>

        {/* Action Bar */}
        <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
          <Link
            href="/learn#gfrc-history"
            className="font-mono text-[11px] text-muted uppercase underline-offset-4 hover:text-ink hover:underline"
          >
            Read GFRC Chemistry Guide
          </Link>
          <a
            href={buildStripeCheckoutUrl("gfrc-admixture-pack")}
            className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-ink bg-ink px-4 text-xs font-medium tracking-[0.06em] text-plaster uppercase hover:border-olive hover:bg-olive"
          >
            <span>Order System 03 GFRC Pack ($165)</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
