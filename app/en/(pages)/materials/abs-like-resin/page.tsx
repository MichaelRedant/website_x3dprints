// app/en/(pages)/materials/abs-like-resin/page.tsx
// Statische route: gaat voor op /materials/[slug] (dat enkel FDM-materialen kent).
import type { Metadata } from "next"
import ResinMaterialPage, { getResinMaterialMetadata } from "@/components/resin/ResinMaterialPage"

export const metadata: Metadata = getResinMaterialMetadata("ABS_LIKE", "en")

export default function Page() {
  return <ResinMaterialPage resinKey="ABS_LIKE" locale="en" />
}
