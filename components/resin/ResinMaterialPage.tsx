// Detailpagina per resintype (Standard, ABS-like, High Detail, Specialty), NL en EN. Server component.
// Statische routes /materials/<slug>/ gaan voor op /materials/[slug] (FDM-materialen).
// Inhoud: content/resin-materials.ts; bedragen en kleuren: lib/resin-pricing.ts en lib/resin-catalog.ts.
import Link from "next/link"
import type { Metadata } from "next"
import { Check } from "lucide-react"
import ContentTableOfContents from "@/components/ContentTableOfContents"
import GlassCard from "@/components/GlassCard"
import Reveal from "@/components/Reveal"
import ShimmerButton from "@/components/ShimmerButton"
import ResinColors from "@/components/resin/ResinColors"
import ResinGallery from "@/components/resin/ResinGallery"
import ResinPriceCalculator from "@/components/resin/ResinPriceCalculator"
import { RESIN_DETAIL_COPY, RESIN_DETAIL_ORDER, RESIN_TRAITS, type ResinDetailKey } from "@/content/resin-materials"
import { localizeHref } from "@/lib/i18n/paths"
import {
  RESINS,
  RESIN_COLOR_GROUPS,
  RESIN_LAST_UPDATED,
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
  resinJobEstimate,
} from "@/lib/resin-pricing"
import { buildBreadcrumbSchema, buildFaqPageSchema, buildServiceSchema, type SchemaOfferInput } from "@/lib/seo"

type Locale = "nl" | "en"

const BASE = "https://www.x3dprints.be"
const { x: BX, y: BY, z: BZ } = RESIN_PRINTER_FACTS.buildVolumeMm

export function resinDetailSlug(key: ResinDetailKey): string {
  return RESINS[key].detailSlug ?? ""
}

function pageUrl(key: ResinDetailKey, locale: Locale) {
  const path = `/materials/${resinDetailSlug(key)}/`
  return locale === "en" ? `${BASE}/en${path}` : `${BASE}${path}`
}

function eur(v: number, locale: Locale, d = 2) {
  return formatEur(v, locale, d)
}

function longDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "nl-BE", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${iso}T12:00:00Z`),
  )
}

function colorCount(key: ResinDetailKey) {
  return RESIN_COLOR_GROUPS.find((g) => g.resin === key)?.colors.length ?? 0
}

/** Vult de plaatshouders in de inhoud in met actuele bedragen en aantallen. */
function filler(key: ResinDetailKey, locale: Locale) {
  const rate = publicResinRate(key) ?? 0
  const vars: Record<string, string> = {
    rate: eur(rate, locale),
    from: eur(resinJobEstimate(key, 3) ?? 0, locale, 0),
    colors: String(colorCount(key)),
    setup: eur(RESIN_SETUP_EUR, locale),
  }
  return (s: string) => s.replace(/\{(rate|from|colors|setup)\}/g, (_, k: string) => vars[k])
}

const UI = {
  nl: {
    crumbs: ["Home", "Resin 3D printen"],
    ctaPrice: "Bereken je prijs",
    ctaColors: "Bekijk de kleuren",
    ctaDirect: "Liever meteen een bericht sturen",
    updated: "Laatst bijgewerkt",
    toc: "Inhoud",
    facts: { price: "per cm³", layer: "laagdikte", size: "max. mm" },
    from: "vanaf",
    s: {
      photos: "Voorbeeldprints",
      when: "Waarvoor is het ideaal?",
      price: "Bereken je prijs",
      colors: "Kleuren",
      compare: "Welke resin past het best?",
      finish: "Afwerking",
      faq: "Veelgestelde vragen",
      others: "Andere resintypes",
      sources: "Bronnen",
    },
    priceIntro: "Kies de grootte en het aantal, je ziet meteen je prijs. Je kan ook een andere resin aanklikken om te vergelijken.",
    examples: "Voorbeeldprijzen per opdracht",
    exHead: ["Voorbeeld", "Volume", "Prijs"],
    priceNote: "Inbegrepen: bestand nakijken, supports, printen, wassen, uitharden, supports verwijderen en controle. Zonder verzending, afhalen in Herzele is gratis. Btw niet toegepast (kleineondernemersregeling).",
    compareHead: ["Resin", "Detail", "Taaiheid", "Prijs per cm³", "Typisch voor"],
    compareCaption: "Vergelijking van de resintypes bij X3DPrints",
    current: "deze pagina",
    fdmNote: "Groot, sterk of voor buiten? Dan is filament de betere keuze.",
    fdmLink: "Bekijk 3D printen met filament",
    ctaTitle: "Klaar om je model in resin te laten printen?",
    ctaBody: "Stuur je bestand of link. Ik kijk het zelf na en je krijgt een duidelijke prijs, zonder verplichtingen.",
    pillar: "Alles over resin 3D printen",
    author: "Geschreven door Michaël, X3DPrints in Herzele",
  },
  en: {
    crumbs: ["Home", "Resin 3D printing"],
    ctaPrice: "Calculate your price",
    ctaColors: "See the colours",
    ctaDirect: "Rather send a message straight away",
    updated: "Last updated",
    toc: "Contents",
    facts: { price: "per cm³", layer: "layer height", size: "max. mm" },
    from: "from",
    s: {
      photos: "Example prints",
      when: "What is it ideal for?",
      price: "Calculate your price",
      colors: "Colours",
      compare: "Which resin fits best?",
      finish: "Finish",
      faq: "Frequently asked questions",
      others: "Other resin types",
      sources: "Sources",
    },
    priceIntro: "Choose the size and quantity, you see your price straight away. You can also tap another resin to compare.",
    examples: "Example prices per order",
    exHead: ["Example", "Volume", "Price"],
    priceNote: "Included: file check, supports, printing, washing, curing, support removal and a check. Excluding shipping, pickup in Herzele is free. VAT not applied (Belgian small business scheme).",
    compareHead: ["Resin", "Detail", "Toughness", "Price per cm³", "Typical for"],
    compareCaption: "Comparison of the resin types at X3DPrints",
    current: "this page",
    fdmNote: "Large, strong or for outdoors? Then filament is the better choice.",
    fdmLink: "See filament 3D printing",
    ctaTitle: "Ready to have your model printed in resin?",
    ctaBody: "Send your file or link. I check it myself and you get a clear price, no strings attached.",
    pillar: "All about resin 3D printing",
    author: "Written by Michaël, X3DPrints in Herzele",
  },
} as const

const H2 = "scroll-mt-28 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
const SECTION = "px-6 pb-16 sm:px-8 lg:px-12"
const SECONDARY_BTN =
  "inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"

export function getResinMaterialMetadata(key: ResinDetailKey, locale: Locale): Metadata {
  const c = RESIN_DETAIL_COPY[locale][key]
  const f = filler(key, locale)
  const url = pageUrl(key, locale)
  const og = key === "ABS_LIKE" ? "/images/resin/og-abs-like-resin.jpg" : "/images/resin/og-resin-3d-printen.jpg"
  return {
    title: c.metaTitle,
    description: f(c.metaDescription),
    alternates: { canonical: url, languages: { "nl-BE": pageUrl(key, "nl"), "en-BE": pageUrl(key, "en"), "x-default": pageUrl(key, "nl") } },
    openGraph: {
      title: c.metaTitle,
      description: f(c.metaDescription),
      url,
      images: [{ url: og, width: 1200, height: 630, alt: c.h1 }],
      locale: locale === "en" ? "en_BE" : "nl_BE",
      siteName: "X3DPrints",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: c.metaTitle, description: f(c.metaDescription), images: [og] },
  }
}

export default function ResinMaterialPage({ resinKey, locale }: { resinKey: ResinDetailKey; locale: Locale }) {
  const KEY = resinKey
  const c = RESIN_DETAIL_COPY[locale][KEY]
  const t = UI[locale]
  const f = filler(KEY, locale)
  const names = resinCopyByLocale(locale)
  const info = RESINS[KEY]
  const rate = publicResinRate(KEY) ?? 0
  const href = (p: string) => localizeHref(p, locale)
  const url = pageUrl(KEY, locale)
  const inLanguage = locale === "en" ? "en-BE" : "nl-BE"
  const slug = resinDetailSlug(KEY)
  const contactHref = `${href("/contact")}?material=${encodeURIComponent(names[KEY].name)}&source=resin_${slug.replace(/-/g, "_")}`
  const nf = new Intl.NumberFormat(locale === "en" ? "en-BE" : "nl-BE")
  const hasPhotos = RESIN_PHOTOS.some((p) => p.resin === KEY)
  const traits = RESIN_TRAITS[locale]
  const rateLabel = `${RESIN_RATE_IS_FROM[KEY] ? `${t.from} ` : ""}${eur(rate, locale)}`

  const ids = {
    photos: `${slug}-voorbeelden`,
    when: `${slug}-wanneer`,
    price: `${slug}-prijs`,
    colors: `${slug}-kleuren`,
    compare: `${slug}-vergelijking`,
    finish: `${slug}-afwerking`,
    faq: `${slug}-faq`,
    sources: `${slug}-bronnen`,
  }
  const toc = [
    ...(hasPhotos ? [{ id: ids.photos, label: t.s.photos }] : []),
    { id: ids.when, label: t.s.when },
    { id: ids.price, label: t.s.price },
    { id: ids.colors, label: t.s.colors },
    { id: ids.compare, label: t.s.compare },
    { id: ids.finish, label: c.finishTitle },
    { id: ids.faq, label: t.s.faq },
    { id: ids.sources, label: t.s.sources },
  ]
  const facts = [
    { k: rateLabel, v: t.facts.price },
    { k: f(c.stockValue), v: c.stockLabel },
    { k: locale === "en" ? "0.05 mm" : "0,05 mm", v: t.facts.layer },
    { k: `${BX} × ${BY} × ${BZ}`, v: t.facts.size },
  ]
  const faq = c.faq.map((item) => ({ q: item.q, a: f(item.a) }))

  const offers: SchemaOfferInput[] = [
    { serviceName: `${names[KEY].name} (per cm³)`, price: String(rate), unitText: "cm3", unitCode: "CMQ", description: names[KEY].tagline, url },
    { serviceName: locale === "en" ? "Setup per resin order" : "Setup per resinopdracht", price: String(RESIN_SETUP_EUR), url },
  ]
  const schemas = [
    buildServiceSchema(c.serviceName, offers, url, {
      description: f(c.metaDescription),
      inLanguage,
      mainEntityOfPage: url,
      serviceType: locale === "en" ? "Resin 3D printing (MSLA)" : "Resin 3D-printen (MSLA)",
      areaServed: ["Herzele", "Gent", "Aalst", "Oost-Vlaanderen", "België"],
    }),
    buildFaqPageSchema({ inLanguage, mainEntityOfPage: url, items: faq }),
    buildBreadcrumbSchema({
      id: `${url}#breadcrumb`,
      inLanguage,
      items: [
        { name: t.crumbs[0], url: locale === "en" ? `${BASE}/en/` : `${BASE}/` },
        { name: t.crumbs[1], url: locale === "en" ? `${BASE}/en/resin-3d-printen/` : `${BASE}/resin-3d-printen/` },
        { name: names[KEY].name, url },
      ],
    }),
  ]

  return (
    <main className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(100%_60%_at_80%_-10%,rgba(99,102,241,0.18),transparent_60%),radial-gradient(60%_40%_at_0%_10%,rgba(16,185,129,0.10),transparent_60%)]"
      />

      {/* HERO */}
      <section className="px-6 pb-10 pt-14 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="stacked-content">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
              <Link href={href("/")} className="hover:text-slate-800">
                {t.crumbs[0]}
              </Link>
              <span aria-hidden className="mx-2">
                /
              </span>
              <Link href={href("/resin-3d-printen")} className="hover:text-slate-800">
                {t.crumbs[1]}
              </Link>
              <span aria-hidden className="mx-2">
                /
              </span>
              <span aria-current="page">{names[KEY].name}</span>
            </nav>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">{c.eyebrow}</p>
            <h1 className="mt-3 text-balance text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">{c.h1}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">{f(c.lead)}</p>
            <ul className="mx-auto mt-5 grid max-w-xl gap-2.5 text-left text-sm text-slate-700 sm:text-base lg:mx-0">
              {c.benefits.map((b) => (
                <li key={f(b)} className="flex gap-3">
                  <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-emerald-500 text-white">
                    <Check aria-hidden className="h-3.5 w-3.5" />
                  </span>
                  <span>{f(b)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              {/* Aanvragen loopt via de prijsberekening: daar kies je kleur, grootte en aantal. */}
              <ShimmerButton href={`#${ids.price}`} event={{ action: "cta_click", category: `resin_${slug}_hero`, label: "quote" }}>
                {c.cta}
              </ShimmerButton>
              <Link href={`#${ids.colors}`} className={SECONDARY_BTN}>
                {t.ctaColors}
              </Link>
            </div>
            <p className="mt-5 text-xs font-medium uppercase tracking-[0.15em] text-slate-500">
              {t.updated}: <time dateTime={RESIN_LAST_UPDATED}>{longDate(RESIN_LAST_UPDATED, locale)}</time>
            </p>
          </Reveal>

          {/* Staal met kerncijfers */}
          <Reveal delay={0.15}>
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/60 p-6 shadow-xl shadow-indigo-500/10 backdrop-blur dark:border-slate-700/60 dark:bg-slate-900/50">
              <div aria-hidden className="absolute -right-16 -top-16 h-72 w-72 rounded-full opacity-90 blur-[2px]" style={{ background: info.swatch }} />
              <div
                aria-hidden
                className="absolute -right-10 -top-10 h-60 w-60 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.55),transparent_45%)]"
              />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">X3DPrints · M7 Pro</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">{names[KEY].name}</p>
                <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-200/80">
                  {facts.map((fact) => (
                    <div key={fact.v} className="bg-white/90 px-4 py-4">
                      <dt className="text-[11px] uppercase tracking-[0.15em] text-slate-500">{fact.v}</dt>
                      <dd className="mt-1 text-xl font-bold tabular-nums text-slate-900">{fact.k}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="mx-auto mt-8 max-w-6xl">
          <ContentTableOfContents title={t.toc} className="max-w-2xl" items={toc} />
        </div>
      </section>

      {/* BEWIJS */}
      {hasPhotos ? (
        <section className={SECTION}>
          <div className="mx-auto max-w-6xl">
            <ResinGallery locale={locale} id={ids.photos} pageUrl={url} only={KEY} title={`${t.s.photos}: ${names[KEY].name}`} />
          </div>
        </section>
      ) : null}

      {/* WAARVOOR */}
      <section className={SECTION}>
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 id={ids.when} className={H2}>
              {c.whenTitle}
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <GlassCard className="p-6">
              <h3 className="text-base font-semibold text-emerald-700">{t.s.when}</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {c.when.map((b) => (
                  <li key={b} className="flex gap-2">
                    <Check aria-hidden className="mt-0.5 h-4 w-4 flex-none text-emerald-500" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
            <GlassCard className="p-6">
              <h3 className="text-base font-semibold text-slate-700">{c.notTitle}</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {c.notFor.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-slate-400" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* PRIJS */}
      <section className={SECTION}>
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <h2 id={ids.price} className={H2}>
              {t.s.price}: {names[KEY].name}
            </h2>
            <p className="mt-3 text-slate-600">{t.priceIntro}</p>
          </Reveal>
          <div className="mt-6">
            <ResinPriceCalculator
              locale={locale}
              options={resinCalcOptions(locale)}
              setupEur={RESIN_SETUP_EUR}
              source={`resin_calculator_${slug.replace(/-/g, "_")}`}
              defaultKey={KEY}
            />
          </div>
          <h3 className="mt-10 text-lg font-semibold text-slate-900">{t.examples}</h3>
          <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90">
            <table className="w-full text-left text-sm text-slate-700">
              <caption className="sr-only">
                {t.examples}: {names[KEY].name}
              </caption>
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.12em] text-slate-500">
                <tr>
                  {t.exHead.map((h) => (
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
                    <td className="px-4 py-3 font-semibold tabular-nums text-slate-900">
                      {RESIN_RATE_IS_FROM[KEY] ? `${t.from} ` : ""}
                      {eur(resinJobEstimate(KEY, ex.volumeCm3) ?? 0, locale, 0)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-500">{t.priceNote}</p>
        </div>
      </section>

      {/* KLEUREN */}
      <section className={SECTION}>
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <ResinColors locale={locale} id={ids.colors} only={KEY} pickTarget={ids.price} />
          </Reveal>
        </div>
      </section>

      {/* VERGELIJKING */}
      <section className={SECTION}>
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 id={ids.compare} className={H2}>
              {t.s.compare}
            </h2>
          </Reveal>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm">
            <table className="w-full min-w-[680px] text-left text-sm text-slate-700">
              <caption className="sr-only">{t.compareCaption}</caption>
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.12em] text-slate-500">
                <tr>
                  {t.compareHead.map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RESIN_DETAIL_ORDER.map((k) => {
                  const current = k === KEY
                  const r = publicResinRate(k) ?? 0
                  return (
                    <tr key={k} className={`border-t border-slate-200/70 ${current ? "bg-indigo-50/70" : ""}`}>
                      <th scope="row" className="px-4 py-3">
                        {current ? (
                          <span className="font-semibold text-slate-900">
                            {names[k].name} <span className="ml-1 text-xs font-normal text-indigo-600">({t.current})</span>
                          </span>
                        ) : (
                          <Link href={href(`/materials/${resinDetailSlug(k)}`)} className="font-semibold text-indigo-600 hover:text-indigo-700">
                            {names[k].name}
                          </Link>
                        )}
                      </th>
                      <td className="px-4 py-3">{traits[k].detail}</td>
                      <td className="px-4 py-3">{traits[k].toughness}</td>
                      <td className="whitespace-nowrap px-4 py-3 font-semibold tabular-nums text-slate-900">
                        {RESIN_RATE_IS_FROM[k] ? `${t.from} ` : ""}
                        {eur(r, locale)}
                      </td>
                      <td className="px-4 py-3">{traits[k].typical}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-slate-600">
            {t.fdmNote}{" "}
            <Link href={href("/3d-printen")} className="font-semibold text-emerald-600 hover:text-emerald-700">
              {t.fdmLink} <span aria-hidden>-&gt;</span>
            </Link>
          </p>
        </div>
      </section>

      {/* AFWERKING */}
      <section className={SECTION}>
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <h2 id={ids.finish} className="scroll-mt-28 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {c.finishTitle}
            </h2>
            <div className="mt-4 space-y-3 text-base leading-7 text-slate-700">
              {c.finish.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className={SECTION}>
        <div className="mx-auto max-w-4xl">
          <h2 id={ids.faq} className={H2}>
            {t.s.faq}: {names[KEY].name}
          </h2>
          <div className="mt-6 divide-y divide-slate-200/80 rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm">
            {faq.map((item) => (
              <details key={item.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-slate-900">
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
                  <ShimmerButton href={`#${ids.price}`} event={{ action: "cta_click", category: `resin_${slug}_footer`, label: "quote" }}>
                    {c.cta}
                  </ShimmerButton>
                  <Link href={contactHref} className={SECONDARY_BTN}>
                    {t.ctaDirect}
                  </Link>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </section>

      {/* ANDERE TYPES + BRONNEN */}
      <section className="px-6 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <nav aria-labelledby={`${slug}-others`}>
            <h2 id={`${slug}-others`} className="text-xl font-semibold text-slate-900">
              {t.s.others}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {RESIN_DETAIL_ORDER.filter((k) => k !== KEY).map((k) => (
                <li key={k}>
                  <Link
                    href={href(`/materials/${resinDetailSlug(k)}`)}
                    className="flex h-full items-start gap-3 rounded-2xl border border-slate-200/80 bg-white/85 p-4 transition hover:-translate-y-0.5 hover:border-indigo-200"
                  >
                    <span aria-hidden className="h-9 w-9 flex-none rounded-xl ring-1 ring-black/5" style={{ background: RESINS[k].swatch }} />
                    <span>
                      <span className="block font-semibold text-slate-900">{names[k].name}</span>
                      <span className="mt-0.5 block text-sm text-slate-600">{names[k].tagline}</span>
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={href("/resin-3d-printen")}
                  className="flex h-full items-center rounded-2xl border border-slate-900 bg-slate-900 p-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
                >
                  {t.pillar} <span aria-hidden className="ml-2">-&gt;</span>
                </Link>
              </li>
            </ul>
          </nav>
          <div>
            <h2 id={ids.sources} className="scroll-mt-28 text-xl font-semibold text-slate-900">
              {t.s.sources}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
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
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
    </main>
  )
}
