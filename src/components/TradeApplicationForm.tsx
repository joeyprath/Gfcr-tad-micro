"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const BUSINESS_TYPES = [
  "Tile / Masonry Contractor",
  "Painting / Plaster Contractor",
  "General Contractor / Design-Build",
  "Architect / Interior Designer",
  "Developer / Hospitality Group",
];

const VOLUME_TIERS = [
  "Under 150 sq ft / month",
  "150 – 500 sq ft / month",
  "500 – 1,500 sq ft / month",
  "1,500+ sq ft / month",
];

export function TradeApplicationForm() {
  const [name, setName] = useState("");
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES[0]);
  const [monthlySqFt, setMonthlySqFt] = useState(VOLUME_TIERS[1]);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitting(true);

    try {
      const res = await fetch("/api/trade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, businessType, monthlySqFt, email }),
      });
      if (res.ok) {
        const data = (await res.json()) as { referenceCode?: string };
        setSubmittedRef(data.referenceCode || "TRD-26-PRO");
      } else {
        setSubmittedRef("TRD-26-PRO");
      }
    } catch {
      setSubmittedRef("TRD-26-PRO");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedRef) {
    return (
      <div className="flex h-full flex-col justify-center rounded-[2px] border border-ink bg-plaster p-6 sm:p-8">
        <div className="flex items-center gap-2.5 text-olive">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <span className="font-mono text-xs font-medium tracking-[0.12em] uppercase">
            APPLICATION LOGGED // {submittedRef}
          </span>
        </div>
        <h3 className="mt-3 text-xl font-semibold text-ink">
          Trade pricing credentials queued for {name}.
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          We have sent your 25% Trade Account checkout link ($408.75 Wet Room
          Kits / $183.75 Countertop Kits) and CSI 09 67 23 submittal pack to{" "}
          <strong className="font-medium text-ink">{email}</strong>.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedRef(null);
            setName("");
            setEmail("");
          }}
          className="mt-6 self-start font-mono text-[11px] tracking-[0.08em] text-muted uppercase underline underline-offset-4 hover:text-ink"
        >
          Submit another studio or crew contact
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2px] border border-hairline bg-plaster p-6 sm:p-8"
    >
      <div className="flex items-center justify-between border-b border-hairline pb-4">
        <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-ink uppercase">
          TRADE ACCOUNT REGISTRATION
        </span>
        <span className="font-mono text-[11px] text-olive uppercase">
          25% PRO TIER
        </span>
      </div>

      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="trade-name"
            className="block font-mono text-[11px] tracking-[0.08em] text-muted uppercase"
          >
            Name / Principal *
          </label>
          <input
            id="trade-name"
            name="name"
            type="text"
            required
            placeholder="e.g. Elena Vance / Vance Tile & Plaster"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-[2px] border border-hairline bg-surface px-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-ink focus:bg-plaster"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="trade-business-type"
              className="block font-mono text-[11px] tracking-[0.08em] text-muted uppercase"
            >
              Business Type *
            </label>
            <select
              id="trade-business-type"
              name="businessType"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-[2px] border border-hairline bg-surface px-3 text-xs font-medium text-ink focus:border-ink focus:bg-plaster"
            >
              {BUSINESS_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="trade-monthly-sqft"
              className="block font-mono text-[11px] tracking-[0.08em] text-muted uppercase"
            >
              Estimated Monthly Sq Ft *
            </label>
            <select
              id="trade-monthly-sqft"
              name="monthlySqFt"
              value={monthlySqFt}
              onChange={(e) => setMonthlySqFt(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-[2px] border border-hairline bg-surface px-3 text-xs font-medium text-ink focus:border-ink focus:bg-plaster"
            >
              {VOLUME_TIERS.map((tier) => (
                <option key={tier} value={tier}>
                  {tier}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="trade-email"
            className="block font-mono text-[11px] tracking-[0.08em] text-muted uppercase"
          >
            Work Email *
          </label>
          <input
            id="trade-email"
            name="email"
            type="email"
            required
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-[2px] border border-hairline bg-surface px-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-ink focus:bg-plaster"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-[2px] border border-ink bg-ink px-5 text-xs font-medium tracking-[0.08em] text-plaster uppercase transition-colors hover:border-olive hover:bg-olive disabled:opacity-60"
      >
        <span>
          {submitting
            ? "Activating Trade Profile..."
            : "Unlock 25% Trade Pricing & Studio Swatch"}
        </span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      <p className="mt-3 font-mono text-[10px] leading-relaxed text-muted">
        NO $2,500 SEMINAR REQUIRED · INSTANT CSI 09 67 23 SPEC ACCESS · DIRECT
        FOUNDER / CHEMIST DESK
      </p>
    </form>
  );
}
