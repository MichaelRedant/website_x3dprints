// app/en/(pages)/materials/high-detail-resin/page.tsx
// Statische route: gaat voor op /materials/[slug] (dat enkel FDM-materialen kent).
import type { Metadata } from "next"
import ResinMaterialPage, { getResinMaterialMetadata } from "@/components/resin/ResinMaterialPage"

export const metadata: Metadata = getResinMaterialMetadata("HIGH_DETAIL", "en")

export default function Page() {
  return <ResinMaterialPage resinKey="HIGH_DETAIL" locale="en" />
}
