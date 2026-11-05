// Publieke resinberekening: veilig voor de browser (enkel verkooptarieven, geen marges of buffers).
// De tarieven zelf komen uit lib/resin-pricing.ts (server) en worden als props doorgegeven.

/** Prijs voor één opdracht met één setup, op hele euro's naar boven (nooit onder de offerte). */
export function resinOrderTotal(volumeCm3: number, quantity: number, ratePerCm3: number, setupEur: number): number {
  const volume = Math.max(0, volumeCm3) * Math.max(1, Math.round(quantity))
  return Math.ceil(Math.round((volume * ratePerCm3 + setupEur) * 100) / 100)
}

/** Groottes als herkenbare voorbeelden. Volumes: rekenvoorbeelden uit de prijslijst en gemeten opdrachten. */
export const RESIN_SIZE_PRESETS = [
  { id: "mini", volumeCm3: 3, nl: "Miniatuur", en: "Miniature", hintNl: "28 tot 32 mm, ±3 cm³", hintEn: "28 to 32 mm, ±3 cm³" },
  { id: "coin", volumeCm3: 5.4, nl: "Coin of hanger", en: "Coin or pendant", hintNl: "50 mm, ±5 cm³", hintEn: "50 mm, ±5 cm³" },
  { id: "figure", volumeCm3: 50, nl: "Figuur of onderdeel", en: "Figure or part", hintNl: "±50 cm³", hintEn: "±50 cm³" },
] as const

export type ResinPresetId = (typeof RESIN_SIZE_PRESETS)[number]["id"] | "custom"
