// Detailpagina voor één resin (nu enkel ABS-like). Server component.
// Statische route /materials/abs-like-resin/ gaat voor op /materials/[slug] (FDM-materialen).
import Link from "next/link"
import type { Metadata } from "next"
import ContentTableOfContents from "@/components/ContentTableOfContents"
import GlassCard from "@/components/GlassCard"
import Reveal from "@/components/Reveal"
import ShimmerButton from "@/components/ShimmerButton"
import ResinColors from "@/components/resin/ResinColors"
import ResinGallery from "@/components/resin/ResinGallery"
import { localizeHref } from "@/lib/i18n/paths"
import { RESINS, RESIN_LAST_UPDATED, RESIN_PRINTER_FACTS, RESIN_SOURCES, resinCopyByLocale } from "@/lib/resin-catalog"
import { RESIN_EXAMPLES, RESIN_SETUP_EUR, formatEur, publicResinRate, resinJobEstimate } from "@/lib/resin-pricing"
import { buildBreadcrumbSchema, buildFaqPageSchema, buildServiceSchema, type SchemaOfferInput } from "@/lib/seo"

type Locale = "nl" | "en"

const BASE = "https://www.x3dprints.be"
const PATH = "/materials/abs-like-resin/"
const KEY = "ABS_LIKE" as const
const RATE = publicResinRate(KEY) ?? 0
const STD_RATE = publicResinRate("STANDARD") ?? 0
const { x: BX, y: BY, z: BZ } = RESIN_PRINTER_FACTS.buildVolumeMm

function pageUrl(locale: Locale) {
  return locale === "en" ? `${BASE}/en${PATH}` : `${BASE}${PATH}`
}

function eur(v: number, locale: Locale, d = 2) {
  return formatEur(v, locale, d)
}

function longDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "nl-BE", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${iso}T12:00:00Z`),
  )
}

const COPY = {
  nl: {
    metaTitle: "ABS-like resin 3D printen: taai en fijn detail | X3DPrints",
    metaDescription: `ABS-like resin 3D printen in Herzele: taaier bij dunne details, ideaal voor miniaturen en figuren. ${eur(RATE, "nl")} per cm³ plus setup. Grijs en zwart op voorraad.`,
    eyebrow: "Resin materiaal",
    h1: "ABS-like resin: fijn detail dat een stootje verdraagt.",
    lead: `ABS-like resin is een fotopolymeer dat na uitharden taaier is dan standard resin. Dunne zwaarden, randen en antennes breken minder snel. Bij X3DPrints is het de standaard voor miniaturen en figuren: ${eur(RATE, "nl")} per cm³ plus ${eur(RESIN_SETUP_EUR, "nl")} setup.`,
    facts: [
      { k: `${eur(RATE, "nl")}`, v: "per cm³" },
      { k: "Grijs + zwart", v: "op voorraad" },
      { k: "0,05 mm", v: "laagdikte" },
      { k: `${BX} × ${BY} × ${BZ}`, v: "max. mm" },
    ],
    crumbs: ["Home", "Materialen", "ABS-like resin"],
    toc: "Inhoud",
    updated: "Laatst bijgewerkt",
    s: {
      when: "Wanneer kies je ABS-like resin?",
      compare: "ABS-like, standard resin of filament?",
      finish: "Afwerking en kleur",
      price: "Wat kost een print in ABS-like resin?",
      faq: "Vragen over ABS-like resin",
      sources: "Bronnen",
    },
    yes: "Goed voor",
    no: "Kies iets anders voor",
    noList: [
      "Stukken voor buiten of in de zon",
      "Onderdelen bij warmte (volgens de Anycubic-tabel blijft de vervormingstemperatuur van de meeste resins rond 50 tot 70 °C)",
      "Contact met voedsel, speelgoed voor jonge kinderen of medisch gebruik",
      `Stukken groter dan ${BX} × ${BY} × ${BZ} mm`,
    ],
    compareHead: ["", "ABS-like resin", "Standard resin", "FDM (PLA, PETG)"],
    compareRows: [
      ["Detail", "Zeer fijn", "Zeer fijn", "Zichtbare laaglijnen"],
      ["Dunne delen", "Taaier, breekt minder snel", "Brosser", "Taai, maar minder fijn"],
      ["Prijs per cm³", eur(RATE, "nl"), eur(STD_RATE, "nl"), "Per gewicht en printtijd"],
      ["Typisch", "Miniaturen, figuren", "Decor, kijkmodellen", "Onderdelen, grote stukken"],
    ],
    compareCaption: "Vergelijking van ABS-like resin met standard resin en FDM",
    finishBody: [
      "ABS-like resin heb ik in grijs. Grijs toont details goed en is een ideale ondergrond om te schilderen: miniatuurschilders werken er graag mee.",
      "Elke print wordt gewassen, onder UV nagehard en ontdaan van supports. Waar een support stond, kan een klein puntje zichtbaar blijven; ik plaats ze zoveel mogelijk op plekken die je niet ziet.",
      "Primer aanbrengen kan als extra (vanaf € 10). Schuren tot een volledig glad oppervlak en schilderen zitten niet in de prijs.",
      "Elke resinprint is uit één kleur: meerdere kleuren in één print kan niet. Wel kan ik delen apart printen in verschillende kleuren, of kies je voor een meerkleurige filamentprint.",
    ],
    priceIntro: `Netto modelvolume × ${eur(RATE, "nl")} plus ${eur(RESIN_SETUP_EUR, "nl")} setup per opdracht. Meerdere stukken in één opdracht delen de setup:`,
    priceNote: "Zonder verzending, afhalen in Herzele is gratis. Btw niet toegepast (kleineondernemersregeling).",
    priceHead: ["Voorbeeld", "Volume", "Richtprijs"],
    priceCaption: "Richtprijzen voor ABS-like resin",
    faq: [
      { q: "Is ABS-like resin hetzelfde als ABS-filament?", a: "Nee. ABS-like resin is een fotopolymeer dat zich na uitharden taaier gedraagt dan standard resin, vandaar de naam. Het is geen thermoplast zoals ABS-filament en kan niet tegen dezelfde warmte of buitengebruik." },
      { q: "Waarom ABS-like voor miniaturen?", a: "Miniaturen hebben dunne delen zoals wapens, staven en vleugels. ABS-like resin breekt daar minder snel dan standard resin, terwijl het detail even scherp blijft. De meerprijs per miniatuur is klein." },
      { q: "Kan ik een print in ABS-like resin schilderen?", a: "Ja. Grijs is een goede basis. Ontvet de print en gebruik een primer voor acrylverf; primer aanbrengen kan ik ook voor je doen als extra." },
      { q: "Wat kost een miniatuur in ABS-like resin?", a: `Een kleine miniatuur van ongeveer 3 cm³ kost ongeveer ${eur(resinJobEstimate(KEY, 3) ?? 0, "nl", 0)}, zeven miniaturen in één opdracht ongeveer ${eur(resinJobEstimate(KEY, 37) ?? 0, "nl", 0)}. De setup van ${eur(RESIN_SETUP_EUR, "nl")} betaal je één keer per opdracht.` },
      { q: "Welke kleuren zijn mogelijk?", a: "Grijs en zwart liggen op voorraad. Ook HD-grijs, wit, beige, paars, transparant en doorschijnend blauw, groen of geel zijn leverbaar; die bestel ik voor jouw project. Eén kleur per print: meerdere kleuren in één print kan niet." },
    ],
    pillar: "Alles over resin 3D printen",
    materialsLink: "Alle materialen",
    cta: "Print aanvragen in ABS-like resin",
    service: "ABS-like resin 3D printen",
  },
  en: {
    metaTitle: "ABS-like resin 3D printing: tough fine detail | X3DPrints",
    metaDescription: `ABS-like resin 3D printing in Herzele, Belgium: tougher on thin details, ideal for miniatures and figures. ${eur(RATE, "en")} per cm³ plus setup. Grey and black in stock.`,
    eyebrow: "Resin material",
    h1: "ABS-like resin: fine detail that can take a knock.",
    lead: `ABS-like resin is a photopolymer that is tougher than standard resin once cured. Thin swords, edges and antennas break less easily. At X3DPrints it is the default for miniatures and figures: ${eur(RATE, "en")} per cm³ plus ${eur(RESIN_SETUP_EUR, "en")} setup.`,
    facts: [
      { k: `${eur(RATE, "en")}`, v: "per cm³" },
      { k: "Grey + black", v: "in stock" },
      { k: "0.05 mm", v: "layer height" },
      { k: `${BX} × ${BY} × ${BZ}`, v: "max. mm" },
    ],
    crumbs: ["Home", "Materials", "ABS-like resin"],
    toc: "Contents",
    updated: "Last updated",
    s: {
      when: "When to choose ABS-like resin?",
      compare: "ABS-like, standard resin or filament?",
      finish: "Finish and colour",
      price: "What does a print in ABS-like resin cost?",
      faq: "Questions about ABS-like resin",
      sources: "Sources",
    },
    yes: "Good for",
    no: "Choose something else for",
    noList: [
      "Parts for outdoors or in the sun",
      "Parts near heat (according to the Anycubic table most resins deform at about 50 to 70 °C)",
      "Contact with food, toys for young children or medical use",
      `Pieces larger than ${BX} × ${BY} × ${BZ} mm`,
    ],
    compareHead: ["", "ABS-like resin", "Standard resin", "FDM (PLA, PETG)"],
    compareRows: [
      ["Detail", "Very fine", "Very fine", "Visible layer lines"],
      ["Thin parts", "Tougher, breaks less easily", "More brittle", "Tough, but less fine"],
      ["Price per cm³", eur(RATE, "en"), eur(STD_RATE, "en"), "By weight and print time"],
      ["Typical", "Miniatures, figures", "Decor, display models", "Parts, large pieces"],
    ],
    compareCaption: "Comparison of ABS-like resin with standard resin and FDM",
    finishBody: [
      "I have ABS-like resin in grey. Grey shows detail well and is an ideal base for painting: miniature painters like working with it.",
      "Every print is washed, post-cured under UV and cleaned of supports. A tiny mark can remain where a support was; I place them where you will not see them whenever possible.",
      "Primer can be added as an extra (from € 10). Sanding to a fully smooth surface and painting are not included.",
      "Every resin print is a single colour: several colours in one print is not possible. I can print parts separately in different colours, or you choose a multicolour filament print.",
    ],
    priceIntro: `Net model volume × ${eur(RATE, "en")} plus ${eur(RESIN_SETUP_EUR, "en")} setup per order. Several pieces in one order share the setup:`,
    priceNote: "Excluding shipping, pickup in Herzele is free. VAT not applied (Belgian small business scheme).",
    priceHead: ["Example", "Volume", "Estimate"],
    priceCaption: "Estimated prices for ABS-like resin",
    faq: [
      { q: "Is ABS-like resin the same as ABS filament?", a: "No. ABS-like resin is a photopolymer that behaves tougher than standard resin after curing, hence the name. It is not a thermoplastic like ABS filament and cannot handle the same heat or outdoor use." },
      { q: "Why ABS-like for miniatures?", a: "Miniatures have thin parts such as weapons, staffs and wings. ABS-like resin breaks less easily there than standard resin, while the detail stays just as sharp. The extra cost per miniature is small." },
      { q: "Can I paint a print in ABS-like resin?", a: "Yes. Grey is a good base. Degrease the print and use a primer for acrylic paint; I can also apply primer for you as an extra." },
      { q: "What does a miniature in ABS-like resin cost?", a: `A small miniature of about 3 cm³ costs about ${eur(resinJobEstimate(KEY, 3) ?? 0, "en", 0)}, seven miniatures in one order about ${eur(resinJobEstimate(KEY, 37) ?? 0, "en", 0)}. You pay the ${eur(RESIN_SETUP_EUR, "en")} setup once per order.` },
      { q: "Which colours are possible?", a: "Grey and black are in stock. HD grey, white, beige, purple, clear and translucent blue, green or yellow are available too; I order them for your project. One colour per print: several colours in one print is not possible." },
    ],
    pillar: "All about resin 3D printing",
    materialsLink: "All materials",
    cta: "Request a print in ABS-like resin",
    service: "ABS-like resin 3D printing",
  },
} as const

export function getResinMaterialMetadata(locale: Locale): Metadata {
  const t = COPY[locale]
  const url = pageUrl(locale)
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: { canonical: url, languages: { "nl-BE": pageUrl("nl"), "en-BE": pageUrl("en"), "x-default": pageUrl("nl") } },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url,
      images: [{ url: "/images/resin/og-abs-like-resin.jpg", width: 1200, height: 630, alt: t.h1 }],
      locale: locale === "en" ? "en_BE" : "nl_BE",
      siteName: "X3DPrints",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: t.metaTitle, description: t.metaDescription, images: ["/images/resin/og-abs-like-resin.jpg"] },
  }
}

export default function ResinMaterialPage({ locale }: { locale: Locale }) {
  const t = COPY[locale]
  const c = resinCopyByLocale(locale)[KEY]
  const info = RESINS[KEY]
  const href = (p: string) => localizeHref(p, locale)
  const url = pageUrl(locale)
  const inLanguage = locale === "en" ? "en-BE" : "nl-BE"
  const contactHref = `${href("/contact")}?material=${encodeURIComponent(c.name)}&source=resin_abs_page`
  const ids = { when: "abs-wanneer", compare: "abs-vergelijking", colors: "abs-kleuren", photos: "abs-voorbeelden", finish: "abs-afwerking", price: "abs-prijs", faq: "abs-faq", sources: "abs-bronnen" }

  const offers: SchemaOfferInput[] = [
    { serviceName: `${c.name} (per cm³)`, price: String(RATE), unitText: "cm3", unitCode: "CMQ", description: c.tagline, url },
    { serviceName: locale === "en" ? "Setup per resin order" : "Setup per resinopdracht", price: String(RESIN_SETUP_EUR), url },
  ]
  const schemas = [
    buildServiceSchema(t.service, offers, url, {
      description: t.metaDescription,
      inLanguage,
      mainEntityOfPage: url,
      serviceType: locale === "en" ? "Resin 3D printing (MSLA)" : "Resin 3D-printen (MSLA)",
      areaServed: ["Herzele", "Gent", "Aalst", "Oost-Vlaanderen", "België"],
    }),
    buildFaqPageSchema({ inLanguage, mainEntityOfPage: url, items: t.faq.map((f) => ({ q: f.q, a: f.a })) }),
    buildBreadcrumbSchema({
      id: `${url}#breadcrumb`,
      inLanguage,
      items: [
        { name: t.crumbs[0], url: locale === "en" ? `${BASE}/en/` : `${BASE}/` },
        { name: t.crumbs[1], url: locale === "en" ? `${BASE}/en/materials/` : `${BASE}/materials/` },
        { name: t.crumbs[2], url },
      ],
    }),
  ]

  return (
    <main className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(100%_60%_at_80%_-10%,rgba(100,116,139,0.22),transparent_60%)]"
      />
      <section className="px-6 pb-12 pt-14 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
              <Link href={href("/")} className="hover:text-slate-800">{t.crumbs[0]}</Link>
              <span aria-hidden className="mx-2">/</span>
              <Link href={href("/materials")} className="hover:text-slate-800">{t.crumbs[1]}</Link>
              <span aria-hidden className="mx-2">/</span>
              <span aria-current="page">{t.crumbs[2]}</span>
            </nav>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">{t.eyebrow}</p>
            <h1 className="mt-3 text-balance text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">{t.h1}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">{t.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ShimmerButton href={contactHref} event={{ action: "cta_click", category: "resin_abs_hero", label: "quote" }}>
                {t.cta}
              </ShimmerButton>
              <Link
                href={href("/resin-3d-printen")}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
              >
                {t.pillar}
              </Link>
            </div>
            <p className="mt-5 text-xs font-medium uppercase tracking-[0.15em] text-slate-500">
              {t.updated}: <time dateTime={RESIN_LAST_UPDATED}>{longDate(RESIN_LAST_UPDATED, locale)}</time>
            </p>
          </Reveal>

          {/* Visual: staal van de resin met kerncijfers, geen fabrieksfoto */}
          <Reveal delay={0.15}>
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/60 p-6 shadow-xl shadow-indigo-500/10 backdrop-blur dark:border-slate-700/60 dark:bg-slate-900/50">
              <div
                aria-hidden
                className="absolute -right-16 -top-16 h-72 w-72 rounded-full opacity-90 blur-[2px]"
                style={{ background: info.swatch }}
              />
              <div
                aria-hidden
                className="absolute -right-10 -top-10 h-60 w-60 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.55),transparent_45%)]"
              />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">X3DPrints · M7 Pro</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">{c.name}</p>
                <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-200/80">
                  {t.facts.map((f) => (
                    <div key={f.v} className="bg-white/90 px-4 py-4">
                      <dt className="text-[11px] uppercase tracking-[0.15em] text-slate-500">{f.v}</dt>
                      <dd className="mt-1 text-xl font-bold tabular-nums text-slate-900">{f.k}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="mx-auto mt-8 max-w-6xl">
          <ContentTableOfContents
            title={t.toc}
            className="max-w-2xl"
            items={[
              { id: ids.when, label: t.s.when },
              { id: ids.compare, label: t.s.compare },
              { id: ids.colors, label: locale === "en" ? "Colours" : "Kleuren" },
              { id: ids.photos, label: locale === "en" ? "Example prints" : "Voorbeeldprints" },
              { id: ids.finish, label: t.s.finish },
              { id: ids.price, label: t.s.price },
              { id: ids.faq, label: t.s.faq },
              { id: ids.sources, label: t.s.sources },
            ]}
          />
        </div>
      </section>

      <section className="px-6 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 id={ids.when} className="scroll-mt-28 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{t.s.when}</h2>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <GlassCard className="p-6">
              <h3 className="text-base font-semibold text-emerald-700">{t.yes}</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {c.bestFor.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-emerald-500" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
            <GlassCard className="p-6">
              <h3 className="text-base font-semibold text-amber-700">{t.no}</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {t.noList.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-amber-500" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </div>
      </section>

      <section className="px-6 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 id={ids.compare} className="scroll-mt-28 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{t.s.compare}</h2>
          </Reveal>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm">
            <table className="w-full min-w-[640px] text-left text-sm text-slate-700">
              <caption className="sr-only">{t.compareCaption}</caption>
              <thead>
                <tr className="border-b border-slate-200/80">
                  {t.compareHead.map((h, i) => (
                    <th
                      key={`${h}-${i}`}
                      scope="col"
                      className={`px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] ${i === 1 ? "bg-slate-100 text-slate-900" : "text-slate-500"}`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.compareRows.map((row) => (
                  <tr key={row[0]} className="border-t border-slate-200/70">
                    <th scope="row" className="px-5 py-4 font-semibold text-slate-900">{row[0]}</th>
                    <td className="bg-slate-50 px-5 py-4 font-medium text-slate-900">{row[1]}</td>
                    <td className="px-5 py-4">{row[2]}</td>
                    <td className="px-5 py-4">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="px-6 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <ResinColors locale={locale} id={ids.colors} only={KEY} />
          </Reveal>
        </div>
      </section>

      <section className="px-6 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <ResinGallery locale={locale} id={ids.photos} pageUrl={url} only={KEY} />
        </div>
      </section>

      <section className="px-6 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          <Reveal>
            <h2 id={ids.finish} className="scroll-mt-28 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{t.s.finish}</h2>
            <div className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              {t.finishBody.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id={ids.price} className="scroll-mt-28 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{t.s.price}</h2>
            <p className="mt-4 text-sm text-slate-700">{t.priceIntro}</p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90">
              <table className="w-full text-left text-sm text-slate-700">
                <caption className="sr-only">{t.priceCaption}</caption>
                <thead className="bg-slate-50 text-xs uppercase tracking-[0.12em] text-slate-500">
                  <tr>
                    {t.priceHead.map((h) => (
                      <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {RESIN_EXAMPLES.map((ex) => (
                    <tr key={ex.id} className="border-t border-slate-200/70">
                      <th scope="row" className="px-4 py-3 font-semibold text-slate-900">{locale === "en" ? ex.en : ex.nl}</th>
                      <td className="px-4 py-3 tabular-nums">
                        {new Intl.NumberFormat(locale === "en" ? "en-BE" : "nl-BE").format(ex.volumeCm3)} cm³
                      </td>
                      <td className="px-4 py-3 font-semibold tabular-nums text-slate-900">{eur(resinJobEstimate(KEY, ex.volumeCm3) ?? 0, locale, 0)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-500">{t.priceNote}</p>
          </Reveal>
        </div>
      </section>

      <section className="px-6 pb-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <h2 id={ids.faq} className="scroll-mt-28 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{t.s.faq}</h2>
          <div className="mt-6 divide-y divide-slate-200/80 rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm">
            {t.faq.map((item) => (
              <details key={item.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-slate-900">
                  <h3 className="text-base">{item.q}</h3>
                  <span aria-hidden className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full border border-slate-300 text-slate-500 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-start justify-between gap-8">
          <div className="flex flex-wrap gap-3">
            <ShimmerButton href={contactHref} event={{ action: "cta_click", category: "resin_abs_footer", label: "quote" }}>
              {t.cta}
            </ShimmerButton>
            <Link href={href("/resin-3d-printen")} className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-indigo-600 hover:text-indigo-700">
              {t.pillar} <span aria-hidden>-&gt;</span>
            </Link>
            <Link href={`${href("/materials")}#resin`} className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-emerald-600 hover:text-emerald-700">
              {t.materialsLink} <span aria-hidden>-&gt;</span>
            </Link>
          </div>
          <div>
            <h2 id={ids.sources} className="scroll-mt-28 text-lg font-semibold text-slate-900">{t.s.sources}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {RESIN_SOURCES.map((s) => (
                <li key={s.url}>
                  <cite className="not-italic">
                    <a href={s.url} rel="noopener" target="_blank" className="text-indigo-600 underline underline-offset-4">{s.label}</a>
                  </cite>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
    </main>
  )
}
