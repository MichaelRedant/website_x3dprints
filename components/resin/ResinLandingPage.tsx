// Hoofdpagina resin 3D printen (NL en EN). Server component.
// Alle bedragen komen uit lib/resin-pricing.ts (zelfde bron als /pricing#resin en /materials).
import Link from "next/link"
import type { Metadata } from "next"
import ContentTableOfContents from "@/components/ContentTableOfContents"
import GlassCard from "@/components/GlassCard"
import Reveal from "@/components/Reveal"
import ShimmerButton from "@/components/ShimmerButton"
import ResinColors from "@/components/resin/ResinColors"
import ResinGallery from "@/components/resin/ResinGallery"
import ResinLayerVisual from "@/components/resin/ResinLayerVisual"
import ResinPrintAnimation from "@/components/resin/ResinPrintAnimation"
import { localizeHref } from "@/lib/i18n/paths"
import {
  RESINS,
  RESIN_LAST_UPDATED,
  RESIN_COLOR_COUNT,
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
const { x: BX, y: BY, z: BZ } = RESIN_PRINTER_FACTS.buildVolumeMm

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
    metaDescription: `Resin 3D printen vanuit Herzele: miniaturen, figuren en prototypes met haarscherp detail. Ik kijk je bestand eerst na. Richtprijs vanaf ${eur(FROM_PRICE, "nl", 0)}.`,
    ogAlt: "Resin 3D printen bij X3DPrints",
    eyebrow: "Resin 3D printen",
    h1: "Resin 3D printen: haarscherp detail, en een mens die je bestand eerst nakijkt.",
    lead: `Resin 3D printen (MSLA) bouwt je model op uit lagen van 0,05 mm vloeibare hars die met UV-licht uitharden. Ideaal voor miniaturen, figuren en kleine prototypes. Bij X3DPrints in Herzele betaal je per cm³ plus een vaste setup, richtprijs vanaf ${eur(FROM_PRICE, "nl", 0)}.`,
    sub: "Ik print op een Anycubic Photon Mono M7 Pro en werk elke print zelf af: wassen, uitharden, supports weg en een controle voor ik hem meegeef. Voor de regio Gent, Aalst en Herzele, en verzending in heel België.",
    ctaQuote: "Resinprint aanvragen",
    ctaPrice: "Prijzen voor resin",
    ctaMaterials: "Welke resin kies je?",
    facts: [
      { k: `${BX} × ${BY} × ${BZ} mm`, v: "maximale printgrootte" },
      { k: "0,05 mm", v: "laagdikte" },
      { k: `${eur(ABS_RATE, "nl")}`, v: "per cm³ in ABS-like" },
      { k: eur(RESIN_SETUP_EUR, "nl"), v: "setup per opdracht" },
    ],
    toc: "Inhoud",
    updated: "Laatst bijgewerkt",
    author: "Geschreven door Michaël, X3DPrints in Herzele",
    sections: {
      what: "Wat is resin 3D printen?",
      compare: "Resin of FDM: wat kies je?",
      uses: "Wat ik in resin print",
      materials: "Welke resin past bij jouw project?",
      colors: "Welke kleuren zijn mogelijk?",
      price: "Wat kost resin 3D printen?",
      process: "Zo werkt het, van bestand tot print",
      file: "Je bestand aanleveren",
      photos: "Voorbeeldprints per resintype",
      faq: "Veelgestelde vragen over resin 3D printen",
      sources: "Bronnen",
    },
    whatBody: [
      "Bij resin 3D printen ligt het model ondersteboven in een bak met vloeibare hars. Een lcd-scherm onder de bak belicht per laag precies de vorm van die doorsnede met UV-licht, waardoor de hars op die plekken uithardt. Laag na laag trekt het platform het model omhoog uit de bak.",
      "De techniek heet MSLA (masked stereolithography): een variant van SLA waarbij een scherm de hele laag in één keer belicht in plaats van een laser die lijnen tekent. Het resultaat is een glad oppervlak met details die je met een filamentprinter niet haalt.",
      "Na het printen volgt het werk dat het verschil maakt: wassen in isopropylalcohol, naharden onder UV-licht, en de supports netjes verwijderen. Dat doe ik voor elke print zelf.",
    ],
    compareIntro: "Allebei 3D printen, maar voor een ander soort stuk. Twijfel je, stuur je bestand: ik zeg je eerlijk welke techniek beter past.",
    compareHead: ["", "Resin (MSLA)", "FDM (filament)"],
    compareRows: [
      ["Detail", "Zeer fijn, laaglijnen nauwelijks zichtbaar (0,05 mm)", "Zichtbare laaglijnen (0,12 tot 0,2 mm)"],
      ["Sterkte", "Hard, eerder bros; ABS-like is taaier", "Taai; PETG en PC voor belaste stukken"],
      ["Buiten en zon", "Niet geschikt voor langdurig buitengebruik", "Goed met PETG of ASA"],
      ["Warmte", "Beperkt: volgens de Anycubic-tabel rond 50 tot 70 °C", "Hoger met PETG, ASA of PC"],
      ["Maximale grootte", `${BX} × ${BY} × ${BZ} mm in één stuk`, "Tot ongeveer 35 × 32 × 35 cm in één stuk"],
      ["Prijsbasis", "Per cm³ modelvolume plus vaste setup", "Gewicht en printtijd"],
      ["Ideaal voor", "Miniaturen, figuren, coins, fijne prototypes", "Onderdelen, behuizingen, grote stukken"],
    ],
    compareCaption: "Vergelijking tussen resin en FDM 3D printen bij X3DPrints",
    compareLink: "Meer over 3D printen met filament",
    usesIntro: "Resin haalt het meest uit kleine stukken waar je het detail van dichtbij bekijkt.",
    uses: [
      { t: "Tabletopminiaturen", d: "Gezichten, wapens en uitrusting op 28 tot 32 mm, scherp genoeg om te schilderen. Ook voorgesupporte bestanden zijn welkom." },
      { t: "Figuren en bustes", d: "Verzamelstukken, personages en portretten tot 23 cm hoog, hol geprint waar het kan om resin en kosten te sparen." },
      { t: "Challenge coins en reliëf", d: "Fijne gravures, tekst en reliëf die bij FDM in de laaglijnen verdwijnen." },
      { t: "Schaalmodellen", d: "Auto's, treinen en maquettes in schaal 1/43, 1/87 of kleiner, met details die kloppen." },
      { t: "Prototypes met fijn detail", d: "Kleine behuizingen, knoppen en vormstudies waar het uitzicht telt." },
      { t: "Mastermodellen", d: "Een glad model als basis voor een siliconen mal of een afgietsel." },
    ],
    notTitle: "Waar ik geen resin voor gebruik",
    notList: [
      "Stukken voor buiten of in de zon, of dicht bij warmte",
      "Contact met voedsel of drank",
      "Speelgoed voor jonge kinderen",
      "Medische of tandheelkundige toepassingen",
    ],
    notNote: "Daarvoor bestaan betere materialen. Vaak is FDM in PETG, ASA of PC dan de juiste keuze.",
    materialsIntro: "Ik werk met resincategorieën, niet met merknamen: zo krijg je de juiste eigenschappen, en weet je vooraf wat het kost.",
    materialsHead: ["Resin", "Prijs per cm³", "Beschikbaar"],
    materialsCaption: "Resincategorieën bij X3DPrints met prijs per cm³",
    inHouse: "In huis",
    onRequest: "Op aanvraag",
    priceOnRequest: "Op aanvraag",
    from: "vanaf",
    readMore: "Alles over",
    priceIntro: `Je betaalt per cm³ netto modelvolume (zonder supports), plus ${eur(RESIN_SETUP_EUR, "nl")} setup per opdracht. Meerdere stukken in één opdracht delen die setup. Er is geen minimumprijs.`,
    priceHead: ["Voorbeeld", "Volume", "ABS-like", "Standard"],
    priceCaption: "Richtprijzen voor resin 3D printen per opdracht",
    priceNote: "Richtprijzen, afgerond naar boven op de euro. Je offerte valt meestal iets lager uit. Btw niet toegepast (kleineondernemersregeling); zelfde prijs voor particulieren en bedrijven.",
    priceIncluded: "Inbegrepen: supports plaatsen, printen, wassen, uitharden, supports verwijderen en visuele controle. Niet inbegrepen: modelleren, schuren, primer, schilderen en verzending.",
    priceLink: "Volledige resinprijzen",
    process: [
      { t: "Stuur je bestand of link", d: "STL, OBJ of 3MF, of een link naar MakerWorld, Printables of een andere bron. Vermeld het aantal en waarvoor het dient." },
      { t: "Ik kijk je bestand na", d: "Schaal, dunne delen, hol of massief en de beste ligging. Je krijgt een duidelijke prijs voor er iets geprint wordt." },
      { t: "Printen op de M7 Pro", d: "Lagen van 0,05 mm, met supports zoveel mogelijk op plaatsen die je achteraf niet ziet." },
      { t: "Wassen en uitharden", d: "Spoelen in isopropylalcohol en naharden onder UV in de Anycubic Wash & Cure 3 Plus." },
      { t: "Afwerken en meegeven", d: "Supports weg, controle onder goed licht. Gratis afhalen in de afhaalbox in Herzele, 24 op 7, of verzending." },
    ],
    howToName: "Een resin 3D print laten maken bij X3DPrints",
    howToDesc: "Van bestand tot afgewerkte resinprint in vijf stappen: aanleveren, nakijken, printen, wassen en uitharden, afwerken.",
    fileIntro: "Hoe beter je bestand, hoe sneller je prijs. Geen bestand? Ik kan het ook tekenen (ontwerp aan € 45 per uur).",
    fileList: [
      "STL, OBJ of 3MF, op de juiste schaal in millimeter",
      `Past het niet in ${BX} × ${BY} × ${BZ} mm, dan bekijk ik of het in delen kan, of beter in FDM`,
      "Heel dunne delen, zoals speren of antennes, signaleer ik vooraf",
      "Grote massieve stukken print ik hol met afvoergaatjes: minder resin, lagere prijs",
      "Voorgesupporte bestanden van makers zijn welkom",
      "Gekocht of gedownload model? Zorg dat de licentie printen voor jou toelaat",
    ],
    photosIntro: "Eigen foto's van eigen prints, geen beelden van de fabrikant.",
    faq: [
      { q: "Wat is het verschil tussen resin en FDM 3D printen?", a: "Resin hardt vloeibare hars laag per laag uit met UV-licht en geeft heel fijn detail met lagen van 0,05 mm. FDM smelt filament en legt het in sporen neer: sterker en groter, maar met zichtbare laaglijnen. Resin kies je voor miniaturen en figuren, FDM voor onderdelen en grote stukken." },
      { q: "Wat kost resin 3D printen?", a: `Je betaalt per cm³ modelvolume plus ${eur(RESIN_SETUP_EUR, "nl")} setup per opdracht. In ABS-like resin is dat ${eur(ABS_RATE, "nl")} per cm³, in standard resin ${eur(STD_RATE, "nl")}. Een kleine miniatuur kost ongeveer ${eur(resinJobEstimate("ABS_LIKE", 3) ?? 0, "nl", 0)}, zeven miniaturen samen ongeveer ${eur(resinJobEstimate("ABS_LIKE", 37) ?? 0, "nl", 0)}. Er is geen minimumprijs.` },
      { q: "Is een resinprint breekbaar?", a: "Resin is hard maar brosser dan filament. Dunne delen kunnen breken als ze vallen. Daarom print ik miniaturen standaard in ABS-like resin, die taaier is bij fijne details. Voor stukken die belast worden, raad ik FDM aan." },
      { q: "Kan een resinprint buiten of in de zon?", a: "Liever niet. UV-licht blijft resin uitharden, waardoor die op termijn verkleurt en brosser wordt. Ook warmte is een grens: volgens de Anycubic-tabel ligt de vervormingstemperatuur van de meeste resins rond 50 tot 70 °C. Voor buiten kies je beter FDM in ASA of PETG." },
      { q: "Hoe groot kan een resinprint zijn?", a: `Tot ${BX} × ${BY} × ${BZ} mm in één stuk. Grotere modellen kan ik soms in delen printen die je verlijmt. Voor echt grote stukken is FDM goedkoper en sterker.` },
      { q: "Welke bestanden kan ik aanleveren?", a: "STL, OBJ of 3MF, of een link naar het model. Ik controleer schaal, dunne delen en of het hol kan, en je krijgt een prijs voor er iets geprint wordt." },
      { q: "Is resin veilig om vast te nemen?", a: "Een gewassen en volledig uitgeharde print is vaste kunststof. Ik was en hard elke print na volgens de richtlijnen van Anycubic. Resinprints zijn niet bedoeld voor contact met voedsel, voor speelgoed van jonge kinderen of voor medisch gebruik." },
      { q: "Kan het in kleur, of in meerdere kleuren?", a: `Elke resinprint is uit één kleur: een resinprinter print uit één bak hars, dus meerdere kleuren in één print kan niet. Grijs ABS-like heb ik in huis; daarnaast zijn ${RESIN_COLOR_COUNT} kleuren uit het gamma van Anycubic mogelijk op bestelling, van zwart en wit tot transparant en doorschijnend rood, blauw of groen. Meer kleuren kan door delen apart te printen en te verlijmen, door te schilderen (primer vanaf € 10), of met een meerkleurige filamentprint.` },
      { q: "Hoe snel heb ik mijn resinprint?", a: "Meestal enkele werkdagen na je akkoord, afhankelijk van de planning en de nabewerking. Heb je een deadline, vermeld die dan in je aanvraag." },
    ],
    breadcrumbHome: "Home",
    breadcrumbSelf: "Resin 3D printen",
    ctaTitle: "Heb je een model dat je in resin wil?",
    ctaBody: "Stuur je bestand of link. Ik kijk het zelf na en je krijgt een duidelijke prijs, zonder verplichtingen.",
    ctaSecondary: "Eerst de prijzen bekijken",
    contactMaterial: "ABS-like resin",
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
    metaDescription: `Resin 3D printing from Herzele, Belgium: miniatures, figures and prototypes in razor-sharp detail. I check your file first. Estimates from ${eur(FROM_PRICE, "en", 0)}.`,
    ogAlt: "Resin 3D printing at X3DPrints",
    eyebrow: "Resin 3D printing",
    h1: "Resin 3D printing: razor-sharp detail, and a person who checks your file first.",
    lead: `Resin 3D printing (MSLA) builds your model from 0.05 mm layers of liquid resin cured by UV light. Ideal for miniatures, figures and small prototypes. At X3DPrints in Herzele you pay per cm³ plus a fixed setup, estimates from ${eur(FROM_PRICE, "en", 0)}.`,
    sub: "I print on an Anycubic Photon Mono M7 Pro and finish every print myself: washing, curing, support removal and a check before it leaves. For the Ghent, Aalst and Herzele region, with shipping across Belgium.",
    ctaQuote: "Request a resin print",
    ctaPrice: "Resin pricing",
    ctaMaterials: "Which resin to choose?",
    facts: [
      { k: `${BX} × ${BY} × ${BZ} mm`, v: "maximum print size" },
      { k: "0.05 mm", v: "layer height" },
      { k: `${eur(ABS_RATE, "en")}`, v: "per cm³ in ABS-like" },
      { k: eur(RESIN_SETUP_EUR, "en"), v: "setup per order" },
    ],
    toc: "Contents",
    updated: "Last updated",
    author: "Written by Michaël, X3DPrints in Herzele",
    sections: {
      what: "What is resin 3D printing?",
      compare: "Resin or FDM: which one?",
      uses: "What I print in resin",
      materials: "Which resin fits your project?",
      colors: "Which colours are possible?",
      price: "How much does resin 3D printing cost?",
      process: "How it works, from file to print",
      file: "Supplying your file",
      photos: "Example prints per resin type",
      faq: "Frequently asked questions about resin 3D printing",
      sources: "Sources",
    },
    whatBody: [
      "In resin 3D printing the model hangs upside down in a vat of liquid resin. An LCD screen under the vat exposes the exact shape of each layer with UV light, curing the resin in those spots. Layer by layer, the build plate lifts the model out of the vat.",
      "The technique is called MSLA (masked stereolithography): a variant of SLA where a screen exposes the whole layer at once instead of a laser drawing lines. The result is a smooth surface with detail a filament printer cannot reach.",
      "After printing comes the work that makes the difference: washing in isopropyl alcohol, post-curing under UV light and removing the supports cleanly. I do that for every print myself.",
    ],
    compareIntro: "Both are 3D printing, but for a different kind of part. Not sure? Send your file and I will tell you honestly which technique fits better.",
    compareHead: ["", "Resin (MSLA)", "FDM (filament)"],
    compareRows: [
      ["Detail", "Very fine, layer lines barely visible (0.05 mm)", "Visible layer lines (0.12 to 0.2 mm)"],
      ["Strength", "Hard, rather brittle; ABS-like is tougher", "Tough; PETG and PC for loaded parts"],
      ["Outdoors and sun", "Not suited for long-term outdoor use", "Good with PETG or ASA"],
      ["Heat", "Limited: about 50 to 70 °C according to the Anycubic table", "Higher with PETG, ASA or PC"],
      ["Maximum size", `${BX} × ${BY} × ${BZ} mm in one piece`, "Up to about 35 × 32 × 35 cm in one piece"],
      ["Price basis", "Per cm³ of model volume plus fixed setup", "Weight and print time"],
      ["Ideal for", "Miniatures, figures, coins, fine prototypes", "Parts, housings, large pieces"],
    ],
    compareCaption: "Comparison of resin and FDM 3D printing at X3DPrints",
    compareLink: "More about filament 3D printing",
    usesIntro: "Resin gets the most out of small pieces whose detail you look at up close.",
    uses: [
      { t: "Tabletop miniatures", d: "Faces, weapons and gear at 28 to 32 mm, sharp enough to paint. Pre-supported files are welcome." },
      { t: "Figures and busts", d: "Collectibles, characters and portraits up to 23 cm tall, hollowed where possible to save resin and cost." },
      { t: "Challenge coins and relief", d: "Fine engravings, text and relief that disappear in the layer lines of FDM." },
      { t: "Scale models", d: "Cars, trains and dioramas at 1/43, 1/87 or smaller, with details that are right." },
      { t: "Prototypes with fine detail", d: "Small housings, buttons and form studies where looks matter." },
      { t: "Master models", d: "A smooth model as the basis for a silicone mould or a cast." },
    ],
    notTitle: "What I do not use resin for",
    notList: [
      "Parts for outdoors or in the sun, or near heat",
      "Contact with food or drink",
      "Toys for young children",
      "Medical or dental applications",
    ],
    notNote: "Better materials exist for that. FDM in PETG, ASA or PC is often the right choice.",
    materialsIntro: "I work with resin categories, not brand names: you get the right properties and know the cost upfront.",
    materialsHead: ["Resin", "Price per cm³", "Availability"],
    materialsCaption: "Resin categories at X3DPrints with price per cm³",
    inHouse: "In stock",
    onRequest: "On request",
    priceOnRequest: "On request",
    from: "from",
    readMore: "All about",
    priceIntro: `You pay per cm³ of net model volume (without supports), plus ${eur(RESIN_SETUP_EUR, "en")} setup per order. Several pieces in one order share that setup. There is no minimum price.`,
    priceHead: ["Example", "Volume", "ABS-like", "Standard"],
    priceCaption: "Estimated prices for resin 3D printing per order",
    priceNote: "Estimates, rounded up to the euro. Your quote is usually a little lower. VAT not applied (Belgian small business scheme); same price for consumers and businesses.",
    priceIncluded: "Included: placing supports, printing, washing, curing, removing supports and a visual check. Not included: modelling, sanding, primer, painting and shipping.",
    priceLink: "Full resin pricing",
    process: [
      { t: "Send your file or link", d: "STL, OBJ or 3MF, or a link to MakerWorld, Printables or another source. Mention the quantity and what it is for." },
      { t: "I check your file", d: "Scale, thin parts, hollow or solid and the best orientation. You get a clear price before anything is printed." },
      { t: "Printing on the M7 Pro", d: "0.05 mm layers, with supports placed where you will not see them afterwards whenever possible." },
      { t: "Washing and curing", d: "Rinsing in isopropyl alcohol and post-curing under UV in the Anycubic Wash & Cure 3 Plus." },
      { t: "Finishing and hand-over", d: "Supports removed, checked under good light. Free pickup from the pickup box in Herzele, 24/7, or shipping." },
    ],
    howToName: "Getting a resin 3D print made at X3DPrints",
    howToDesc: "From file to finished resin print in five steps: supply, check, print, wash and cure, finish.",
    fileIntro: "The better your file, the faster your price. No file? I can model it too (design at € 45 per hour).",
    fileList: [
      "STL, OBJ or 3MF, at the right scale in millimetres",
      `If it does not fit in ${BX} × ${BY} × ${BZ} mm, I check whether it can be split, or is better in FDM`,
      "I flag very thin parts, like spears or antennas, upfront",
      "Large solid pieces are printed hollow with drain holes: less resin, lower price",
      "Pre-supported files from creators are welcome",
      "Bought or downloaded model? Make sure the licence allows printing for you",
    ],
    photosIntro: "My own photos of my own prints, no manufacturer images.",
    faq: [
      { q: "What is the difference between resin and FDM 3D printing?", a: "Resin cures liquid resin layer by layer with UV light and gives very fine detail with 0.05 mm layers. FDM melts filament and lays it down in tracks: stronger and larger, but with visible layer lines. Choose resin for miniatures and figures, FDM for parts and large pieces." },
      { q: "How much does resin 3D printing cost?", a: `You pay per cm³ of model volume plus ${eur(RESIN_SETUP_EUR, "en")} setup per order. In ABS-like resin that is ${eur(ABS_RATE, "en")} per cm³, in standard resin ${eur(STD_RATE, "en")}. A small miniature costs about ${eur(resinJobEstimate("ABS_LIKE", 3) ?? 0, "en", 0)}, seven miniatures together about ${eur(resinJobEstimate("ABS_LIKE", 37) ?? 0, "en", 0)}. There is no minimum price.` },
      { q: "Is a resin print fragile?", a: "Resin is hard but more brittle than filament. Thin parts can break when dropped. That is why I print miniatures in ABS-like resin by default, which is tougher on fine details. For parts under load, I recommend FDM." },
      { q: "Can a resin print go outdoors or in the sun?", a: "Better not. UV light keeps curing resin, so it discolours and becomes more brittle over time. Heat is a limit too: according to the Anycubic table most resins deform at about 50 to 70 °C. For outdoor use, FDM in ASA or PETG is a better choice." },
      { q: "How large can a resin print be?", a: `Up to ${BX} × ${BY} × ${BZ} mm in one piece. Larger models can sometimes be printed in parts that you glue together. For really large pieces FDM is cheaper and stronger.` },
      { q: "Which files can I supply?", a: "STL, OBJ or 3MF, or a link to the model. I check scale, thin parts and whether it can be hollowed, and you get a price before anything is printed." },
      { q: "Is resin safe to handle?", a: "A washed and fully cured print is solid plastic. I wash and post-cure every print following Anycubic's guidelines. Resin prints are not meant for contact with food, for toys for young children or for medical use." },
      { q: "Can it be printed in colour, or in several colours?", a: `Every resin print is a single colour: a resin printer prints from one vat of resin, so several colours in one print is not possible. Grey ABS-like is in stock; ${RESIN_COLOR_COUNT} colours from the Anycubic range can be ordered, from black and white to clear and translucent red, blue or green. For more colours, print parts separately and glue them, paint the print (primer from € 10), or choose a multicolour filament print.` },
      { q: "How fast will I have my resin print?", a: "Usually a few working days after your approval, depending on the schedule and post-processing. Have a deadline? Mention it in your request." },
    ],
    breadcrumbHome: "Home",
    breadcrumbSelf: "Resin 3D printing",
    ctaTitle: "Got a model you want in resin?",
    ctaBody: "Send your file or link. I check it myself and you get a clear price, no strings attached.",
    ctaSecondary: "See the prices first",
    contactMaterial: "ABS-like resin",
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
  what: "resin-wat",
  compare: "resin-vs-fdm",
  uses: "resin-toepassingen",
  materials: "resin-materialen",
  colors: "resin-kleuren",
  price: "resin-prijs",
  process: "resin-werkwijze",
  file: "resin-bestand",
  photos: "resin-fotos",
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

export default function ResinLandingPage({ locale }: { locale: Locale }) {
  const t = COPY[locale]
  const copy = resinCopyByLocale(locale)
  const href = (path: string) => localizeHref(path, locale)
  const url = resinPageUrl(locale)
  const inLanguage = locale === "en" ? "en-BE" : "nl-BE"
  const contactHref = `${href("/contact")}?material=${encodeURIComponent(t.contactMaterial)}`

  const tocItems = [
    { id: IDS.what, label: t.sections.what },
    { id: IDS.compare, label: t.sections.compare },
    { id: IDS.uses, label: t.sections.uses },
    { id: IDS.materials, label: t.sections.materials },
    ...(RESIN_PHOTOS.length ? [{ id: IDS.photos, label: t.sections.photos }] : []),
    { id: IDS.colors, label: t.sections.colors },
    { id: IDS.price, label: t.sections.price },
    { id: IDS.process, label: t.sections.process },
    { id: IDS.file, label: t.sections.file },
    { id: IDS.faq, label: t.sections.faq },
    { id: IDS.sources, label: t.sections.sources },
  ]

  const offers: SchemaOfferInput[] = RESIN_ORDER.flatMap((key) => {
    const rate = publicResinRate(key)
    if (rate === null) return []
    return [
      {
        serviceName: `${copy[key].name} (${locale === "en" ? "per cm³" : "per cm³"})`,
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

      {/* HERO */}
      <section className="px-6 pb-12 pt-14 sm:px-8 lg:px-12">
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
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-indigo-700">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" aria-hidden />
              {t.eyebrow}
            </p>
            <h1 className="mt-4 text-balance text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">{t.h1}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">{t.lead}</p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">{t.sub}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ShimmerButton href={contactHref} event={{ action: "cta_click", category: "resin_hero", label: "quote" }}>
                {t.ctaQuote}
              </ShimmerButton>
              <Link
                href={`#${IDS.price}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
              >
                {t.ctaPrice}
              </Link>
              <Link
                href={`#${IDS.materials}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
              >
                {t.ctaMaterials}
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

        {/* FACT STRIP */}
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

      {/* WAT IS RESIN */}
      <section className="px-6 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <h2 id={IDS.what} className="scroll-mt-28 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {t.sections.what}
            </h2>
            <div className="space-y-4 text-base leading-7 text-slate-700">
              {t.whatBody.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* RESIN VS FDM */}
      <section className="px-6 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <h2 id={IDS.compare} className="scroll-mt-28 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {t.sections.compare}
            </h2>
            <p className="mt-3 text-slate-600">{t.compareIntro}</p>
          </Reveal>
          <Reveal className="mt-6 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm">
            <table className="w-full min-w-[640px] text-left text-sm text-slate-700">
              <caption className="sr-only">{t.compareCaption}</caption>
              <thead>
                <tr className="border-b border-slate-200/80">
                  {t.compareHead.map((h, i) => (
                    <th
                      key={`${h}-${i}`}
                      scope="col"
                      className={`px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] ${
                        i === 1 ? "bg-indigo-50/80 text-indigo-700" : "text-slate-500"
                      }`}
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
          </Reveal>
          <Link
            href={href("/3d-printen")}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700"
          >
            {t.compareLink} <span aria-hidden>-&gt;</span>
          </Link>
          <Reveal className="mt-8 max-w-3xl">
            <ResinLayerVisual locale={locale} />
          </Reveal>
        </div>
      </section>

      {/* TOEPASSINGEN */}
      <section className="px-6 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <h2 id={IDS.uses} className="scroll-mt-28 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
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
          <Reveal className="mt-6">
            <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-6">
              <h3 className="text-base font-semibold text-amber-900">{t.notTitle}</h3>
              <ul className="mt-3 grid gap-2 text-sm text-amber-900/90 sm:grid-cols-2">
                {t.notList.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-amber-500" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-amber-900/80">{t.notNote}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MATERIALEN */}
      <section className="px-6 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <h2 id={IDS.materials} className="scroll-mt-28 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {t.sections.materials}
            </h2>
            <p className="mt-3 text-slate-600">{t.materialsIntro}</p>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {RESIN_ORDER.map((key, i) => {
              const info = RESINS[key]
              const c = copy[key]
              const rate = publicResinRate(key)
              const featured = info.availability === "in-house"
              return (
                <Reveal key={key} delay={0.05 * (i % 4)} className={featured ? "md:col-span-2 lg:col-span-4" : undefined}>
                  <GlassCard
                    className={`flex h-full flex-col p-6 ${featured ? "ring-2 ring-indigo-400/60 lg:grid lg:grid-cols-[1fr_1.2fr] lg:gap-8 lg:p-8" : ""}`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        aria-hidden
                        className={`flex-none rounded-2xl shadow-inner ring-1 ring-black/5 ${featured ? "h-16 w-16" : "h-11 w-11"}`}
                        style={{ background: info.swatch }}
                      />
                      <div className="min-w-0">
                        <h3 className="text-lg font-semibold leading-tight text-slate-900">{c.name}</h3>
                        <p className="mt-0.5 text-sm font-semibold tabular-nums text-slate-700">
                          {rate === null
                            ? t.priceOnRequest
                            : `${RESIN_RATE_IS_FROM[key] ? `${t.from} ` : ""}${eur(rate, locale)} / cm³`}
                        </p>
                        <span
                          className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                            featured ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {featured ? t.inHouse : t.onRequest}
                        </span>
                      </div>
                    </div>
                    <div className={featured ? "lg:col-start-2 lg:row-span-3 lg:row-start-1" : undefined}>
                    <p className={`text-sm leading-6 text-slate-700 ${featured ? "mt-4 lg:mt-0 lg:text-base" : "mt-4"}`}>{c.tagline}</p>
                    <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                      {c.bestFor.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-indigo-400" aria-hidden />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-xs text-slate-500">{c.notFor}</p>
                    </div>
                    {info.detailSlug ? (
                      <Link
                        href={href(`/materials/${info.detailSlug}`)}
                        className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 lg:col-start-1 lg:mt-0 lg:self-end"
                      >
                        {t.readMore} {c.name} <span aria-hidden>-&gt;</span>
                      </Link>
                    ) : null}
                  </GlassCard>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* VOORBEELDPRINTS PER RESINTYPE */}
      {RESIN_PHOTOS.length ? (
        <section className="px-6 pb-14 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-6xl">
            <ResinGallery locale={locale} id={IDS.photos} pageUrl={url} />
          </div>
        </section>
      ) : null}

      {/* KLEUREN */}
      <section className="px-6 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <ResinColors locale={locale} id={IDS.colors} />
          </Reveal>
        </div>
      </section>

      {/* PRIJS */}
      <section className="px-6 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <h2 id={IDS.price} className="scroll-mt-28 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {t.sections.price}
              </h2>
              <p className="mt-3 text-slate-600">{t.priceIntro}</p>
              <p className="mt-3 text-sm text-slate-600">{t.priceIncluded}</p>
              <Link
                href={`${href("/pricing")}#resin`}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
              >
                {t.priceLink}
              </Link>
            </div>
            <div>
              <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm">
                <table className="w-full min-w-[520px] text-left text-sm text-slate-700">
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
                        <td className="px-4 py-3 tabular-nums">
                          {new Intl.NumberFormat(locale === "en" ? "en-BE" : "nl-BE").format(ex.volumeCm3)} cm³
                        </td>
                        <td className="px-4 py-3 font-semibold tabular-nums text-slate-900">
                          {eur(resinJobEstimate("ABS_LIKE", ex.volumeCm3) ?? 0, locale, 0)}
                        </td>
                        <td className="px-4 py-3 tabular-nums">{eur(resinJobEstimate("STANDARD", ex.volumeCm3) ?? 0, locale, 0)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-500">{t.priceNote}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WERKWIJZE */}
      <section className="px-6 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <h2 id={IDS.process} className="scroll-mt-28 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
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
        </div>
      </section>

      {/* BESTAND */}
      <section className="px-6 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <GlassCard className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <h2 id={IDS.file} className="scroll-mt-28 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {t.sections.file}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{t.fileIntro}</p>
                <Link
                  href={href("/3d-modelleren")}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700"
                >
                  {locale === "en" ? "3D modelling" : "3D modelleren"} <span aria-hidden>-&gt;</span>
                </Link>
              </div>
              <ul className="grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
                {t.fileList.map((item) => (
                  <li key={item} className="flex gap-3 rounded-xl border border-slate-200/70 bg-white/80 p-3">
                    <svg viewBox="0 0 20 20" aria-hidden className="mt-0.5 h-4 w-4 flex-none text-emerald-500">
                      <path fill="currentColor" d="M8.2 13.6 4.6 10l-1.2 1.2 4.8 4.8 9-9-1.2-1.2z" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <h2 id={IDS.faq} className="scroll-mt-28 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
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

      {/* CTA */}
      <section className="px-6 pb-14 sm:px-8 lg:px-12">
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
                  <ShimmerButton href={contactHref} event={{ action: "cta_click", category: "resin_footer", label: "quote" }}>
                    {t.ctaQuote}
                  </ShimmerButton>
                  <Link
                    href={`${href("/pricing")}#resin`}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
                  >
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
                  <Link
                    href={href(r.href)}
                    className="block h-full rounded-2xl border border-slate-200/80 bg-white/85 p-4 transition hover:-translate-y-0.5 hover:border-indigo-200"
                  >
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
