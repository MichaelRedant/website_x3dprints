// app/en/(pages)/materials/abs-like-resin/page.tsx
import type { Metadata } from "next"
import ResinMaterialPage, { getResinMaterialMetadata } from "@/components/resin/ResinMaterialPage"

export const metadata: Metadata = getResinMaterialMetadata("en")

export default function Page() {
  return <ResinMaterialPage locale="en" />
}
