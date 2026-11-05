// Publieke resinprijzen: ENKEL voor server/build (pagina's, metadata, schema).
// Basis = klantprijs uit de vault (Prijslijst en materialen, sectie 16, prijsmodel v1.0).
// Zoals bij FDM ligt de publieke richtprijs bewust boven de offerte: PUBLIC_ESTIMATE_BUFFER (×1,1)
// op het volumegebonden deel. De setup per opdracht is een vast bedrag en gaat, net als de
// droogtoeslag bij FDM, niet mee in de buffer.
import { PUBLIC_ESTIMATE_BUFFER } from "./pricing"
import { resinOrderTotal } from "./resin-public"
import { RESIN_COLOR_GROUPS, RESIN_ORDER, resinCopyByLocale, type ResinKey } from "./resin-catalog"

/** Klantprijs per cm³ netto modelvolume (zonder supports), excl. buffer. null = op aanvraag. */
const RESIN_BASE_EUR_PER_CM3: Record<ResinKey, number | null> = {
  STANDARD: 0.55,
  HIGH_DETAIL: 0.65,
  ABS_LIKE: 0.75,
  SPECIALTY: 0.95, // "vanaf"
  FLEXIBLE: null,
}

export const RESIN_SETUP_EUR = 9.5

/** Prijs per cm³ zoals op de site: met buffer, naar boven afgerond op de cent. */
export function publicResinRate(key: ResinKey): number | null {
  const base = RESIN_BASE_EUR_PER_CM3[key]
  if (base === null) return null
  const buffered = Math.round(base * PUBLIC_ESTIMATE_BUFFER * 1000) / 1000
  return Math.ceil(buffered * 100) / 100
}

export const RESIN_RATE_IS_FROM: Record<ResinKey, boolean> = {
  STANDARD: false,
  HIGH_DETAIL: false,
  ABS_LIKE: false,
  SPECIALTY: true,
  FLEXIBLE: false,
}

/**
 * Richtprijs voor één opdracht (één setup), op hele euro's.
 * Naar BOVEN afgerond, anders dan bij FDM: bij kleine resinopdrachten weegt de vaste setup zwaar
 * en zou naar beneden afronden onder de offerte uitkomen (1 miniatuur ABS-like: offerte €11,75).
 */
export function resinJobEstimate(key: ResinKey, volumeCm3: number): number | null {
  const rate = publicResinRate(key)
  if (rate === null) return null
  return resinOrderTotal(volumeCm3, 1, rate, RESIN_SETUP_EUR)
}

export type ResinExample = {
  id: string
  nl: string
  en: string
  volumeCm3: number
}

// Volumes: de rekenvoorbeelden van sectie 16 en gemeten volumes uit eigen opdrachten.
export const RESIN_EXAMPLES: ResinExample[] = [
  { id: "mini-1", nl: "1 tabletopminiatuur", en: "1 tabletop miniature", volumeCm3: 3 },
  { id: "coin", nl: "1 challenge coin van 50 mm", en: "1 challenge coin, 50 mm", volumeCm3: 5.4 },
  { id: "mini-7", nl: "7 miniaturen in één batch", en: "7 miniatures in one batch", volumeCm3: 37 },
  { id: "part-50", nl: "1 onderdeel of figuur van 50 cm³", en: "1 part or figure of 50 cm³", volumeCm3: 50 },
]

export function formatEur(value: number, locale: "nl" | "en", decimals = 2): string {
  return new Intl.NumberFormat(locale === "en" ? "en-BE" : "nl-BE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

/** Opties voor de prijsberekening in de browser: enkel publieke tarieven. */
export function resinCalcOptions(locale: "nl" | "en") {
  const copy = resinCopyByLocale(locale)
  return RESIN_ORDER.flatMap((key) => {
    const rate = publicResinRate(key)
    if (rate === null) return []
    const colors = (RESIN_COLOR_GROUPS.find((g) => g.resin === key)?.colors ?? []).map((c) => ({
      id: c.anycubic,
      label: locale === "en" ? c.en : c.nl,
      hex: c.hex,
      translucent: Boolean(c.translucent),
      inStock: Boolean(c.inHouse),
    }))
    return [{ key, name: copy[key].name, tagline: copy[key].tagline, rate, rateIsFrom: RESIN_RATE_IS_FROM[key], colors }]
  })
}

/** Publieke prijs "resin vanaf": 1 kleine miniatuur (3 cm³) in standard resin. */
export function resinFromPrice(): number {
  return resinJobEstimate("STANDARD", 3) ?? 0
}
