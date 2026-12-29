"use client";

import React from "react";
import { Printer } from "lucide-react";

export function PrintButton({ label = "Print Sheet" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex h-10 items-center gap-2 rounded-[2px] border border-ink bg-ink px-4 font-mono text-[11px] font-medium tracking-[0.06em] text-plaster uppercase transition-colors hover:border-olive hover:bg-olive"
    >
      <Printer className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
