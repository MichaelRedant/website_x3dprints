// app/(pages)/materials/abs-like-resin/page.tsx
// Statische route: gaat voor op /materials/[slug] (dat enkel FDM-materialen kent).
import type { Metadata } from "next"
import ResinMaterialPage, { getResinMaterialMetadata } from "@/components/resin/ResinMaterialPage"

export const metadata: Metadata = getResinMaterialMetadata("nl")

export default function Page() {
  return <ResinMaterialPage locale="nl" />
}
