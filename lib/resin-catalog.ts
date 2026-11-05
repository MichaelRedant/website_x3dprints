// Resincatalogus: veilig voor de browser (geen prijzen, geen marges).
// Prijzen per categorie zitten in lib/resin-pricing.ts (enkel server/build).
// Bron categorieën en tarieven: vault, Prijslijst en materialen, sectie 16 (prijsmodel v1.0, 2026-10-23).
import type { Locale } from "./i18n/locales"

export type ResinKey = "STANDARD" | "HIGH_DETAIL" | "ABS_LIKE" | "SPECIALTY" | "FLEXIBLE"

/** "available" = leverbaar (alle resins uit het Anycubic-gamma, Michaël 2026-11-05); "on-request" = nog geen product gekozen. */
export type ResinAvailability = "available" | "on-request"

export type ResinCopy = {
  name: string
  /** Korte belofte in een halve zin. */
  tagline: string
  bestFor: string[]
  notFor: string
}

export type ResinInfo = {
  key: ResinKey
  /** Eigen detailpagina onder /materials/<slug>/, enkel voor resins die echt geprint en gefotografeerd zijn. */
  detailSlug?: string
  availability: ResinAvailability
  /** Kleuren die nu op voorraad liggen. */
  colorsInHouse: string[]
  /** Visuele staalkleur (CSS). */
  swatch: string
}

export const RESIN_ORDER: ResinKey[] = ["STANDARD", "ABS_LIKE", "HIGH_DETAIL", "SPECIALTY", "FLEXIBLE"]

export const RESINS: Record<ResinKey, ResinInfo> = {
  ABS_LIKE: {
    key: "ABS_LIKE",
    detailSlug: "abs-like-resin",
    availability: "available",
    colorsInHouse: ["Grijs", "Zwart"],
    swatch: "linear-gradient(135deg,#9aa3ad 0%,#6b7480 55%,#b9c0c8 100%)",
  },
  STANDARD: {
    key: "STANDARD",
    detailSlug: "standard-resin",
    availability: "available",
    colorsInHouse: [],
    swatch: "linear-gradient(135deg,#d6d9de 0%,#a9afb7 60%,#e6e8eb 100%)",
  },
  HIGH_DETAIL: {
    key: "HIGH_DETAIL",
    detailSlug: "high-detail-resin",
    availability: "available",
    colorsInHouse: [],
    swatch: "linear-gradient(135deg,#c7ccd3 0%,#8c949e 50%,#dfe3e7 100%)",
  },
  SPECIALTY: {
    key: "SPECIALTY",
    detailSlug: "specialty-resin",
    availability: "available",
    colorsInHouse: [],
    swatch: "linear-gradient(135deg,#cfe8ff 0%,#9cc7ef 45%,#eef6ff 100%)",
  },
  FLEXIBLE: {
    key: "FLEXIBLE",
    availability: "on-request",
    colorsInHouse: [],
    swatch: "linear-gradient(135deg,#3f4752 0%,#272d35 60%,#4b5563 100%)",
  },
}

const RESIN_COPY_NL: Record<ResinKey, ResinCopy> = {
  ABS_LIKE: {
    name: "ABS-like resin",
    tagline: "Taaier bij fijne details: sterk voor miniaturen met dunne delen.",
    bestFor: ["Tabletopminiaturen met dunne wapens en randen", "Figuren en bustes", "Prototypes die een tik moeten kunnen hebben"],
    notFor: "Niet voor stukken in de zon, buiten of in de buurt van warmte.",
  },
  STANDARD: {
    name: "Standard resin",
    tagline: "Scherp detail aan de laagste prijs per cm³.",
    bestFor: ["Decoratieve stukken en displays", "Schaalmodellen die niet belast worden", "Kijkmodellen en proefprints"],
    notFor: "Brosser dan ABS-like: minder geschikt voor dunne, uitstekende delen.",
  },
  HIGH_DETAIL: {
    name: "High Detail resin",
    tagline: "Voor wie elk detail wil zien: fijne texturen, gezichten, gravures.",
    bestFor: ["Verzamelfiguren en displaystukken", "Reliëf en fijne gravures", "Mastermodellen voor afgietsels"],
    notFor: "Zelfde beperkingen als standard resin bij warmte en buitengebruik.",
  },
  SPECIALTY: {
    name: "Specialty resin",
    tagline: "Transparant, extra taai of slijtvast, wanneer het project het echt vraagt.",
    bestFor: ["Transparante onderdelen en lichtdoorlatende stukken", "Bewegende onderdelen die slijtvast moeten zijn", "Projecten met een specifieke eis"],
    notFor: "Meer nawerk en testprints: altijd eerst overleg.",
  },
  FLEXIBLE: {
    name: "Flexibele resin",
    tagline: "Buigzaam en zacht, voor stukken die moeten meegeven.",
    bestFor: ["Afdichtingen en zachte doppen", "Grips en buffers"],
    notFor: "Nog niet gevalideerd: enkel op aanvraag, na overleg.",
  },
}

const RESIN_COPY_EN: Record<ResinKey, ResinCopy> = {
  ABS_LIKE: {
    name: "ABS-like resin",
    tagline: "Tougher on fine details: strong for miniatures with thin parts.",
    bestFor: ["Tabletop miniatures with thin weapons and edges", "Figures and busts", "Prototypes that need to survive a knock"],
    notFor: "Not for parts in the sun, outdoors or near heat.",
  },
  STANDARD: {
    name: "Standard resin",
    tagline: "Sharp detail at the lowest price per cm³.",
    bestFor: ["Decorative pieces and displays", "Scale models that carry no load", "Look-and-feel models and test prints"],
    notFor: "More brittle than ABS-like: less suited for thin, protruding parts.",
  },
  HIGH_DETAIL: {
    name: "High Detail resin",
    tagline: "For when every detail counts: fine textures, faces, engravings.",
    bestFor: ["Collector figures and display pieces", "Relief and fine engravings", "Master models for casting"],
    notFor: "Same limits as standard resin for heat and outdoor use.",
  },
  SPECIALTY: {
    name: "Specialty resin",
    tagline: "Clear, extra tough or wear resistant, when the project really needs it.",
    bestFor: ["Clear parts and light-transmitting pieces", "Moving parts that need wear resistance", "Projects with a specific requirement"],
    notFor: "More post-processing and test prints: always discussed first.",
  },
  FLEXIBLE: {
    name: "Flexible resin",
    tagline: "Bendable and soft, for parts that need to give.",
    bestFor: ["Seals and soft caps", "Grips and bumpers"],
    notFor: "Not validated yet: on request only, after a talk.",
  },
}

export function resinCopyByLocale(locale: Locale): Record<ResinKey, ResinCopy> {
  return locale === "en" ? RESIN_COPY_EN : RESIN_COPY_NL
}

/** Namen voor het materiaalveld in het contactformulier. */
export const RESIN_CONTACT_NAMES: string[] = RESIN_ORDER.map((key) => RESIN_COPY_NL[key].name)

/** Feiten over de printer, met bron. Enkel waarden uit de handleiding of de Anycubic-wiki. */
export const RESIN_PRINTER_FACTS = {
  printer: "Anycubic Photon Mono M7 Pro",
  technology: "MSLA",
  buildVolumeMm: { x: 223, y: 126, z: 230 },
  pixelUm: { x: 16.8, y: 24.8 },
  layerHeightMm: 0.05,
  postProcessing: "Anycubic Wash & Cure 3 Plus",
} as const

export const RESIN_SOURCES = [
  {
    label: "Anycubic Wiki: Resin guide for beginners",
    url: "https://wiki.anycubic.com/en/filament-and-resin/resin-guide",
  },
  {
    label: "Anycubic Wiki: Resin settings for the Photon series",
    url: "https://wiki.anycubic.com/en/filament-and-resin/resin-settings",
  },
  {
    label: "Anycubic EU-winkel: resins en kleuren",
    url: "https://eu.anycubic3d.com/products/",
  },
] as const

/**
 * Resinkleuren per type. Eén kleur per print: een resinprinter print uit één vat, dus geen meerkleurige prints in één stuk.
 * Bron: Anycubic EU-winkel (eu.anycubic3d.com), kleurnamen en hex-codes zoals Anycubic ze opgeeft,
 * opgehaald op 2026-11-05; alle hieronder vermelde varianten waren toen leverbaar (1 kg).
 * Op voorraad: ABS-like grijs en zwart (Michaël, 2026-11-05); alle andere kleuren en resins zijn leverbaar. Aanvullen of wijzigen = enkel deze lijst.
 */
export type ResinColor = {
  /** Naam zoals Anycubic hem gebruikt (handig om te herkennen en te bestellen). */
  anycubic: string
  nl: string
  en: string
  hex: string
  /** Doorschijnend: getoond op een dambord. */
  translucent?: boolean
  inHouse?: boolean
}

export type ResinColorGroup = {
  resin: ResinKey
  /** Product van Anycubic waarop de kleuren gebaseerd zijn. */
  product: string
  sourceUrl: string
  colors: ResinColor[]
}

const CLEAR_HEX = "#dfe9f2"

export const RESIN_COLOR_GROUPS: ResinColorGroup[] = [
  {
    resin: "ABS_LIKE",
    product: "Anycubic ABS-Like Resin Pro 2",
    sourceUrl: "https://eu.anycubic3d.com/products/abs-like-resin-pro-2",
    colors: [
      { anycubic: "Gray", nl: "Grijs", en: "Grey", hex: "#7E93A7", inHouse: true },
      { anycubic: "Black", nl: "Zwart", en: "Black", hex: "#212721", inHouse: true },
      { anycubic: "HD Gray", nl: "HD-grijs", en: "HD grey", hex: "#768692" },
      { anycubic: "White", nl: "Wit", en: "White", hex: "#EFF0F1" },
      { anycubic: "Beige", nl: "Beige", en: "Beige", hex: "#FCC89B" },
      { anycubic: "Purple", nl: "Paars", en: "Purple", hex: "#825DC7" },
      { anycubic: "Clear", nl: "Transparant", en: "Clear", hex: CLEAR_HEX, translucent: true },
      { anycubic: "Translucent Blue", nl: "Doorschijnend blauw", en: "Translucent blue", hex: "#077CAB", translucent: true },
      { anycubic: "Translucent Green", nl: "Doorschijnend groen", en: "Translucent green", hex: "#009A17", translucent: true },
      { anycubic: "Translucent Yellow", nl: "Doorschijnend geel", en: "Translucent yellow", hex: "#D5BF39", translucent: true },
    ],
  },
  {
    resin: "STANDARD",
    product: "Anycubic Standard Resin",
    sourceUrl: "https://eu.anycubic3d.com/products/colored-uv-resin",
    colors: [
      { anycubic: "Gray", nl: "Grijs", en: "Grey", hex: "#7E93A7" },
      { anycubic: "HD Gray", nl: "HD-grijs", en: "HD grey", hex: "#768692" },
      { anycubic: "Black", nl: "Zwart", en: "Black", hex: "#212721" },
      { anycubic: "White", nl: "Wit", en: "White", hex: "#EFF0F1" },
      { anycubic: "Light Beige", nl: "Lichtbeige", en: "Light beige", hex: "#F0BF9B" },
      { anycubic: "Crimson Clay", nl: "Roodbruin", en: "Crimson clay", hex: "#8F6457" },
      { anycubic: "Clear", nl: "Transparant", en: "Clear", hex: CLEAR_HEX, translucent: true },
      { anycubic: "Smoky Black", nl: "Rookzwart", en: "Smoky black", hex: "#688197", translucent: true },
      { anycubic: "Translucent Red", nl: "Doorschijnend rood", en: "Translucent red", hex: "#D22630", translucent: true },
      { anycubic: "Translucent Blue", nl: "Doorschijnend blauw", en: "Translucent blue", hex: "#077CAB", translucent: true },
      { anycubic: "Translucent Green", nl: "Doorschijnend groen", en: "Translucent green", hex: "#009A17", translucent: true },
      { anycubic: "Translucent Yellow", nl: "Doorschijnend geel", en: "Translucent yellow", hex: "#D5BF39", translucent: true },
    ],
  },
  {
    resin: "HIGH_DETAIL",
    product: "Anycubic 16K Standard Resin",
    sourceUrl: "https://eu.anycubic3d.com/products/16k-standard-resin",
    colors: [
      { anycubic: "Sky Gray", nl: "Donkergrijs", en: "Sky grey", hex: "#6D7073" },
      { anycubic: "Blue Mist Gray", nl: "Blauwgrijs", en: "Blue mist grey", hex: "#889BAE" },
      { anycubic: "Ice Cloud White", nl: "IJswit", en: "Ice cloud white", hex: "#E4E9E9" },
      { anycubic: "Light Beige", nl: "Lichtbeige", en: "Light beige", hex: "#F0BF9B" },
      { anycubic: "Orange Red", nl: "Oranjerood", en: "Orange red", hex: "#D1845E" },
    ],
  },
  {
    resin: "SPECIALTY",
    product: "Anycubic High Clear Resin + BJD Wear-Resistant Resin",
    sourceUrl: "https://eu.anycubic3d.com/products/high-clear-resin",
    colors: [
      { anycubic: "High Clear", nl: "Kristalhelder", en: "Crystal clear", hex: CLEAR_HEX, translucent: true },
      { anycubic: "Mia White", nl: "Huidtint licht", en: "Skin tone light", hex: "#EAE3DB" },
      { anycubic: "OB White", nl: "Huidtint ivoor", en: "Skin tone ivory", hex: "#E7D2BB" },
      { anycubic: "SOOM Natural", nl: "Huidtint naturel", en: "Skin tone natural", hex: "#ECD4B6" },
      { anycubic: "Mia Pink", nl: "Huidtint roze", en: "Skin tone pink", hex: "#F2D9CC" },
      { anycubic: "Storm Gray", nl: "Stormgrijs", en: "Storm grey", hex: "#868587" },
    ],
  },
]

/** Aantal verschillende kleuren in het aanbod (voor teksten). */
export const RESIN_COLOR_COUNT = new Set(RESIN_COLOR_GROUPS.flatMap((g) => g.colors.map((c) => c.anycubic + c.hex))).size

/**
 * Foto's van resinprints. credit "anycubic" = voorbeeldfoto van de fabrikant, gebruikt met schriftelijke
 * toestemming van Anycubic (Michaël, 2026-11-05); altijd zichtbaar gelabeld als voorbeeld van Anycubic,
 * nooit voorgesteld als eigen werk. credit "x3dprints" = eigen print, eigen foto.
 * Niet opgenomen: de Gundam-foto (ontwerp en merk van Bandai, niet gedekt door de toestemming van Anycubic).
 */
export type ResinPhoto = {
  src: string
  width: number
  height: number
  /** Categorie op de site. */
  resin: ResinKey
  /** Exacte resin waarmee het voorbeeld geprint is. */
  resinProduct: string
  credit: "anycubic" | "x3dprints"
  altNl: string
  altEn: string
  captionNl: string
  captionEn: string
}

const P = "/images/resin/"

export const RESIN_PHOTOS: ResinPhoto[] = [
  {
    src: `${P}abs-like-resin-3-grijs-samoerai-ruiter-anycubic.webp`,
    width: 800, height: 800, resin: "ABS_LIKE", resinProduct: "Anycubic ABS-Like Resin 3.0, Gray", credit: "anycubic",
    altNl: "Resin 3D-print van een samoerai op een gehoornd fabeldier in grijze ABS-like resin, met fijn harnas, manen en een dun zwaard",
    altEn: "Resin 3D print of a samurai riding a horned mythical beast in grey ABS-like resin, with fine armour, mane and a thin sword",
    captionNl: "Samoerai-ruiter in ABS-like resin: dunne zwaarden en vlammen blijven heel",
    captionEn: "Samurai rider in ABS-like resin: thin swords and flames stay intact",
  },
  {
    src: `${P}abs-like-resin-2-grijs-gevleugelde-ridder-anycubic.webp`,
    width: 800, height: 800, resin: "ABS_LIKE", resinProduct: "Anycubic ABS-Like Resin 2.0, Gray", credit: "anycubic",
    altNl: "Resin 3D-print van een gevleugelde ridder in grijze ABS-like resin, elke veer van de vleugels apart zichtbaar",
    altEn: "Resin 3D print of a winged knight in grey ABS-like resin, every feather of the wings visible",
    captionNl: "Gevleugelde ridder in ABS-like resin: elke veer apart",
    captionEn: "Winged knight in ABS-like resin: every feather separate",
  },
  {
    src: `${P}water-wash-abs-like-resin-3-grijs-draak-anycubic.webp`,
    width: 800, height: 800, resin: "ABS_LIKE", resinProduct: "Anycubic Water-Wash ABS-Like Resin 3.0, Gray", credit: "anycubic",
    altNl: "Resin 3D-print van een opgerolde draak met schubben en stekels in grijze ABS-like resin",
    altEn: "Resin 3D print of a coiled dragon with scales and spikes in grey ABS-like resin",
    captionNl: "Draak in ABS-like resin: schubben en stekels tot in het kleinste detail",
    captionEn: "Dragon in ABS-like resin: scales and spikes down to the smallest detail",
  },
  {
    src: `${P}tough-resin-ultra-grijs-figuur-anycubic.webp`,
    width: 800, height: 800, resin: "ABS_LIKE", resinProduct: "Anycubic Tough Resin Ultra", credit: "anycubic",
    altNl: "Resin 3D-print van een beertje op een opengewerkte bol, geprint in taaie resin",
    altEn: "Resin 3D print of a little bear on an openwork sphere, printed in tough resin",
    captionNl: "Opengewerkte vorm in taaie resin: sterk ondanks de gaten",
    captionEn: "Openwork shape in tough resin: strong despite the holes",
  },
  {
    src: `${P}tough-resin-2-transparante-moersleutel-anycubic.webp`,
    width: 800, height: 800, resin: "ABS_LIKE", resinProduct: "Anycubic Tough Resin 2.0, Clear", credit: "anycubic",
    altNl: "Transparante moersleutel, 3D-geprint in taaie resin, als voorbeeld van een functioneel onderdeel",
    altEn: "Clear spanner 3D printed in tough resin, as an example of a functional part",
    captionNl: "Functioneel stuk in transparante taaie resin",
    captionEn: "Functional part in clear tough resin",
  },
  {
    src: `${P}standard-resin-grijs-samoerai-vaandel-anycubic.webp`,
    width: 800, height: 800, resin: "STANDARD", resinProduct: "Anycubic Standard Resin, Gray", credit: "anycubic",
    altNl: "Resin 3D-print van een samoerai met vaandel en katana in grijze standard resin, met gevlochten koorden en stoftextuur",
    altEn: "Resin 3D print of a samurai with banner and katana in grey standard resin, with braided cords and fabric texture",
    captionNl: "Samoerai in standard resin: stoftextuur op het vaandel",
    captionEn: "Samurai in standard resin: fabric texture on the banner",
  },
  {
    src: `${P}standard-resin-v2-grijs-barbaar-miniatuur-anycubic.webp`,
    width: 800, height: 800, resin: "STANDARD", resinProduct: "Anycubic Standard Resin V2, Gray", credit: "anycubic",
    altNl: "Resin 3D-print van een gehoornde barbaar met strijdbijl en ketting in grijze standard resin, op een sokkel met de naam Anycubic",
    altEn: "Resin 3D print of a horned barbarian with battle axe and chain in grey standard resin, on a base with the Anycubic name",
    captionNl: "Barbaar in standard resin V2: ketting en maliën scherp",
    captionEn: "Barbarian in standard resin V2: chain and mail crisp",
  },
  {
    src: `${P}water-wash-resin-2-grijs-gevleugelde-figuur-anycubic.webp`,
    width: 800, height: 800, resin: "STANDARD", resinProduct: "Anycubic Water-Wash Resin 2.0, Gray", credit: "anycubic",
    altNl: "Resin 3D-print van een gevleugelde figuur met wijd gespreide vleugels in grijze resin",
    altEn: "Resin 3D print of a winged figure with widely spread wings in grey resin",
    captionNl: "Gespreide vleugels in standaard resin",
    captionEn: "Spread wings in standard resin",
  },
  {
    src: `${P}16k-standard-resin-sky-grey-draakkrijger-miniatuur-anycubic.webp`,
    width: 800, height: 800, resin: "HIGH_DETAIL", resinProduct: "Anycubic 16K Standard Resin, Sky Grey", credit: "anycubic",
    altNl: "Resin 3D-print van een draakkrijger met boog en zwaard in donkergrijze high detail resin, met fijn gegraveerd harnas",
    altEn: "Resin 3D print of a dragon warrior with bow and sword in dark grey high detail resin, with finely engraved armour",
    captionNl: "Draakkrijger in High Detail (16K) resin: gravures in het harnas",
    captionEn: "Dragon warrior in High Detail (16K) resin: engravings in the armour",
  },
  {
    src: `${P}high-clear-resin-transparante-ballerina-anycubic.webp`,
    width: 800, height: 800, resin: "SPECIALTY", resinProduct: "Anycubic High Clear Resin", credit: "anycubic",
    altNl: "Transparante ballerina, 3D-geprint in heldere resin, met een glasachtige tutu",
    altEn: "Clear ballerina 3D printed in transparent resin, with a glass-like tutu",
    captionNl: "Ballerina in kristalheldere resin (Specialty)",
    captionEn: "Ballerina in crystal clear resin (Specialty)",
  },
  {
    src: `${P}14k-texture-resin-hd-grijs-figuur-anycubic.webp`,
    width: 800, height: 800, resin: "SPECIALTY", resinProduct: "Anycubic 14K Texture Resin, HD Gray", credit: "anycubic",
    altNl: "Resin 3D-print van een figuur in kronkelende rook in grijze textuurresin",
    altEn: "Resin 3D print of a figure in swirling smoke in grey texture resin",
    captionNl: "Rookfiguur in textuurresin (Specialty)",
    captionEn: "Smoke figure in texture resin (Specialty)",
  },
  {
    src: `${P}high-speed-resin-2-grijs-ruimteschip-anycubic.webp`,
    width: 800, height: 800, resin: "SPECIALTY", resinProduct: "Anycubic High Speed Resin 2.0, Gray", credit: "anycubic",
    altNl: "Resin 3D-print van een ruimteschip met turbines en landingspoten in grijze resin",
    altEn: "Resin 3D print of a spaceship with turbines and landing legs in grey resin",
    captionNl: "Ruimteschip in snelle resin (Specialty): turbinebladen scherp",
    captionEn: "Spaceship in high speed resin (Specialty): turbine blades crisp",
  },
]

/** Laatste inhoudelijke wijziging van de resinpagina's (pagina en sitemap gebruiken dezelfde datum). */
export const RESIN_LAST_UPDATED = "2026-11-06"
