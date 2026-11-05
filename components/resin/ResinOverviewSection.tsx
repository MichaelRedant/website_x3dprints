// Resinsectie (anker #resin) voor /pricing en /materials. Server component.
// Op /pricing met de prijsberekening, op /materials als keuzetabel. Zelfde prijsbron: lib/resin-pricing.ts.
import Link from "next/link"
import Reveal from "@/components/Reveal"
import ResinPriceCalculator from "@/components/resin/ResinPriceCalculator"
import { localizeHref } from "@/lib/i18n/paths"
import { RESINS, RESIN_COLOR_COUNT, RESIN_ORDER, resinCopyByLocale } from "@/lib/resin-catalog"
import {
  RESIN_EXAMPLES,
  RESIN_RATE_IS_FROM,
  RESIN_SETUP_EUR,
  formatEur,
  publicResinRate,
  resinCalcOptions,
  resinJobEstimate,
} from "@/lib/resin-pricing"

type Props = {
  locale: "nl" | "en"
  variant: "pricing" | "materials"
}

const TABLE_KEYS = ["STANDARD", "ABS_LIKE", "HIGH_DETAIL"] as const

const COPY = {
  nl: {
    eyebrow: "Resin 3D printen",
    pricingTitle: "Wat kost resin 3D printen?",
    materialsTitle: "Resin materialen",
    pricingLead: `Haarscherpe miniaturen, figuren en kleine prototypes in resin. Kies je resin, de grootte en het aantal en je ziet meteen je prijs: per cm³ netto modelvolume plus ${formatEur(RESIN_SETUP_EUR, "nl")} setup per opdracht. Geen minimumprijs.`,
    materialsLead: `Naast filament print ik in resin (MSLA) voor haarscherp detail: miniaturen, figuren, coins en kleine prototypes. Alle resins zijn leverbaar, in ${RESIN_COLOR_COUNT} kleuren, met één duidelijke prijs per cm³.`,
    head: ["Resin", "Waarvoor", "Prijs per cm³", ""],
    caption: "Resincategorieën en prijs per cm³",
    available: "Beschikbaar",
    onRequest: "Op aanvraag",
    from: "vanaf",
    examplesTitle: "Voorbeeldprijzen per opdracht",
    exHead: ["Voorbeeld", "Volume", "Standard", "ABS-like", "High Detail"],
    exCaption: "Prijzen voor resin 3D printen per opdracht",
    note: "Inbegrepen: bestand nakijken, supports, printen, wassen, uitharden, supports verwijderen en controle. Eén kleur per print. Zonder verzending, afhalen in Herzele is gratis. Btw niet toegepast (kleineondernemersregeling).",
    pillar: "Alles over resin 3D printen",
    details: "Meer over",
  },
  en: {
    eyebrow: "Resin 3D printing",
    pricingTitle: "What does resin 3D printing cost?",
    materialsTitle: "Resin materials",
    pricingLead: `Razor-sharp miniatures, figures and small prototypes in resin. Choose your resin, size and quantity and you see your price straight away: per cm³ of net model volume plus ${formatEur(RESIN_SETUP_EUR, "en")} setup per order. No minimum price.`,
    materialsLead: `Besides filament I print in resin (MSLA) for razor-sharp detail: miniatures, figures, coins and small prototypes. All resins are available, in ${RESIN_COLOR_COUNT} colours, with one clear price per cm³.`,
    head: ["Resin", "Best for", "Price per cm³", ""],
    caption: "Resin categories and price per cm³",
    available: "Available",
    onRequest: "On request",
    from: "from",
    examplesTitle: "Example prices per order",
    exHead: ["Example", "Volume", "Standard", "ABS-like", "High Detail"],
    exCaption: "Prices for resin 3D printing per order",
    note: "Included: file check, supports, printing, washing, curing, support removal and a check. One colour per print. Excluding shipping, pickup in Herzele is free. VAT not applied (Belgian small business scheme).",
    pillar: "All about resin 3D printing",
    details: "More about",
  },
} as const

export default function ResinOverviewSection({ locale, variant }: Props) {
  const t = COPY[locale]
  const copy = resinCopyByLocale(locale)
  const href = (p: string) => localizeHref(p, locale)
  const nf = new Intl.NumberFormat(locale === "en" ? "en-BE" : "nl-BE")

  return (
    <section id="resin" className="scroll-mt-24 px-6 pb-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" aria-hidden />
            {t.eyebrow}
          </p>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {variant === "pricing" ? t.pricingTitle : t.materialsTitle}
          </h2>
          <p className="mt-3 text-slate-600">{variant === "pricing" ? t.pricingLead : t.materialsLead}</p>
        </Reveal>

        {variant === "pricing" ? (
          <div className="mt-6">
            <ResinPriceCalculator locale={locale} options={resinCalcOptions(locale)} setupEur={RESIN_SETUP_EUR} source="resin_calculator_pricing" />
          </div>
        ) : null}

        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm">
          <table className="w-full min-w-[640px] text-left text-sm text-slate-700">
            <caption className="sr-only">{t.caption}</caption>
            <thead className="bg-slate-50 text-xs uppercase tracking-[0.12em] text-slate-500">
              <tr>
                {t.head.map((h, i) => (
                  <th key={`${h}-${i}`} scope="col" className="px-4 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RESIN_ORDER.map((key) => {
                const info = RESINS[key]
                const c = copy[key]
                const rate = publicResinRate(key)
                const available = info.availability === "available"
                return (
                  <tr key={key} className="border-t border-slate-200/70 align-top">
                    <th scope="row" className="px-4 py-4">
                      <span className="flex items-center gap-3">
                        <span aria-hidden className="h-8 w-8 flex-none rounded-lg ring-1 ring-black/5" style={{ background: info.swatch }} />
                        <span>
                          <span className="block font-semibold text-slate-900">{c.name}</span>
                          <span
                            className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                              available ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {available ? t.available : t.onRequest}
                          </span>
                        </span>
                      </span>
                    </th>
                    <td className="px-4 py-4">{c.tagline}</td>
                    <td className="whitespace-nowrap px-4 py-4 font-semibold tabular-nums text-slate-900">
                      {rate === null ? t.onRequest : `${RESIN_RATE_IS_FROM[key] ? `${t.from} ` : ""}${formatEur(rate, locale)}`}
                    </td>
                    <td className="px-4 py-4 text-right">
                      {info.detailSlug ? (
                        <Link href={href(`/materials/${info.detailSlug}`)} className="whitespace-nowrap font-semibold text-indigo-600 hover:text-indigo-700">
                          {t.details} {c.name} <span aria-hidden>-&gt;</span>
                        </Link>
                      ) : null}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {variant === "pricing" ? (
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-slate-900">{t.examplesTitle}</h3>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/90">
              <table className="w-full min-w-[600px] text-left text-sm text-slate-700">
                <caption className="sr-only">{t.exCaption}</caption>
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
                      {TABLE_KEYS.map((key) => (
                        <td key={key} className="px-4 py-3 font-semibold tabular-nums text-slate-900">
                          {formatEur(resinJobEstimate(key, ex.volumeCm3) ?? 0, locale, 0)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        <p className="mt-4 max-w-3xl text-xs leading-5 text-slate-500">{t.note}</p>
        <Link
          href={href("/resin-3d-printen")}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
        >
          {t.pillar} <span aria-hidden>-&gt;</span>
        </Link>
      </div>
    </section>
  )
}
