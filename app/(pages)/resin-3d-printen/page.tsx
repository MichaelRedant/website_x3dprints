// app/(pages)/resin-3d-printen/page.tsx
import type { Metadata } from "next"
import ResinLandingPage, { getResinLandingMetadata } from "@/components/resin/ResinLandingPage"

export const metadata: Metadata = getResinLandingMetadata("nl")

export default function Page() {
  return <ResinLandingPage locale="nl" />
}
