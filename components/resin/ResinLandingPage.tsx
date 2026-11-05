// Hoofdpagina resin 3D printen (NL en EN). Server component, verkoopsgericht opgebouwd:
// belofte en prijs bovenaan, dan bewijs (foto's), toepassingen, resins, prijsberekening, kleuren,
// werkwijze, en pas daarna de uitleg (resin tegenover FDM) voor wie wil vergelijken.
// Alle bedragen komen uit lib/resin-pricing.ts (zelfde bron als /pricing#resin en /materials).
import Link from "next/link"
import type { Metadata } from "next"
import { Check } from "lucide-react"
import ContentTableOfContents from "@/components/ContentTableOfContents"
import GlassCard from "@/components/GlassCard"
import Reveal from "@/components/Reveal"
import ShimmerButton from "@/components/ShimmerButton"
import ResinColors from "@/components/resin/ResinColors"
import ResinGallery from "@/components/resin/ResinGallery"
import ResinLayerVisual from "@/components/resin/ResinLayerVisual"
import ResinPriceCalculator from "@/components/resin/ResinPriceCalculator"
import ResinPrintAnimation from "@/components/resin/ResinPrintAnimation"
import { localizeHref } from "@/lib/i18n/paths"
import {
  RESINS,
  RESIN_COLOR_COUNT,
  RESIN_LAST_UPDATED,
  RESIN_ORDER,
  RESIN_PHOTOS,
  RESIN_PRINTER_FACTS,
  RESIN_SOURCES,
  resinCopyByLocale,
} from "@/lib/resin-catalog"
import {
  RESIN_EXAMPLES,
  RESIN_RATE_IS_FROM,
  RESIN_SETUP_EUR,
  formatEur,
  publicResinRate,
  resinCalcOptions,
  resinFromPrice,
  resinJobEstimate,
} from "@/lib/resin-pricing"
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildHowToSchema,
  buildOfferCatalog,
  buildServiceSchema,
  type SchemaOfferInput,
} from "@/lib/seo"

type Locale = "nl" | "en"

const BASE = "https://www.x3dprints.be"
const PATH = "/resin-3d-printen/"

export function resinPageUrl(locale: Locale): string {
  return locale === "en" ? `${BASE}/en${PATH}` : `${BASE}${PATH}`
}

const FROM_PRICE = resinFromPrice()
const ABS_RATE = publicResinRate("ABS_LIKE") ?? 0
const STD_RATE = publicResinRate("STANDARD") ?? 0
const HD_RATE = publicResinRate("HIGH_DETAIL") ?? 0
const { x: BX, y: BY, z: BZ } = RESIN_PRINTER_FACTS.buildVolumeMm
const TABLE_KEYS = ["STANDARD", "ABS_LIKE", "HIGH_DETAIL"] as const

function eur(value: number, locale: Locale, decimals = 2) {
  return formatEur(value, locale, decimals)
}

function longDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "nl-BE", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${iso}T12:00:00Z`),
  )
}

const COPY = {
  nl: {
    metaTitle: "Resin 3D printen: miniaturen en fijn detail | X3DPrints",
    metaDescription: `Resin 3D printen in Herzele: haarscherpe miniaturen, figuren en prototypes. Alle resins en ${RESIN_COLOR_COUNT} kleuren, bestand persoonlijk nagekeken. Al vanaf ${eur(FROM_PRICE, "nl", 0)}.`,
    ogAlt: "Resin 3D printen bij X3DPrints",
    eyebrow: "Resin 3D printen in Herzele",
    h1: "Resin 3D printen: haarscherpe miniaturen, figuren en prototypes",
    lead: `Resin 3D printen (MSLA) bouwt je model uit lagen van 0,05 mm hars die uitharden met UV-licht. Zo krijg je details die filament niet haalt. Een miniatuur heb je al vanaf ${eur(FROM_PRICE, "nl", 0)}.`,
    benefits: [
      "Details tot 0,05 mm: gezichten, gravures en dunne wapens blijven scherp",
      `Alle resins en ${RESIN_COLOR_COUNT} kleuren leverbaar, grijs en zwart op voorraad`,
      "Elk bestand persoonlijk nagekeken, prijs vooraf, geen minimumprijs",
      "Gratis afhalen in Herzele, 24 op 7, of verzending in heel België",
    ],
    ctaQuote: "Vraag je resinprint aan",
    ctaPrice: "Vergelijk de resins",
    facts: [
      { k: `${BX} × ${BY} × ${BZ} mm`, v: "maximale printgrootte" },
      { k: "0,05 mm", v: "laagdikte" },
      { k: `${eur(STD_RATE, "nl")}`, v: "vanaf, per cm³" },
      { k: eur(FROM_PRICE, "nl", 0), v: "miniatuur vanaf" },
    ],
    toc: "Inhoud",
    updated: "Laatst bijgewerkt",
    author: "Geschreven door Michaël, X3DPrints in Herzele",
    sections: {
      photos: "Zo scherp is resin",
      uses: "Wat laat jij in resin printen?",
      materials: "Kies je resin",
      price: "Bereken je prijs voor resin 3D printen",
      colors: "Welke kleuren zijn mogelijk?",
      process: "Van bestand tot print in vijf stappen",
      compare: "Resin of FDM: wat kies je?",
      file: "Je bestand aanleveren",
      faq: "Veelgestelde vragen over resin 3D printen",
      sources: "Bronnen",
    },
    usesIntro: "Resin haalt het meest uit kleine stukken waar je het detail van dichtbij bekijkt.",
    uses: [
      { t: "Tabletopminiaturen", d: "Gezichten, wapens en uitrusting op 28 tot 32 mm, scherp genoeg om te schilderen. Ook voorgesupporte bestanden zijn welkom." },
      { t: "Figuren en bustes", d: "Verzamelstukken, personages en portretten tot 23 cm hoog, hol geprint waar het kan: minder resin, lagere prijs." },
      { t: "Challenge coins en reliëf", d: "Fijne gravures, tekst en reliëf die bij filament in de laaglijnen verdwijnen." },
      { t: "Schaalmodellen", d: "Auto's, treinen en maquettes in schaal 1/43, 1/87 of kleiner, met details die kloppen." },
      { t: "Prototypes met fijn detail", d: "Kleine behuizingen, knoppen en vormstudies waar het uitzicht telt." },
      { t: "Mastermodellen", d: "Een glad model als basis voor een siliconen mal of een afgietsel." },
    ],
    usesCta: "Stuur je bestand",
    materialsIntro: "Elke resin heeft één duidelijke prijs per cm³. Twijfel je? Ik raad je de juiste aan voor jouw stuk.",
    available: "Beschikbaar",
    onRequest: "Op aanvraag",
    pickResin: "Kies deze resin",
    from: "vanaf",
    readMore: "Alles over",
    priceIntro: `Kies je resin, de grootte en het aantal: je ziet meteen je prijs. Je betaalt per cm³ netto modelvolume plus ${eur(RESIN_SETUP_EUR, "nl")} setup per opdracht, en meerdere stukken in één opdracht delen die setup.`,
    examplesTitle: "Voorbeeldprijzen per opdracht",
    priceHead: ["Voorbeeld", "Volume", "Standard", "ABS-like", "High Detail"],
    priceCaption: "Prijzen voor resin 3D printen per opdracht",
    priceNote: "Prijs per opdracht, zonder verzending; afhalen in Herzele is gratis. Btw niet toegepast (kleineondernemersregeling): zelfde prijs voor particulieren en bedrijven. Grotere reeks? Dan maak ik een scherpe prijs op maat.",
    priceIncluded: "Inbegrepen: bestand nakijken, supports plaatsen, printen, wassen, uitharden, supports verwijderen en controle.",
    whyTitle: "Waarom resin printen bij X3DPrints?",
    why: [
      { t: "Een mens, geen uploadportaal", d: "Ik kijk elk bestand zelf na en zeg het eerlijk als iets beter anders kan." },
      { t: "Prijs vooraf", d: "Je ziet je prijs hierboven al, en je offerte komt er zonder verrassingen." },
      { t: "Alle resins, veel kleuren", d: `Standard, ABS-like, High Detail en Specialty, in ${RESIN_COLOR_COUNT} kleuren.` },
      { t: "Lokaal in Herzele", d: "Gratis afhalen 24 op 7 in de afhaalbox, of verzending in heel België." },
    ],
    process: [
      { t: "Stuur je bestand of link", d: "STL, OBJ of 3MF, of een link naar MakerWorld, Printables of een andere bron. Vermeld het aantal en waarvoor het dient." },
      { t: "Ik kijk je bestand na", d: "Schaal, dunne delen, hol of massief en de beste ligging. Je krijgt een duidelijke prijs voor er iets geprint wordt." },
      { t: "Printen op de M7 Pro", d: "Lagen van 0,05 mm, met supports zoveel mogelijk op plaatsen die je achteraf niet ziet." },
      { t: "Wassen en uitharden", d: "Spoelen in isopropylalcohol en naharden onder UV in de Anycubic Wash & Cure 3 Plus." },
      { t: "Afwerken en meegeven", d: "Supports weg, controle onder goed licht. Gratis afhalen in de afhaalbox in Herzele, 24 op 7, of verzending." },
    ],
    howToName: "Een resin 3D print laten maken bij X3DPrints",
    howToDesc: "Van bestand tot afgewerkte resinprint in vijf stappen: aanleveren, nakijken, printen, wassen en uitharden, afwerken.",
    whatTitle: "Wat is resin 3D printen?",
    whatBody: [
      "Bij resin 3D printen hangt het model ondersteboven in een bak vloeibare hars. Een lcd-scherm onder de bak belicht per laag precies de vorm van die doorsnede met UV-licht, waardoor de hars daar uithardt. Laag na laag trekt het platform het model omhoog.",
      "De techniek heet MSLA (masked stereolithography): een variant van SLA waarbij een scherm de hele laag in één keer belicht in plaats van een laser die lijnen tekent. Het resultaat is een glad oppervlak met details die je met een filamentprinter niet haalt.",
    ],
    compareIntro: "Allebei 3D printen, maar voor een ander soort stuk. Twijfel je, stuur je bestand: ik zeg je eerlijk welke techniek beter past.",
    compareHead: ["", "Resin (MSLA)", "FDM (filament)"],
    compareRows: [
      ["Detail", "Zeer fijn, laaglijnen nauwelijks zichtbaar (0,05 mm)", "Zichtbare laaglijnen (0,12 tot 0,2 mm)"],
      ["Sterkte", "Hard, eerder bros; ABS-like is taaier", "Taai; PETG en PC voor belaste stukken"],
      ["Buiten en zon", "Niet geschikt voor langdurig buitengebruik", "Goed met PETG of ASA"],
      ["Warmte", "Beperkt: volgens de Anycubic-tabel rond 50 tot 70 °C", "Hoger met PETG, ASA of PC"],
      ["Maximale grootte", `${BX} × ${BY} × ${BZ} mm in één stuk`, "Tot ongeveer 35 × 32 × 35 cm in één stuk"],
      ["Kleuren", "Eén kleur per print", "Ook meerkleurig in één print"],
      ["Ideaal voor", "Miniaturen, figuren, coins, fijne prototypes", "Onderdelen, behuizingen, grote stukken"],
    ],
    compareCaption: "Vergelijking tussen resin en FDM 3D printen bij X3DPrints",
    compareLink: "Meer over 3D printen met filament",
    notTitle: "Hiervoor kies je beter filament",
    notList: ["Stukken voor buiten, in de zon of bij warmte", "Contact met voedsel of drank", "Speelgoed voor jonge kinderen", "Medische of tandheelkundige toepassingen"],
    fileIntro: "Hoe beter je bestand, hoe sneller je prijs. Geen bestand? Ik kan het ook tekenen (ontwerp aan € 45 per uur).",
    fileList: [
      "STL, OBJ of 3MF, op de juiste schaal in millimeter",
      `Past het niet in ${BX} × ${BY} × ${BZ} mm, dan bekijk ik of het in delen kan, of beter in filament`,
      "Heel dunne delen, zoals speren of antennes, signaleer ik vooraf",
      "Grote massieve stukken print ik hol met afvoergaatjes: minder resin, lagere prijs",
      "Voorgesupporte bestanden van makers zijn welkom",
      "Gekocht of gedownload model? Zorg dat de licentie printen voor jou toelaat",
    ],
    faq: [
      { q: "Wat kost resin 3D printen?", a: `Je betaalt per cm³ modelvolume plus ${eur(RESIN_SETUP_EUR, "nl")} setup per opdracht. Standard resin kost ${eur(STD_RATE, "nl")} per cm³, ABS-like ${eur(ABS_RATE, "nl")} en High Detail ${eur(HD_RATE, "nl")}. Een kleine miniatuur heb je al vanaf ${eur(resinJobEstimate("STANDARD", 3) ?? 0, "nl", 0)}, zeven miniaturen samen vanaf ${eur(resinJobEstimate("STANDARD", 37) ?? 0, "nl", 0)}. Er is geen minimumprijs.` },
      { q: "Wat is het verschil tussen resin en FDM 3D printen?", a: "Resin hardt vloeibare hars laag per laag uit met UV-licht en geeft heel fijn detail met lagen van 0,05 mm. FDM smelt filament en legt het in sporen neer: sterker en groter, maar met zichtbare laaglijnen. Resin kies je voor miniaturen en figuren, FDM voor onderdelen en grote stukken." },
      { q: "Welke resin kies ik?", a: "Standard resin voor decoratieve stukken en kijkmodellen, aan de laagste prijs. ABS-like voor miniaturen met dunne delen, want die is taaier. High Detail als elk detail moet opvallen, zoals bij verzamelfiguren. Specialty voor transparante of extra slijtvaste stukken. Ik help je kiezen." },
      { q: "Is een resinprint breekbaar?", a: "Resin is hard maar brosser dan filament. Dunne delen kunnen breken als ze vallen. Voor miniaturen met dunne zwaarden of speren raad ik ABS-like resin aan, die taaier is bij fijne details. Voor stukken die belast worden, is filament de betere keuze." },
      { q: "Kan een resinprint buiten of in de zon?", a: "Liever niet. UV-licht blijft resin uitharden, waardoor die op termijn verkleurt en brosser wordt. Ook warmte is een grens: volgens de Anycubic-tabel ligt de vervormingstemperatuur van de meeste resins rond 50 tot 70 °C. Voor buiten kies je beter filament in ASA of PETG." },
      { q: "Hoe groot kan een resinprint zijn?", a: `Tot ${BX} × ${BY} × ${BZ} mm in één stuk. Grotere modellen kan ik vaak in delen printen die je verlijmt. Voor echt grote stukken is filament goedkoper en sterker.` },
      { q: "Kan het in kleur, of in meerdere kleuren?", a: `Elke resinprint is uit één kleur: een resinprinter print uit één bak hars, dus meerdere kleuren in één print kan niet. Grijs en zwart liggen op voorraad, en ${RESIN_COLOR_COUNT} kleuren uit het gamma van Anycubic zijn leverbaar, van wit en beige tot transparant en doorschijnend rood, blauw of groen. Meer kleuren kan door delen apart te printen, door te schilderen (primer vanaf € 10), of met een meerkleurige filamentprint.` },
      { q: "Welke bestanden kan ik aanleveren?", a: "STL, OBJ of 3MF, of een link naar het model. Ik controleer schaal, dunne delen en of het hol kan, en je krijgt een prijs voor er iets geprint wordt." },
      { q: "Is resin veilig om vast te nemen?", a: "Een gewassen en volledig uitgeharde print is vaste kunststof. Ik was en hard elke print na volgens de richtlijnen van Anycubic. Resinprints zijn niet bedoeld voor contact met voedsel, voor speelgoed van jonge kinderen of voor medisch gebruik." },
      { q: "Hoe snel heb ik mijn resinprint?", a: "Meestal enkele werkdagen na je akkoord, afhankelijk van de planning en de nabewerking. Heb je een deadline, vermeld die dan in je aanvraag." },
    ],
    breadcrumbHome: "Home",
    breadcrumbSelf: "Resin 3D printen",
    ctaTitle: "Klaar om je model in resin te zien?",
    ctaBody: "Stuur je bestand of link. Ik kijk het zelf na en je krijgt een duidelijke prijs, zonder verplichtingen.",
    ctaSecondary: "Liever meteen een bericht sturen",
    contactMaterial: "Resin",
    related: [
      { href: "/3d-printen", t: "3D printen met filament", d: "Voor onderdelen, behuizingen en grote stukken." },
      { href: "/segments/3d-printing-tabletop", t: "3D printen voor tabletop", d: "Miniaturen, terrain en organizers voor je speltafel." },
      { href: "/blog/3d-printen-mini-figuren", t: "Mini-figuren laten printen", d: "Tips voor figuren en kleine modellen." },
      { href: "/3d-modelleren", t: "3D modelleren", d: "Nog geen bestand? Ik teken het voor je." },
    ],
    relatedTitle: "Verder lezen",
    serviceName: "Resin 3D printen",
    serviceType: "Resin 3D-printen (MSLA)",
  },
  en: {
    metaTitle: "Resin 3D printing: miniatures and fine detail | X3DPrints",
    metaDescription: `Resin 3D printing in Herzele, Belgium: razor-sharp miniatures, figures and prototypes. All resins and ${RESIN_COLOR_COUNT} colours, file checked personally. From ${eur(FROM_PRICE, "en", 0)}.`,
    ogAlt: "Resin 3D printing at X3DPrints",
    eyebrow: "Resin 3D printing in Herzele",
    h1: "Resin 3D printing: razor-sharp miniatures, figures and prototypes",
    lead: `Resin 3D printing (MSLA) builds your model from 0.05 mm layers of resin cured by UV light. That gives you detail filament cannot reach. A miniature starts at just ${eur(FROM_PRICE, "en", 0)}.`,
    benefits: [
      "Detail down to 0.05 mm: faces, engravings and thin weapons stay sharp",
      `All resins and ${RESIN_COLOR_COUNT} colours available, grey and black in stock`,
      "Every file checked personally, price upfront, no minimum price",
      "Free pickup in Herzele, 24/7, or shipping across Belgium",
    ],
    ctaQuote: "Request your resin print",
    ctaPrice: "Compare the resins",
    facts: [
      { k: `${BX} × ${BY} × ${BZ} mm`, v: "maximum print size" },
      { k: "0.05 mm", v: "layer height" },
      { k: `${eur(STD_RATE, "en")}`, v: "from, per cm³" },
      { k: eur(FROM_PRICE, "en", 0), v: "miniature from" },
    ],
    toc: "Contents",
    updated: "Last updated",
    author: "Written by Michaël, X3DPrints in Herzele",
    sections: {
      photos: "This is how sharp resin is",
      uses: "What will you print in resin?",
      materials: "Choose your resin",
      price: "Calculate your resin 3D printing price",
      colors: "Which colours are possible?",
      process: "From file to print in five steps",
      compare: "Resin or FDM: which one?",
      file: "Supplying your file",
      faq: "Frequently asked questions about resin 3D printing",
      sources: "Sources",
    },
    usesIntro: "Resin gets the most out of small pieces whose detail you look at up close.",
    uses: [
      { t: "Tabletop miniatures", d: "Faces, weapons and gear at 28 to 32 mm, sharp enough to paint. Pre-supported files are welcome." },
      { t: "Figures and busts", d: "Collectibles, characters and portraits up to 23 cm tall, hollowed where possible: less resin, lower price." },
      { t: "Challenge coins and relief", d: "Fine engravings, text and relief that disappear in the layer lines of filament." },
      { t: "Scale models", d: "Cars, trains and dioramas at 1/43, 1/87 or smaller, with details that are right." },
      { t: "Prototypes with fine detail", d: "Small housings, buttons and form studies where looks matter." },
      { t: "Master models", d: "A smooth model as the basis for a silicone mould or a cast." },
    ],
    usesCta: "Send your file",
    materialsIntro: "Every resin has one clear price per cm³. Not sure? I will recommend the right one for your part.",
    available: "Available",
    onRequest: "On request",
    pickResin: "Choose this resin",
    from: "from",
    readMore: "All about",
    priceIntro: `Choose your resin, size and quantity: you see your price straight away. You pay per cm³ of net model volume plus ${eur(RESIN_SETUP_EUR, "en")} setup per order, and several pieces in one order share that setup.`,
    examplesTitle: "Example prices per order",
    priceHead: ["Example", "Volume", "Standard", "ABS-like", "High Detail"],
    priceCaption: "Prices for resin 3D printing per order",
    priceNote: "Price per order, excluding shipping; pickup in Herzele is free. VAT not applied (Belgian small business scheme): same price for consumers and businesses. Larger run? I will make you a sharp custom price.",
    priceIncluded: "Included: file check, placing supports, printing, washing, curing, removing supports and a check.",
    whyTitle: "Why resin printing at X3DPrints?",
    why: [
      { t: "A person, not an upload portal", d: "I check every file myself and tell you honestly if something can be done better." },
      { t: "Price upfront", d: "You already see your price above, and your quote comes without surprises." },
      { t: "All resins, many colours", d: `Standard, ABS-like, High Detail and Specialty, in ${RESIN_COLOR_COUNT} colours.` },
      { t: "Local in Herzele", d: "Free pickup 24/7 from the pickup box, or shipping across Belgium." },
    ],
    process: [
      { t: "Send your file or link", d: "STL, OBJ or 3MF, or a link to MakerWorld, Printables or another source. Mention the quantity and what it is for." },
      { t: "I check your file", d: "Scale, thin parts, hollow or solid and the best orientation. You get a clear price before anything is printed." },
      { t: "Printing on the M7 Pro", d: "0.05 mm layers, with supports placed where you will not see them afterwards whenever possible." },
      { t: "Washing and curing", d: "Rinsing in isopropyl alcohol and post-curing under UV in the Anycubic Wash & Cure 3 Plus." },
      { t: "Finishing and hand-over", d: "Supports removed, checked under good light. Free pickup from the pickup box in Herzele, 24/7, or shipping." },
    ],
    howToName: "Getting a resin 3D print made at X3DPrints",
    howToDesc: "From file to finished resin print in five steps: supply, check, print, wash and cure, finish.",
    whatTitle: "What is resin 3D printing?",
    whatBody: [
      "In resin 3D printing the model hangs upside down in a vat of liquid resin. An LCD screen under the vat exposes the exact shape of each layer with UV light, curing the resin there. Layer by layer, the build plate lifts the model up.",
      "The technique is called MSLA (masked stereolithography): a variant of SLA where a screen exposes the whole layer at once instead of a laser drawing lines. The result is a smooth surface with detail a filament printer cannot reach.",
    ],
    compareIntro: "Both are 3D printing, but for a different kind of part. Not sure? Send your file and I will tell you honestly which technique fits better.",
    compareHead: ["", "Resin (MSLA)", "FDM (filament)"],
    compareRows: [
      ["Detail", "Very fine, layer lines barely visible (0.05 mm)", "Visible layer lines (0.12 to 0.2 mm)"],
      ["Strength", "Hard, rather brittle; ABS-like is tougher", "Tough; PETG and PC for loaded parts"],
      ["Outdoors and sun", "Not suited for long-term outdoor use", "Good with PETG or ASA"],
      ["Heat", "Limited: about 50 to 70 °C according to the Anycubic table", "Higher with PETG, ASA or PC"],
      ["Maximum size", `${BX} × ${BY} × ${BZ} mm in one piece`, "Up to about 35 × 32 × 35 cm in one piece"],
      ["Colours", "One colour per print", "Multicolour in one print possible"],
      ["Ideal for", "Miniatures, figures, coins, fine prototypes", "Parts, housings, large pieces"],
    ],
    compareCaption: "Comparison of resin and FDM 3D printing at X3DPrints",
    compareLink: "More about filament 3D printing",
    notTitle: "For these, filament is the better choice",
    notList: ["Parts for outdoors, in the sun or near heat", "Contact with food or drink", "Toys for young children", "Medical or dental applications"],
    fileIntro: "The better your file, the faster your price. No file? I can model it too (design at € 45 per hour).",
    fileList: [
      "STL, OBJ or 3MF, at the right scale in millimetres",
      `If it does not fit in ${BX} × ${BY} × ${BZ} mm, I check whether it can be split, or is better in filament`,
      "I flag very thin parts, like spears or antennas, upfront",
      "Large solid pieces are printed hollow with drain holes: less resin, lower price",
      "Pre-supported files from creators are welcome",
      "Bought or downloaded model? Make sure the licence allows printing for you",
    ],
    faq: [
      { q: "How much does resin 3D printing cost?", a: `You pay per cm³ of model volume plus ${eur(RESIN_SETUP_EUR, "en")} setup per order. Standard resin costs ${eur(STD_RATE, "en")} per cm³, ABS-like ${eur(ABS_RATE, "en")} and High Detail ${eur(HD_RATE, "en")}. A small miniature starts at ${eur(resinJobEstimate("STANDARD", 3) ?? 0, "en", 0)}, seven miniatures together from ${eur(resinJobEstimate("STANDARD", 37) ?? 0, "en", 0)}. There is no minimum price.` },
      { q: "What is the difference between resin and FDM 3D printing?", a: "Resin cures liquid resin layer by layer with UV light and gives very fine detail with 0.05 mm layers. FDM melts filament and lays it down in tracks: stronger and larger, but with visible layer lines. Choose resin for miniatures and figures, FDM for parts and large pieces." },
      { q: "Which resin should I choose?", a: "Standard resin for decorative pieces and display models, at the lowest price. ABS-like for miniatures with thin parts, because it is tougher. High Detail when every detail must stand out, as on collector figures. Specialty for clear or extra wear-resistant parts. I will help you choose." },
      { q: "Is a resin print fragile?", a: "Resin is hard but more brittle than filament. Thin parts can break when dropped. For miniatures with thin swords or spears I recommend ABS-like resin, which is tougher on fine details. For parts under load, filament is the better choice." },
      { q: "Can a resin print go outdoors or in the sun?", a: "Better not. UV light keeps curing resin, so it discolours and becomes more brittle over time. Heat is a limit too: according to the Anycubic table most resins deform at about 50 to 70 °C. For outdoor use, filament in ASA or PETG is a better choice." },
      { q: "How large can a resin print be?", a: `Up to ${BX} × ${BY} × ${BZ} mm in one piece. Larger models can often be printed in parts that you glue together. For really large pieces filament is cheaper and stronger.` },
      { q: "Can it be printed in colour, or in several colours?", a: `Every resin print is a single colour: a resin printer prints from one vat of resin, so several colours in one print is not possible. Grey and black are in stock, and ${RESIN_COLOR_COUNT} colours from the Anycubic range are available, from white and beige to clear and translucent red, blue or green. For more colours, print parts separately, paint the print (primer from € 10), or choose a multicolour filament print.` },
      { q: "Which files can I supply?", a: "STL, OBJ or 3MF, or a link to the model. I check scale, thin parts and whether it can be hollowed, and you get a price before anything is printed." },
      { q: "Is resin safe to handle?", a: "A washed and fully cured print is solid plastic. I wash and post-cure every print following Anycubic's guidelines. Resin prints are not meant for contact with food, for toys for young children or for medical use." },
      { q: "How fast will I have my resin print?", a: "Usually a few working days after your approval, depending on the schedule and post-processing. Have a deadline? Mention it in your request." },
    ],
    breadcrumbHome: "Home",
    breadcrumbSelf: "Resin 3D printing",
    ctaTitle: "Ready to see your model in resin?",
    ctaBody: "Send your file or link. I check it myself and you get a clear price, no strings attached.",
    ctaSecondary: "Rather send a message straight away",
    contactMaterial: "Resin",
    related: [
      { href: "/3d-printen", t: "Filament 3D printing", d: "For parts, housings and large pieces." },
      { href: "/segments/3d-printing-tabletop", t: "3D printing for tabletop", d: "Miniatures, terrain and organisers for your table." },
      { href: "/blog/3d-printen-mini-figuren", t: "Getting mini figures printed", d: "Tips for figures and small models." },
      { href: "/3d-modelleren", t: "3D modelling", d: "No file yet? I can model it for you." },
    ],
    relatedTitle: "Read more",
    serviceName: "Resin 3D printing",
    serviceType: "Resin 3D printing (MSLA)",
  },
} as const

const IDS = {
  photos: "resin-fotos",
  uses: "resin-toepassingen",
  materials: "resin-materialen",
  price: "resin-prijs",
  colors: "resin-kleuren",
  process: "resin-werkwijze",
  compare: "resin-vs-fdm",
  file: "resin-bestand",
  faq: "resin-faq",
  sources: "resin-bronnen",
} as const

export function getResinLandingMetadata(locale: Locale): Metadata {
  const t = COPY[locale]
  const url = resinPageUrl(locale)
  const og = "/images/resin/og-resin-3d-printen.jpg"
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: url,
      languages: { "nl-BE": resinPageUrl("nl"), "en-BE": resinPageUrl("en"), "x-default": resinPageUrl("nl") },
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url,
      images: [{ url: og, width: 1200, height: 630, alt: t.ogAlt }],
      locale: locale === "en" ? "en_BE" : "nl_BE",
      siteName: "X3DPrints",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: t.metaTitle, description: t.metaDescription, images: [og] },
  }
}

function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

const H2 = "scroll-mt-28 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
const SECTION = "px-6 pb-16 sm:px-8 lg:px-12"
const SECONDARY_BTN =
  "inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"

export default function ResinLandingPage({ locale }: { locale: Locale }) {
  const t = COPY[locale]
  const copy = resinCopyByLocale(locale)
  const href = (path: string) => localizeHref(path, locale)
  const url = resinPageUrl(locale)
  const inLanguage = locale === "en" ? "en-BE" : "nl-BE"
  const contactHref = `${href("/contact")}?material=${encodeURIComponent(t.contactMaterial)}&source=resin_page`
  const nf = new Intl.NumberFormat(locale === "en" ? "en-BE" : "nl-BE")

  const tocItems = [
    ...(RESIN_PHOTOS.length ? [{ id: IDS.photos, label: t.sections.photos }] : []),
    { id: IDS.uses, label: t.sections.uses },
    { id: IDS.materials, label: t.sections.materials },
    { id: IDS.price, label: t.sections.price },
    { id: IDS.colors, label: t.sections.colors },
    { id: IDS.process, label: t.sections.process },
    { id: IDS.compare, label: t.sections.compare },
    { id: IDS.file, label: t.sections.file },
    { id: IDS.faq, label: t.sections.faq },
    { id: IDS.sources, label: t.sections.sources },
  ]

  const offers: SchemaOfferInput[] = RESIN_ORDER.flatMap((key) => {
    const rate = publicResinRate(key)
    if (rate === null) return []
    return [
      {
        serviceName: `${copy[key].name} (per cm³)`,
        price: String(rate),
        unitText: "cm3",
        unitCode: "CMQ",
        description: copy[key].tagline,
        url: `${url}#${IDS.materials}`,
      },
    ]
  })
  offers.push({
    serviceName: locale === "en" ? "Setup per resin order" : "Setup per resinopdracht",
    price: String(RESIN_SETUP_EUR),
    description: t.priceIncluded,
    url: `${url}#${IDS.price}`,
  })

  const schemas: unknown[] = [
    buildServiceSchema(t.serviceName, offers, url, {
      description: t.metaDescription,
      inLanguage,
      mainEntityOfPage: url,
      serviceType: t.serviceType,
      areaServed: ["Herzele", "Gent", "Aalst", "Oost-Vlaanderen", "België"],
      image: "/images/resin/og-resin-3d-printen.jpg",
    }),
    buildOfferCatalog(t.serviceName, offers),
    buildFaqPageSchema({ inLanguage, mainEntityOfPage: url, items: t.faq.map((f) => ({ q: f.q, a: f.a })) }),
    buildHowToSchema({
      inLanguage,
      mainEntityOfPage: url,
      name: t.howToName,
      description: t.howToDesc,
      steps: t.process.map((s) => ({ name: s.t, text: s.d })),
      toolNames: [RESIN_PRINTER_FACTS.printer, RESIN_PRINTER_FACTS.postProcessing],
      supplyNames: ["STL, OBJ of 3MF"],
    }),
    buildBreadcrumbSchema({
      id: `${url}#breadcrumb`,
      inLanguage,
      items: [
        { name: t.breadcrumbHome, url: locale === "en" ? `${BASE}/en/` : `${BASE}/` },
        { name: t.breadcrumbSelf, url },
      ],
    }),
  ]

  return (
    <main className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(110%_70%_at_70%_-10%,rgba(99,102,241,0.20),transparent_60%),radial-gradient(60%_40%_at_0%_10%,rgba(16,185,129,0.12),transparent_60%)]"
      />

      {/* HERO: belofte, voordelen, prijsanker, twee acties */}
      <section className="px-6 pb-10 pt-14 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal className="stacked-content">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
              <Link href={href("/")} className="hover:text-slate-800">
                {t.breadcrumbHome}
              </Link>
              <span aria-hidden className="mx-2">
                /
              </span>
              <span aria-current="page">{t.breadcrumbSelf}</span>
            </nav>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" aria-hidden />
              {t.eyebrow}
            </p>
            <h1 className="mt-4 text-balance text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">{t.h1}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">{t.lead}</p>
            <ul className="mx-auto mt-5 grid max-w-xl gap-2.5 text-left text-sm text-slate-700 sm:text-base lg:mx-0">
              {t.benefits.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-emerald-500 text-white">
                    <Check aria-hidden className="h-3.5 w-3.5" />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              {/* Aanvragen loopt via de prijsberekening: daar kies je resin, kleur, grootte en aantal. */}
              <ShimmerButton href={`#${IDS.price}`} event={{ action: "cta_click", category: "resin_hero", label: "quote" }}>
                {t.ctaQuote}
              </ShimmerButton>
              <Link href={`#${IDS.materials}`} className={SECONDARY_BTN}>
                {t.ctaPrice}
              </Link>
            </div>
            <p className="mt-5 text-xs font-medium uppercase tracking-[0.15em] text-slate-500">
              {t.updated}: <time dateTime={RESIN_LAST_UPDATED}>{longDate(RESIN_LAST_UPDATED, locale)}</time>
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ResinPrintAnimation locale={locale} />
          </Reveal>
        </div>

        <div className="mx-auto mt-10 max-w-6xl">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-200/80 shadow-sm lg:grid-cols-4">
            {t.facts.map((fact) => (
              <div key={fact.v} className="bg-white/90 px-5 py-5">
                <dt className="text-xs font-medium uppercase tracking-[0.15em] text-slate-500">{fact.v}</dt>
                <dd className="mt-1 text-2xl font-bold tracking-tight text-slate-900 tabular-nums">{fact.k}</dd>
              </div>
            ))}
          </dl>
          <ContentTableOfContents title={t.toc} items={tocItems} className="mt-6 max-w-2xl" />
        </div>
      </section>

      {/* BEWIJS: VOORBEELDPRINTS */}
      {RESIN_PHOTOS.length ? (
        <section className={SECTION}>
          <div className="mx-auto max-w-6xl">
            <ResinGallery locale={locale} id={IDS.photos} pageUrl={url} title={t.sections.photos} />
          </div>
        </section>
      ) : null}

      {/* TOEPASSINGEN */}
      <section className={SECTION}>
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <h2 id={IDS.uses} className={H2}>
              {t.sections.uses}
            </h2>
            <p className="mt-3 text-slate-600">{t.usesIntro}</p>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.uses.map((use, i) => (
              <Reveal key={use.t} delay={0.05 * (i % 3)}>
                <GlassCard className="h-full p-6">
                  <span className="text-xs font-semibold tabular-nums text-indigo-500">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900">{use.t}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{use.d}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
          <div className="mt-6">
            <ShimmerButton href={contactHref} event={{ action: "cta_click", category: "resin_uses", label: "quote" }}>
              {t.usesCta}
            </ShimmerButton>
          </div>
        </div>
      </section>

      {/* RESINS: gelijkwaardig, allemaal beschikbaar */}
      <section className={SECTION}>
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <h2 id={IDS.materials} className={H2}>
              {t.sections.materials}
            </h2>
            <p className="mt-3 text-slate-600">{t.materialsIntro}</p>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {RESIN_ORDER.map((key, i) => {
              const info = RESINS[key]
              const c = copy[key]
              const rate = publicResinRate(key)
              const available = info.availability === "available"
              return (
                <Reveal key={key} delay={0.05 * (i % 3)}>
                  <GlassCard className="flex h-full flex-col p-6">
                    <div className="flex items-center gap-4">
                      <span aria-hidden className="h-12 w-12 flex-none rounded-2xl shadow-inner ring-1 ring-black/5" style={{ background: info.swatch }} />
                      <div className="min-w-0">
                        <h3 className="text-lg font-semibold leading-tight text-slate-900">{c.name}</h3>
                        <p className="mt-0.5 text-sm font-semibold tabular-nums text-slate-700">
                          {rate === null ? t.onRequest : `${RESIN_RATE_IS_FROM[key] ? `${t.from} ` : ""}${eur(rate, locale)} / cm³`}
                        </p>
                      </div>
                      <span
                        className={`ml-auto flex-none rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                          available ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {available ? t.available : t.onRequest}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-slate-700">{c.tagline}</p>
                    <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                      {c.bestFor.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-indigo-400" aria-hidden />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-xs text-slate-500">{c.notFor}</p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5">
                      {rate !== null ? (
                        // Kiest deze resin in de prijsberekening hieronder (zonder herladen, zie ResinPriceCalculator).
                        <a
                          href={`?resin=${key}#${IDS.price}`}
                          data-resin-pick=""
                          data-resin={key}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                        >
                          {t.pickResin}
                        </a>
                      ) : null}
                      {info.detailSlug ? (
                        <Link href={href(`/materials/${info.detailSlug}`)} className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700">
                          {t.readMore} {c.name} <span aria-hidden>-&gt;</span>
                        </Link>
                      ) : null}
                    </div>
                  </GlassCard>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* PRIJS: berekening + voorbeeldtabel (tabel in server-HTML voor zoekmachines) */}
      <section className={SECTION}>
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <h2 id={IDS.price} className={H2}>
              {t.sections.price}
            </h2>
            <p className="mt-3 text-slate-600">{t.priceIntro}</p>
          </Reveal>
          <div className="mt-6">
            <ResinPriceCalculator locale={locale} options={resinCalcOptions(locale)} setupEur={RESIN_SETUP_EUR} source="resin_calculator_resin_page" />
          </div>
          <h3 className="mt-10 text-lg font-semibold text-slate-900">{t.examplesTitle}</h3>
          <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm">
            <table className="w-full min-w-[600px] text-left text-sm text-slate-700">
              <caption className="sr-only">{t.priceCaption}</caption>
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.12em] text-slate-500">
                <tr>
                  {t.priceHead.map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RESIN_EXAMPLES.map((ex) => (
                  <tr key={ex.id} className="border-t border-slate-200/70">
                    <th scope="row" className="px-4 py-3 font-semibold text-slate-900">
                      {locale === "en" ? ex.en : ex.nl}
                    </th>
                    <td className="px-4 py-3 tabular-nums">{nf.format(ex.volumeCm3)} cm³</td>
                    {TABLE_KEYS.map((key) => (
                      <td key={key} className="px-4 py-3 font-semibold tabular-nums text-slate-900">
                        {eur(resinJobEstimate(key, ex.volumeCm3) ?? 0, locale, 0)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-500">
            {t.priceIncluded} {t.priceNote}
          </p>
        </div>
      </section>

      {/* KLEUREN */}
      <section className={SECTION}>
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <ResinColors locale={locale} id={IDS.colors} pickTarget={IDS.price} />
          </Reveal>
        </div>
      </section>

      {/* WERKWIJZE + WAAROM */}
      <section className={SECTION}>
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <h2 id={IDS.process} className={H2}>
              {t.sections.process}
            </h2>
          </Reveal>
          <ol className="mt-8 grid gap-4 md:grid-cols-5">
            {t.process.map((step, i) => (
              <li key={step.t}>
                <Reveal delay={0.05 * i} className="h-full">
                  <div className="relative h-full rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-sm">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white tabular-nums shadow-sm shadow-indigo-600/30">
                      {i + 1}
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-slate-900">{step.t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{step.d}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <h3 className="mt-12 text-2xl font-bold tracking-tight text-slate-900">{t.whyTitle}</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.why.map((w) => (
              <GlassCard key={w.t} className="h-full p-5">
                <p className="font-semibold text-slate-900">{w.t}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{w.d}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* RESIN OF FDM: uitleg voor wie wil vergelijken */}
      <section className={SECTION}>
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <h2 id={IDS.compare} className={H2}>
              {t.sections.compare}
            </h2>
            <p className="mt-3 text-slate-600">{t.compareIntro}</p>
          </Reveal>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">{t.whatTitle}</h3>
              <div className="mt-3 space-y-3 text-sm leading-6 text-slate-700">
                {t.whatBody.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </div>
            <Reveal>
              <ResinLayerVisual locale={locale} />
            </Reveal>
          </div>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm">
            <table className="w-full min-w-[640px] text-left text-sm text-slate-700">
              <caption className="sr-only">{t.compareCaption}</caption>
              <thead>
                <tr className="border-b border-slate-200/80">
                  {t.compareHead.map((h, i) => (
                    <th
                      key={`${h}-${i}`}
                      scope="col"
                      className={`px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] ${i === 1 ? "bg-indigo-50/80 text-indigo-700" : "text-slate-500"}`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.compareRows.map((row) => (
                  <tr key={row[0]} className="border-t border-slate-200/70">
                    <th scope="row" className="px-5 py-4 font-semibold text-slate-900">
                      {row[0]}
                    </th>
                    <td className="bg-indigo-50/40 px-5 py-4">{row[1]}</td>
                    <td className="px-5 py-4">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-slate-900">{t.notTitle}</p>
              <ul className="mt-2 grid gap-1.5 text-sm text-slate-600 sm:grid-cols-2">
                {t.notList.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-slate-400" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link href={href("/3d-printen")} className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700">
              {t.compareLink} <span aria-hidden>-&gt;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* BESTAND */}
      <section className={SECTION}>
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <GlassCard className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <h2 id={IDS.file} className="scroll-mt-28 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {t.sections.file}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{t.fileIntro}</p>
                <Link href={href("/3d-modelleren")} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700">
                  {locale === "en" ? "3D modelling" : "3D modelleren"} <span aria-hidden>-&gt;</span>
                </Link>
              </div>
              <ul className="grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
                {t.fileList.map((item) => (
                  <li key={item} className="flex gap-3 rounded-xl border border-slate-200/70 bg-white/80 p-3">
                    <Check aria-hidden className="mt-0.5 h-4 w-4 flex-none text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className={SECTION}>
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <h2 id={IDS.faq} className={H2}>
              {t.sections.faq}
            </h2>
          </Reveal>
          <div className="mt-6 divide-y divide-slate-200/80 rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm">
            {t.faq.map((item) => (
              <details key={item.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left font-semibold text-slate-900">
                  <h3 className="text-base">{item.q}</h3>
                  <span
                    aria-hidden
                    className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full border border-slate-300 text-slate-500 transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SLOT-CTA */}
      <section className={SECTION}>
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <GlassCard className="relative overflow-hidden rounded-3xl border border-white/30 bg-white/80 px-8 py-10 shadow-xl backdrop-blur sm:px-12">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/10 via-cyan-400/10 to-sky-400/10" aria-hidden />
              <div className="relative grid items-center gap-6 lg:grid-cols-[1.4fr_1fr]">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{t.ctaTitle}</h2>
                  <p className="mt-3 max-w-xl text-slate-600">{t.ctaBody}</p>
                </div>
                <div className="flex flex-wrap gap-3 lg:justify-end">
                  <ShimmerButton href={`#${IDS.price}`} event={{ action: "cta_click", category: "resin_footer", label: "quote" }}>
                    {t.ctaQuote}
                  </ShimmerButton>
                  <Link href={contactHref} className={SECONDARY_BTN}>
                    {t.ctaSecondary}
                  </Link>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </section>

      {/* VERDER LEZEN + BRONNEN */}
      <section className="px-6 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <nav aria-labelledby="resin-related">
            <h2 id="resin-related" className="text-xl font-semibold text-slate-900">
              {t.relatedTitle}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {t.related.map((r) => (
                <li key={r.href}>
                  <Link href={href(r.href)} className="block h-full rounded-2xl border border-slate-200/80 bg-white/85 p-4 transition hover:-translate-y-0.5 hover:border-indigo-200">
                    <span className="font-semibold text-slate-900">{r.t}</span>
                    <span className="mt-1 block text-sm text-slate-600">{r.d}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 id={IDS.sources} className="scroll-mt-28 text-xl font-semibold text-slate-900">
              {t.sections.sources}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {RESIN_SOURCES.map((s) => (
                <li key={s.url}>
                  <cite className="not-italic">
                    <a href={s.url} rel="noopener" target="_blank" className="text-indigo-600 underline underline-offset-4">
                      {s.label}
                    </a>
                  </cite>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-slate-500">{t.author}</p>
          </div>
        </div>
      </section>

      {schemas.map((schema, i) => (
        <JsonLd key={i} data={schema} />
      ))}
    </main>
  )
}
