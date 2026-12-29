import type { Metadata } from "next";
import { SpecsHubClient } from "@/components/SpecsHubClient";

export const metadata: Metadata = {
  title: "SOP & Technical Hub (EN / ES Mixing Ratios & Substrate Matrix)",
  description:
    "Clean HTML jobsite SOP for CALTEN polymer-modified microcement and wet-room mineral plaster: exact 10 lb batch mixing ratios, pot-life & open-time tables, substrate compatibility matrix, and bilingual English/Spanish toggle.",
  alternates: {
    canonical: "/specs",
  },
};

export default function SpecsPage() {
  return <SpecsHubClient />;
}
