"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Briefcase, Calculator, MapPin, Printer } from "lucide-react";
import {
  MINERAL_COLORS,
  buildStripeCheckoutUrl,
  calculateProjectCoverage,
  type ColorId,
  type ProjectApplication,
} from "@/config/products";
import { calculateLocalPickList } from "@/lib/supplyFinder";

const PRESETS: { label: string; sqFt: number; app: ProjectApplication }[] = [
  { label: "Kitchen / Vanity (45 sq ft)", sqFt: 45, app: "countertop" },
  { label: "Alcove Tub / Shower (95 sq ft)", sqFt: 95, app: "wet-room" },
  { label: "Walk-In Shower (135 sq ft)", sqFt: 135, app: "wet-room" },
  { label: "Full Wet Room (260 sq ft)", sqFt: 260, app: "wet-room" },
];

const LABOR_PRESETS = [35, 45, 58];

export function CoverageCalculator() {
  const [sqFtInput, setSqFtInput] = useState<string>("135");
  const [application, setApplication] =
    useState<ProjectApplication>("wet-room");
  const [includeWaste, setIncludeWaste] = useState<boolean>(true);
  const [colorId, setColorId] = useState<ColorId>("aged-olive");

  // Contractor Mode & Pro Quote Export State
  const [contractorMode, setContractorMode] = useState<boolean>(false);
  const [laborRateInput, setLaborRateInput] = useState<string>("45");
  const [useTradeDiscount, setUseTradeDiscount] = useState<boolean>(true);
  const [projectRef, setProjectRef] = useState<string>(
    "Primary Bath Wet Room Overlay"
  );
  const [preparedBy, setPreparedBy] = useState<string>("");

  const parsedSqFt = Number.parseInt(sqFtInput, 10);
  const safeSqFt = Number.isNaN(parsedSqFt) ? 10 : parsedSqFt;

  const parsedLabor = Number.parseFloat(laborRateInput);
  const safeLaborRate = Number.isNaN(parsedLabor)
    ? 0
    : Math.max(0, Math.min(250, parsedLabor));

  const result = calculateProjectCoverage(safeSqFt, application, includeWaste);
  const localPickList = calculateLocalPickList(safeSqFt, application);

  const activeColor =
    MINERAL_COLORS.find((c) => c.id === colorId) ?? MINERAL_COLORS[1];
  const recommendedStripeUrl = buildStripeCheckoutUrl(
    result.primaryProductId,
    colorId
  );

  // Contractor pricing calculation (25% Trade discount option on CALTEN kits)
  const effectiveCalxKitCost =
    contractorMode && useTradeDiscount
      ? Number((result.calxConcentrateCost * 0.75).toFixed(2))
      : result.calxConcentrateCost;

  const effectiveMaterialTotal =
    effectiveCalxKitCost + result.localAggregateCost;
  const effectiveMaterialPerSqFt = effectiveMaterialTotal / result.inputSqFt;

  const laborTotal = Math.round(result.inputSqFt * safeLaborRate);
  const clientProposalTotal = Number(
    (effectiveMaterialTotal + laborTotal).toFixed(2)
  );
  const clientInstalledPerSqFt = clientProposalTotal / result.inputSqFt;

  function handlePrintQuote() {
    document.body.dataset.printTarget = "quote";
    window.print();
    setTimeout(() => {
      delete document.body.dataset.printTarget;
    }, 500);
  }

  return (
    <section
      id="calculator"
      aria-label="Coverage calculator"
      className="pt-6 pb-24 sm:pb-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Contractor Mode Toggle */}
        <div className="no-print flex flex-col justify-end gap-6 lg:flex-row lg:items-end">

          {/* Contractor Mode Toggle Switch */}
          <div className="shrink-0 rounded-[2px] border border-ink bg-plaster p-3.5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Briefcase
                  className="h-4 w-4 text-olive"
                  aria-hidden="true"
                />
                <div>
                  <span className="block font-mono text-[11px] font-semibold tracking-[0.08em] text-ink uppercase">
                    Contractor Mode
                  </span>
                  <span className="block font-mono text-[10px] text-muted">
                    Labor $/sq ft + PDF Client Quote
                  </span>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={contractorMode}
                onClick={() => setContractorMode((prev) => !prev)}
                className={`inline-flex h-8 items-center rounded-[2px] border px-3 font-mono text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                  contractorMode
                    ? "border-olive bg-olive text-plaster"
                    : "border-hairline bg-surface text-ink hover:border-ink"
                }`}
              >
                {contractorMode ? "ON · PRO QUOTE" : "OFF · DIY"}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 border border-hairline bg-plaster lg:grid-cols-12">
          {/* Left Panel: Inputs (Hidden when printing clean client sheet) */}
          <div className="no-print border-b border-hairline p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
              <Calculator
                className="h-3.5 w-3.5 text-olive"
                aria-hidden="true"
              />
              <span>INPUT PARAMETERS</span>
            </div>

            {/* Application Type Toggle */}
            <fieldset className="mt-6">
              <legend className="font-mono text-[11px] font-medium tracking-[0.08em] text-ink uppercase">
                01. Application Surface
              </legend>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setApplication("wet-room")}
                  aria-pressed={application === "wet-room"}
                  className={`rounded-[2px] border px-3.5 py-3 text-left transition-colors ${
                    application === "wet-room"
                      ? "border-ink bg-surface text-ink"
                      : "border-hairline bg-plaster text-muted hover:border-muted"
                  }`}
                >
                  <span className="block font-mono text-[10px] tracking-[0.08em] uppercase">
                    SYSTEM 01
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-ink">
                    Shower / Wet Room
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setApplication("countertop")}
                  aria-pressed={application === "countertop"}
                  className={`rounded-[2px] border px-3.5 py-3 text-left transition-colors ${
                    application === "countertop"
                      ? "border-ink bg-surface text-ink"
                      : "border-hairline bg-plaster text-muted hover:border-muted"
                  }`}
                >
                  <span className="block font-mono text-[10px] tracking-[0.08em] uppercase">
                    SYSTEM 02
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-ink">
                    Countertop Overlay
                  </span>
                </button>
              </div>
            </fieldset>

            {/* Square Footage Input */}
            <div className="mt-6">
              <label
                htmlFor="calc-sqft-input"
                className="block font-mono text-[11px] font-medium tracking-[0.08em] text-ink uppercase"
              >
                02. Measured Net Surface Area (Sq Ft)
              </label>
              <div className="relative mt-2.5 flex items-center">
                <input
                  id="calc-sqft-input"
                  type="number"
                  inputMode="numeric"
                  min={10}
                  max={2500}
                  value={sqFtInput}
                  onChange={(e) => setSqFtInput(e.target.value)}
                  className="h-12 w-full rounded-[2px] border border-ink bg-plaster px-4 pr-16 font-mono text-lg font-medium text-ink tabular-specs"
                />
                <span className="pointer-events-none absolute right-4 font-mono text-xs text-muted uppercase">
                  SQ FT
                </span>
              </div>

              {/* Quick Presets */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setSqFtInput(String(preset.sqFt));
                      setApplication(preset.app);
                    }}
                    className="rounded-[2px] border border-hairline bg-surface px-2.5 py-1 font-mono text-[10px] text-muted transition-colors hover:border-ink hover:text-ink"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 10% Jobsite Waste Buffer */}
            <div className="mt-6 border-t border-hairline pt-5">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={includeWaste}
                  onChange={(e) => setIncludeWaste(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded-none border-ink accent-olive"
                />
                <span className="text-xs leading-snug text-ink">
                  <strong className="font-medium">
                    Include 10% jobsite overage allowance
                  </strong>
                  <span className="mt-0.5 block text-muted">
                    Recommended for inside corners, niches, and bucket cling (
                    {result.effectiveSqFt} sq ft gross kit coverage).
                  </span>
                </span>
              </label>
            </div>

            {/* Swatch Sync */}
            <div className="mt-6 border-t border-hairline pt-5">
              <label
                htmlFor="calc-color-select"
                className="block font-mono text-[11px] font-medium tracking-[0.08em] text-ink uppercase"
              >
                03. Mineral Shade Specification
              </label>
              <select
                id="calc-color-select"
                value={colorId}
                onChange={(e) => setColorId(e.target.value as ColorId)}
                className="mt-2 h-10 w-full rounded-[2px] border border-hairline bg-surface px-3 text-xs font-medium text-ink"
              >
                {MINERAL_COLORS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} — {c.name} ({c.undertone})
                  </option>
                ))}
              </select>
            </div>

            {/* Contractor Mode Pro Inputs */}
            {contractorMode && (
              <div className="mt-6 space-y-4 border-t border-ink bg-surface p-4">
                <p className="font-mono text-[10px] font-semibold tracking-[0.12em] text-olive uppercase">
                  04. CONTRACTOR PROPOSAL PARAMETERS
                </p>

                <div>
                  <label
                    htmlFor="calc-labor-rate"
                    className="block font-mono text-[11px] text-ink uppercase"
                  >
                    Installation Labor Rate ($ / Sq Ft)
                  </label>
                  <div className="mt-1.5 flex items-center gap-2">
                    <input
                      id="calc-labor-rate"
                      type="number"
                      min={0}
                      max={250}
                      step={1}
                      value={laborRateInput}
                      onChange={(e) => setLaborRateInput(e.target.value)}
                      className="h-10 w-28 rounded-[2px] border border-ink bg-plaster px-3 font-mono text-sm font-semibold text-ink tabular-specs"
                    />
                    <div className="flex gap-1">
                      {LABOR_PRESETS.map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => setLaborRateInput(String(rate))}
                          className="rounded-[2px] border border-hairline bg-plaster px-2 py-1.5 font-mono text-[10px] text-muted hover:border-ink hover:text-ink"
                        >
                          ${rate}/sf
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-2.5 text-xs text-ink">
                  <input
                    type="checkbox"
                    checked={useTradeDiscount}
                    onChange={(e) => setUseTradeDiscount(e.target.checked)}
                    className="h-4 w-4 accent-olive"
                  />
                  <span>
                    Apply <strong>25% Pro Trade Discount</strong> on CALTEN kits
                  </span>
                </label>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-project-ref"
                      className="block font-mono text-[10px] text-muted uppercase"
                    >
                      Client / Room Name
                    </label>
                    <input
                      id="quote-project-ref"
                      type="text"
                      value={projectRef}
                      onChange={(e) => setProjectRef(e.target.value)}
                      placeholder="Primary Wet Room"
                      className="mt-1 h-9 w-full rounded-[2px] border border-hairline bg-plaster px-2.5 text-xs text-ink"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-prepared-by"
                      className="block font-mono text-[10px] text-muted uppercase"
                    >
                      Contractor / Studio
                    </label>
                    <input
                      id="quote-prepared-by"
                      type="text"
                      value={preparedBy}
                      onChange={(e) => setPreparedBy(e.target.value)}
                      placeholder="Your Company Name"
                      className="mt-1 h-9 w-full rounded-[2px] border border-hairline bg-plaster px-2.5 text-xs text-ink"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Panel: Specification, Pro Quote Sheet & Cost Output */}
          <div className="print-sheet flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              {/* Print-Only Formal Architectural Header */}
              <div className="print-only mb-6 border-b border-ink pb-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-lg font-semibold tracking-[0.26em] uppercase">
                    CALTEN // ARCHITECTURAL MINERAL ESTIMATE
                  </span>
                  <span className="font-mono text-xs">
                    SPEC SECTION 09 67 23
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-muted">
                  Project: {projectRef || "Seamless Mineral Overlay"} ·
                  Prepared By: {preparedBy || "Authorized Installer"} · Shade:{" "}
                  {activeColor.code} {activeColor.name}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
                <span className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                  {contractorMode
                    ? `CLIENT ESTIMATE & MATERIAL SCHEDULE // ${projectRef.toUpperCase()}`
                    : "RECOMMENDED SYSTEM SPECIFICATION"}
                </span>
                <span className="font-mono text-[11px] text-olive uppercase">
                  {application === "wet-room"
                    ? "SYSTEM 01 // WET ROOM HYBRID"
                    : "SYSTEM 02 // HARD-SHELL OVERLAY"}
                </span>
              </div>

              {/* Primary Readout */}
              <div className="mt-6 grid grid-cols-1 gap-4 border-b border-hairline pb-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                    SPECIFIED KIT &amp; SHADE
                  </p>
                  <p className="mt-1.5 text-lg font-semibold text-ink">
                    {result.kitLabel}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Shade: <strong className="text-ink">{activeColor.name}</strong> (
                    {activeColor.code}) · {result.inputSqFt} sq ft net
                  </p>
                </div>

                <div className="sm:text-right">
                  <p className="font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                    {contractorMode
                      ? "INSTALLED CLIENT ESTIMATE / SQ FT"
                      : "ALL-IN MATERIAL COST / SQ FT"}
                  </p>
                  <p className="mt-1 font-mono text-3xl font-semibold text-ink tabular-specs">
                    $
                    {contractorMode
                      ? clientInstalledPerSqFt.toFixed(2)
                      : effectiveMaterialPerSqFt.toFixed(2)}
                    <span className="text-sm font-normal text-muted">
                      {" "}
                      / sq ft
                    </span>
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-olive tabular-specs">
                    {contractorMode
                      ? `$${clientProposalTotal.toLocaleString()} total installed proposal`
                      : `$${effectiveMaterialTotal.toLocaleString()} total project materials`}
                  </p>
                </div>
              </div>

              {/* Line-Item Spec Table */}
              <table className="mt-6 w-full border-collapse text-left text-xs tabular-specs">
                <thead>
                  <tr className="border-b border-hairline font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                    <th scope="col" className="pb-2 font-medium">
                      Schedule Item
                    </th>
                    <th scope="col" className="pb-2 text-right font-medium">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  <tr>
                    <td className="py-2.5 text-ink">
                      CALTEN Polymer Concentrate + Primer + 160 gsm Mesh + 2K
                      Matte PU Sealer{" "}
                      {contractorMode && useTradeDiscount && (
                        <span className="font-mono text-[10px] text-olive">
                          (25% PRO TIER)
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 text-right font-mono font-medium text-ink">
                      ${effectiveCalxKitCost.toLocaleString()}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-muted">
                      Local Dry Aggregate Allowance (
                      {localPickList.items
                        .map((i) => `${i.bagsToBuy}× ${i.bagSizeLabel} ${i.material.split(" ")[0]}`)
                        .join(" + ")}
                      )
                    </td>
                    <td className="py-2.5 text-right font-mono text-muted">
                      ~${result.localAggregateCost.toLocaleString()}
                    </td>
                  </tr>
                  {contractorMode && (
                    <tr>
                      <td className="py-2.5 text-ink">
                        Surface Prep, 4-Step Trowel Application &amp; 2K Matte
                        Sealing Labor ({result.inputSqFt} sq ft @ $
                        {safeLaborRate.toFixed(2)}/sq ft)
                      </td>
                      <td className="py-2.5 text-right font-mono font-medium text-ink">
                        ${laborTotal.toLocaleString()}
                      </td>
                    </tr>
                  )}
                  <tr className="bg-surface/70 font-semibold text-ink">
                    <td className="px-2 py-2.5">
                      {contractorMode
                        ? `Total Installed Client Estimate (${result.inputSqFt} sq ft)`
                        : `Total Complete Material System (${result.inputSqFt} sq ft)`}
                    </td>
                    <td className="px-2 py-2.5 text-right font-mono">
                      $
                      {contractorMode
                        ? clientProposalTotal.toLocaleString()
                        : effectiveMaterialTotal.toLocaleString()}
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* Contractor On-Screen Margin & Print Button Bar */}
              {contractorMode ? (
                <div className="mt-6 space-y-3">
                  <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-[2px] border border-olive/50 bg-olive/10 px-4 py-3 text-xs tabular-specs">
                    <div>
                      <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-olive uppercase">
                        INTERNAL CREW ECONOMICS (HIDDEN ON CLIENT PDF)
                      </span>
                      <p className="mt-0.5 text-ink">
                        Material Cost:{" "}
                        <strong>
                          ${effectiveMaterialPerSqFt.toFixed(2)}/sq ft
                        </strong>{" "}
                        · Gross Labor Revenue:{" "}
                        <strong>${laborTotal.toLocaleString()}</strong> (
                        {clientProposalTotal > 0
                          ? Math.round((laborTotal / clientProposalTotal) * 100)
                          : 0}
                        % of bid)
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handlePrintQuote}
                      className="inline-flex h-9 items-center gap-1.5 rounded-[2px] border border-ink bg-ink px-3.5 font-mono text-[11px] font-medium text-plaster uppercase transition-colors hover:border-olive hover:bg-olive"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>Print / PDF Client Estimate</span>
                    </button>
                  </div>

                  <p className="font-mono text-[10px] leading-relaxed text-muted">
                    SCOPE NOTE: Estimate covers 4-step decorative mineral wear
                    layer (1.8–2.2 mm). Wet zones require a compliant ANSI
                    A118.10 waterproof membrane prior to Step 01 / PRIME.
                  </p>
                </div>
              ) : (
                /* DIY Mode: Savings Comparison Callouts */
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-[2px] border border-hairline bg-surface p-4 tabular-specs">
                    <p className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
                      VS. IMPORTED EUROPEAN MICROCEMENT
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold text-olive">
                      Save ${result.savingsVsEuropean.toLocaleString()}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted">
                      Imported ready-mix avg: $
                      {result.europeanMicrocementTotal.toLocaleString()} incl.
                      LTL bucket freight
                    </p>
                  </div>

                  <div className="rounded-[2px] border border-hairline bg-surface p-4 tabular-specs">
                    <p className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
                      VS.{" "}
                      {application === "wet-room"
                        ? "PORCELAIN TILE ASSEMBLY"
                        : "STONE SLAB / TILE"}
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold text-olive">
                      Save ${result.savingsVsTile.toLocaleString()}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted">
                      Traditional material avg: $
                      {result.traditionalTileTotal.toLocaleString()} + tear-out
                      disposal
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Action Bar */}
            <div className="no-print mt-8 flex flex-col gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/supply-finder"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-ink uppercase underline-offset-4 hover:text-olive hover:underline"
              >
                <MapPin className="h-3.5 w-3.5 text-olive" />
                <span>Find Local ~$25 Sand/Lime Yard by ZIP</span>
              </Link>

              <a
                href={recommendedStripeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[2px] border border-ink bg-ink px-5 text-xs font-medium tracking-[0.08em] text-plaster uppercase transition-colors hover:border-olive hover:bg-olive"
              >
                <span>Checkout Primary Kit ({activeColor.name})</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
