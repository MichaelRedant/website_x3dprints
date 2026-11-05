// app/en/(pages)/materials/standard-resin/page.tsx
// Statische route: gaat voor op /materials/[slug] (dat enkel FDM-materialen kent).
import type { Metadata } from "next"
import ResinMaterialPage, { getResinMaterialMetadata } from "@/components/resin/ResinMaterialPage"

export const metadata: Metadata = getResinMaterialMetadata("STANDARD", "en")

export default function Page() {
  return <ResinMaterialPage resinKey="STANDARD" locale="en" />
}
