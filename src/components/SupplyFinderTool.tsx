"use client";

import React, { useState } from "react";
import {
  AlertOctagon,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Copy,
  MapPin,
  Phone,
  Printer,
  Search,
} from "lucide-react";
import type { ProjectApplication } from "@/config/products";
import {
  PRO_YARD_TACTICAL_RULES,
  VERBATIM_COUNTER_SCRIPT,
  calculateLocalPickList,
  formatPickListForClipboard,
  type SupplyYard,
} from "@/lib/supplyFinder";

interface SupplyFinderToolProps {
  initialZip?: string;
  initialSystem?: ProjectApplication;
  initialSqFt?: number;
  initialYards: SupplyYard[];
  initialRegionLabel?: string;
}

export function SupplyFinderTool({
  initialZip = "78701",
  initialSystem = "wet-room",
  initialSqFt = 135,
  initialYards,
  initialRegionLabel = "Austin, TX",
}: SupplyFinderToolProps) {
  const [zip, setZip] = useState<string>(initialZip);
  const [activeZip, setActiveZip] = useState<string>(initialZip);
  const [system, setSystem] = useState<ProjectApplication>(initialSystem);
  const [sqFtInput, setSqFtInput] = useState<string>(String(initialSqFt));
  const [yards, setYards] = useState<SupplyYard[]>(initialYards);
  const [regionLabel, setRegionLabel] = useState<string>(initialRegionLabel);
  const [dataSource, setDataSource] = useState<
    "google_places_new" | "mock_fallback"
  >("mock_fallback");
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedList, setCopiedList] = useState<boolean>(false);
  const [copiedScript, setCopiedScript] = useState<boolean>(false);
  const [votedYards, setVotedYards] = useState<
    Record<string, "diy_yes" | "account_only">
  >({});

  async function handleYardVote(
    yardId: string,
    vote: "diy_yes" | "account_only"
  ) {
    setVotedYards((prev) => ({ ...prev, [yardId]: vote }));
    try {
      await fetch("/api/yard-vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ yardId, vote }),
      });
    } catch {
      // keep optimistic confirmation
    }
  }

  const parsedSqFt = Number.parseInt(sqFtInput, 10);
  const safeSqFt = Number.isNaN(parsedSqFt) ? 100 : parsedSqFt;
  const pickList = calculateLocalPickList(safeSqFt, system);

  async function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedZip = zip.trim();
    if (!/^\d{5}$/.test(trimmedZip)) {
      setErrorMsg("Enter a valid 5-digit U.S. ZIP code (e.g., 78701).");
      return;
    }

    setErrorMsg(null);
    setLoading(true);
    try {
      const params = new URLSearchParams({
        zip: trimmedZip,
        system,
        sqft: String(safeSqFt),
      });
      const res = await fetch(`/api/supply-houses?${params.toString()}`);
      const data = (await res.json()) as {
        error?: string;
        yards?: SupplyYard[];
        regionLabel?: string;
        source?: "google_places_new" | "mock_fallback";
      };

      if (!res.ok || !data.yards) {
        setErrorMsg(data.error || "Unable to fetch nearby supply yards.");
      } else {
        setYards(data.yards);
        setActiveZip(trimmedZip);
        setRegionLabel(data.regionLabel || `ZIP ${trimmedZip}`);
        setDataSource(data.source || "mock_fallback");
      }
    } catch {
      setErrorMsg("Network error querying supply directory.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCopyPickList() {
    try {
      await navigator.clipboard.writeText(
        formatPickListForClipboard(pickList, activeZip)
      );
      setCopiedList(true);
      setTimeout(() => setCopiedList(false), 2500);
    } catch {
      // Fallback noop if clipboard restricted
    }
  }

  async function handleCopyScript() {
    try {
      await navigator.clipboard.writeText(VERBATIM_COUNTER_SCRIPT);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2500);
    } catch {
      // Fallback noop
    }
  }

  function handlePrintPickList() {
    window.print();
  }

  return (
    <div>
      {/* 1. Clean ZIP + Project Type + Square Footage Search Bar */}
      <form
        onSubmit={handleSearch}
        className="no-print border border-hairline bg-surface p-4 sm:p-6"
      >
        <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {/* ZIP Code */}
          <div className="lg:col-span-3">
            <label
              htmlFor="supply-zip-input"
              className="block font-mono text-[11px] font-medium tracking-[0.08em] text-ink uppercase"
            >
              01. 5-Digit ZIP Code
            </label>
            <input
              id="supply-zip-input"
              type="text"
              inputMode="numeric"
              pattern="\d{5}"
              maxLength={5}
              value={zip}
              onChange={(e) => setZip(e.target.value.replace(/[^\d]/g, ""))}
              placeholder="78701"
              className="mt-1.5 h-11 w-full rounded-[2px] border border-ink bg-plaster px-3.5 font-mono text-sm font-medium text-ink tabular-specs"
            />
          </div>

          {/* Project Type */}
          <div className="lg:col-span-4">
            <label
              htmlFor="supply-system-select"
              className="block font-mono text-[11px] font-medium tracking-[0.08em] text-ink uppercase"
            >
              02. Project Type
            </label>
            <select
              id="supply-system-select"
              value={system}
              onChange={(e) => setSystem(e.target.value as ProjectApplication)}
              className="mt-1.5 h-11 w-full rounded-[2px] border border-hairline bg-plaster px-3 text-xs font-medium text-ink focus:border-ink"
            >
              <option value="wet-room">
                Wet Room / Shower (Sand + Type S Lime + White Portland)
              </option>
              <option value="countertop">
                Countertop Overlay (50-Grit Silica + White Portland)
              </option>
            </select>
          </div>

          {/* Square Footage */}
          <div className="lg:col-span-2">
            <label
              htmlFor="supply-sqft-input"
              className="block font-mono text-[11px] font-medium tracking-[0.08em] text-ink uppercase"
            >
              03. Area (Sq Ft)
            </label>
            <input
              id="supply-sqft-input"
              type="number"
              inputMode="numeric"
              min={10}
              max={5000}
              value={sqFtInput}
              onChange={(e) => setSqFtInput(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-[2px] border border-hairline bg-plaster px-3.5 font-mono text-sm font-medium text-ink tabular-specs focus:border-ink"
            />
          </div>

          {/* Submit */}
          <div className="lg:col-span-3">
            <button
              type="submit"
              disabled={loading}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-[2px] border border-ink bg-ink px-4 text-xs font-medium tracking-[0.08em] text-plaster uppercase transition-colors hover:border-olive hover:bg-olive disabled:opacity-60"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{loading ? "Locating Yards..." : "Locate Supply Yards"}</span>
            </button>
          </div>
        </div>

        {errorMsg && (
          <p className="mt-3 font-mono text-xs text-ink" role="alert">
            [!] {errorMsg}
          </p>
        )}
      </form>

      {/* 2. Two-Column Layout: Nearest Yards (Left) + Dynamic Show-at-Counter Pick List & Survival Guide (Right) */}
      <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left Column: 5 Supply Yard Result Cards */}
        <div className="no-print lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
            <span className="font-mono text-[11px] font-semibold tracking-[0.1em] text-ink uppercase">
              5 NEAREST AGGREGATE SOURCES // {regionLabel.toUpperCase()}
            </span>
            <span className="font-mono text-[10px] text-muted uppercase">
              {dataSource === "google_places_new"
                ? "GOOGLE PLACES LIVE · 30D CACHE"
                : "CURATED REGIONAL DIRECTORY · 30D CACHE"}
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {yards.map((yard) => {
              const isProYard = yard.category === "PRO MASONRY / STUCCO YARD";
              const dialablePhone = yard.phone.replace(/[^\d+]/g, "");

              return (
                <article
                  key={yard.id}
                  className={`border p-5 transition-colors ${
                    isProYard
                      ? "border-hairline bg-plaster"
                      : "border-hairline bg-surface/65"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.08em] uppercase ${
                        isProYard
                          ? "border-olive/50 bg-olive/10 text-olive"
                          : "border-hairline bg-surface text-muted"
                      }`}
                    >
                      {yard.category}
                    </span>
                    <span className="font-mono text-xs font-medium text-ink tabular-specs">
                      {yard.distanceMiles}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base font-semibold text-ink">
                    {yard.name}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {yard.stockNote}
                  </p>

                  <dl className="mt-4 space-y-1.5 border-t border-hairline pt-3 text-xs text-muted">
                    <div className="flex items-start gap-2">
                      <MapPin
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-olive"
                        aria-hidden="true"
                      />
                      <dd>{yard.address}</dd>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-olive"
                        aria-hidden="true"
                      />
                      <dd>{yard.hours}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <div className="flex items-center gap-2">
                        <Phone
                          className="h-3.5 w-3.5 shrink-0 text-olive"
                          aria-hidden="true"
                        />
                        {dialablePhone.length >= 10 ? (
                          <a
                            href={`tel:${dialablePhone}`}
                            className="font-mono text-xs font-medium text-ink underline-offset-4 hover:text-olive hover:underline"
                          >
                            {yard.phone}
                          </a>
                        ) : (
                          <span className="font-mono text-xs text-muted">
                            {yard.phone}
                          </span>
                        )}
                      </div>

                      <a
                        href={yard.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-medium tracking-[0.06em] text-ink uppercase underline-offset-4 hover:text-olive hover:underline"
                      >
                        <span>Google Maps</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </dl>

                  {isProYard && (
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-hairline/70 pt-2.5 text-[11px] text-muted">
                      <span>Sells single bags to DIYers by card?</span>
                      {votedYards[yard.id] ? (
                        <span className="text-olive">
                          Thanks — logged (
                          {votedYards[yard.id] === "diy_yes"
                            ? "DIY-friendly"
                            : "Account only"}
                          )
                        </span>
                      ) : (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleYardVote(yard.id, "diy_yes")}
                            className="rounded-full border border-hairline px-2.5 py-0.5 text-[11px] text-ink transition-colors hover:border-olive hover:text-olive"
                          >
                            Yes
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleYardVote(yard.id, "account_only")
                            }
                            className="rounded-full border border-hairline px-2.5 py-0.5 text-[11px] text-muted transition-colors hover:border-ink hover:text-ink"
                          >
                            Account only
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Right Column: Dynamic "Show-at-Counter" Pick List + DIY Pro-Yard Survival Guide */}
        <div className="space-y-6 lg:col-span-6">
          {/* Show-at-Counter Pick List */}
          <section
            aria-labelledby="counter-pick-list-heading"
            className="print-sheet border border-ink bg-plaster p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-hairline pb-4">
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-[0.12em] text-olive uppercase">
                  SHOW-AT-COUNTER SHOPPING SHEET // +15% WASTE INCLUDED
                </p>
                <h2
                  id="counter-pick-list-heading"
                  className="mt-1 text-lg font-semibold text-ink"
                >
                  Exact Local Bag Pick List ({pickList.netSqFt} sq ft)
                </h2>
                <p className="mt-0.5 font-mono text-[11px] text-muted">
                  {pickList.systemLabel}
                </p>
              </div>

              <div className="no-print flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyPickList}
                  className="inline-flex h-9 items-center gap-1.5 rounded-[2px] border border-ink bg-surface px-3 font-mono text-[11px] font-medium text-ink uppercase transition-colors hover:bg-ink hover:text-plaster"
                >
                  {copiedList ? (
                    <Check className="h-3.5 w-3.5 text-olive" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedList ? "Copied" : "Copy to Phone"}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrintPickList}
                  className="inline-flex h-9 items-center gap-1.5 rounded-[2px] border border-hairline bg-plaster px-3 font-mono text-[11px] font-medium text-ink uppercase transition-colors hover:border-ink"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print</span>
                </button>
              </div>
            </div>

            {/* Batch Summary Strip */}
            <dl className="mt-4 grid grid-cols-3 divide-x divide-hairline border border-hairline bg-surface text-center font-mono text-[11px] tabular-specs">
              <div className="p-2.5">
                <dt className="text-[10px] text-muted">GROSS AREA (+15%)</dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  {pickList.grossSqFtWithWaste} sq ft
                </dd>
              </div>
              <div className="p-2.5">
                <dt className="text-[10px] text-muted">DRY WEIGHT NEEDED</dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  {pickList.totalDryWeightLbs} lbs
                </dd>
              </div>
              <div className="p-2.5">
                <dt className="text-[10px] text-muted">EST. FULL-BAG COST</dt>
                <dd className="mt-0.5 font-semibold text-olive">
                  ~${pickList.estimatedLocalSubtotalUsd}
                </dd>
              </div>
            </dl>

            {/* Line Items with Explicit BUY vs DO NOT BUY */}
            <div className="mt-5 divide-y divide-hairline">
              {pickList.items.map((item) => (
                <div key={item.code} className="py-4 first:pt-1 last:pb-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
                        {item.code}
                      </span>
                      <h3 className="text-sm font-semibold text-ink">
                        {item.material}
                      </h3>
                    </div>

                    <div className="shrink-0 text-right font-mono tabular-specs">
                      <span className="inline-block rounded-[2px] border border-ink bg-ink px-2 py-0.5 text-xs font-semibold text-plaster">
                        Buy {item.bagsToBuy} × {item.bagSizeLabel}
                      </span>
                      <span className="mt-1 block text-[10px] text-muted">
                        Weigh out {item.exactWeightLbs} lbs (~$
                        {item.estimatedLineTotalUsd})
                      </span>
                    </div>
                  </div>

                  <div className="mt-2.5 space-y-1.5 text-xs leading-snug">
                    <p className="text-ink">
                      <strong className="font-mono text-[10px] tracking-[0.06em] text-olive uppercase">
                        WHAT TO BUY:{" "}
                      </strong>
                      {item.buySpec}
                    </p>
                    <p className="flex items-start gap-1.5 rounded-[2px] border border-hairline bg-surface px-2.5 py-1.5 text-muted">
                      <AlertOctagon
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink"
                        aria-hidden="true"
                      />
                      <span>{item.avoidWarning}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* "First Time at a Pro Supply Yard?" Expandable Guide */}
          <details
            open
            className="no-print group border border-hairline bg-surface"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 border-b border-transparent px-5 py-4 transition-colors group-open:border-hairline hover:bg-surface-deep/50">
              <div>
                <span className="block font-mono text-[10px] tracking-[0.12em] text-olive uppercase">
                  DIY COUNTER ETIQUETTE &amp; WILL-CALL PLAYBOOK
                </span>
                <span className="mt-0.5 block text-sm font-semibold text-ink">
                  First Time at a Pro Supply Yard? (Expandable Survival Guide)
                </span>
              </div>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-ink transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>

            <div className="p-5 sm:p-6">
              {/* Verbatim Copyable Counter Script */}
              <div className="border border-ink bg-plaster p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.1em] text-olive uppercase">
                    VERBATIM PHONE / COUNTER SCRIPT
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyScript}
                    className="inline-flex items-center gap-1 font-mono text-[10px] font-medium text-ink uppercase underline-offset-4 hover:text-olive hover:underline"
                  >
                    {copiedScript ? (
                      <Check className="h-3 w-3 text-olive" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    <span>{copiedScript ? "Script Copied" : "Copy Script"}</span>
                  </button>
                </div>
                <blockquote className="font-mono text-xs leading-relaxed text-ink">
                  &ldquo;{VERBATIM_COUNTER_SCRIPT}&rdquo;
                </blockquote>
              </div>

              {/* 4 Tactical Rules */}
              <ol className="mt-5 divide-y divide-hairline">
                {PRO_YARD_TACTICAL_RULES.map((rule) => (
                  <li key={rule.number} className="py-3.5 first:pt-1 last:pb-0">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-semibold text-olive">
                        {rule.number}
                      </span>
                      <p className="text-xs leading-relaxed text-ink">
                        <strong className="font-semibold">{rule.title}:</strong>{" "}
                        <span className="text-muted">{rule.detail}</span>
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}
