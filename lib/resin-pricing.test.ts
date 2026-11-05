import { describe, expect, it } from "vitest"

import { RESIN_ORDER } from "./resin-catalog"
import { RESIN_EXAMPLES, RESIN_SETUP_EUR, publicResinRate, resinJobEstimate } from "./resin-pricing"

// Klantprijzen uit de vault (sectie 16) zoals ze in een offerte komen, zonder buffer.
const OFFER_EUR_PER_CM3 = { STANDARD: 0.55, HIGH_DETAIL: 0.65, ABS_LIKE: 0.75, SPECIALTY: 0.95 } as const

describe("publieke resinprijzen", () => {
  it("prijs per cm³ ligt minstens 10% boven de offerteprijs", () => {
    for (const [key, offer] of Object.entries(OFFER_EUR_PER_CM3)) {
      const rate = publicResinRate(key as keyof typeof OFFER_EUR_PER_CM3)
      expect(rate).not.toBeNull()
      expect(rate!).toBeGreaterThanOrEqual(offer * 1.1 - 1e-9)
    }
  })

  it("flexibele resin staat op aanvraag", () => {
    expect(publicResinRate("FLEXIBLE")).toBeNull()
    expect(resinJobEstimate("FLEXIBLE", 10)).toBeNull()
  })

  it("richtprijs komt nooit onder de offerte uit, ook niet bij kleine opdrachten", () => {
    for (const [key, offer] of Object.entries(OFFER_EUR_PER_CM3)) {
      for (const volume of [0.5, 1, 3, 5.4, 37, 50, 100, ...RESIN_EXAMPLES.map((e) => e.volumeCm3)]) {
        const estimate = resinJobEstimate(key as keyof typeof OFFER_EUR_PER_CM3, volume)!
        expect(estimate).toBeGreaterThanOrEqual(volume * offer + RESIN_SETUP_EUR)
      }
    }
  })

  it("kent een prijs of 'op aanvraag' voor elke resin", () => {
    for (const key of RESIN_ORDER) {
      expect(() => publicResinRate(key)).not.toThrow()
    }
  })

  it("voorbeeld uit een echte offerte: 7 miniaturen ABS-like (offerte €39,50) toont niet minder", () => {
    expect(resinJobEstimate("ABS_LIKE", 37)).toBeGreaterThanOrEqual(39.5)
  })
})
