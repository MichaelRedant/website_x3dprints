// Resinsectie (anker #resin) voor /pricing en /materials. Server component.
// Zelfde prijsbron als de resinpagina's: lib/resin-pricing.ts.
import Link from "next/link"
import Reveal from "@/components/Reveal"
import { localizeHref } from "@/lib/i18n/paths"
import { RESINS, RESIN_ORDER, resinCopyByLocale } from "@/lib/resin-catalog"
import { RESIN_EXAMPLES, RESIN_RATE_IS_FROM, RESIN_SETUP_EUR, formatEur, publicResinRate, resinJobEstimate } from "@/lib/resin-pricing"

type Props = {
  locale: "nl" | "en"
  variant: "pricing" | "materials"
}

const COPY = {
  nl: {
    eyebrow: "Nieuw: resin",
    pricingTitle: "Wat kost resin 3D printen?",
    materialsTitle: "Resin materialen",
    pricingLead: `Voor miniaturen, figuren en fijn detail print ik in resin. Je betaalt per cm³ netto modelvolume (zonder supports) plus ${formatEur(RESIN_SETUP_EUR, "nl")} setup per opdracht. Geen minimumprijs.`,
    materialsLead: "Naast filament print ik in resin (MSLA) voor haarscherp detail: miniaturen, figuren, coins en kleine prototypes. Ik werk met resincategorieën; elke categorie heeft één prijs per cm³.",
    head: ["Resin", "Waarvoor", "Prijs per cm³", ""],
    caption: "Resincategorieën en prijs per cm³",
    inHouse: "In huis",
    onRequest: "Op aanvraag",
    from: "vanaf",
    examplesTitle: "Richtprijzen per opdracht",
    exHead: ["Voorbeeld", "Volume", "ABS-like", "Standard"],
    exCaption: "Richtprijzen voor resin 3D printen",
    note: "Richtprijzen, naar boven afgerond; je offerte valt meestal iets lager uit. Inbegrepen: supports, printen, wassen, uitharden, supports verwijderen, controle. Elke resinprint is uit één kleur (geen meerkleurige prints); grijs in huis, andere kleuren op bestelling. Btw niet toegepast (kleineondernemersregeling).",
    pillar: "Alles over resin 3D printen",
    details: "Meer over",
  },
  en: {
    eyebrow: "New: resin",
    pricingTitle: "What does resin 3D printing cost?",
    materialsTitle: "Resin materials",
    pricingLead: `For miniatures, figures and fine detail I print in resin. You pay per cm³ of net model volume (without supports) plus ${formatEur(RESIN_SETUP_EUR, "en")} setup per order. No minimum price.`,
    materialsLead: "Besides filament I print in resin (MSLA) for razor-sharp detail: miniatures, figures, coins and small prototypes. I work with resin categories; each has one price per cm³.",
    head: ["Resin", "Best for", "Price per cm³", ""],
    caption: "Resin categories and price per cm³",
    inHouse: "In stock",
    onRequest: "On request",
    from: "from",
    examplesTitle: "Estimated prices per order",
    exHead: ["Example", "Volume", "ABS-like", "Standard"],
    exCaption: "Estimated prices for resin 3D printing",
    note: "Estimates, rounded up; your quote is usually a little lower. Included: supports, printing, washing, curing, support removal, check. Every resin print is a single colour (no multicolour prints); grey in stock, other colours to order. VAT not applied (Belgian small business scheme).",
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
          <p className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-indigo-700">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" aria-hidden />
            {t.eyebrow}
          </p>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {variant === "pricing" ? t.pricingTitle : t.materialsTitle}
          </h2>
          <p className="mt-3 text-slate-600">{variant === "pricing" ? t.pricingLead : t.materialsLead}</p>
        </Reveal>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm">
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
                return (
                  <tr key={key} className="border-t border-slate-200/70 align-top">
                    <th scope="row" className="px-4 py-4">
                      <span className="flex items-center gap-3">
                        <span aria-hidden className="h-8 w-8 flex-none rounded-lg ring-1 ring-black/5" style={{ background: info.swatch }} />
                        <span>
                          <span className="block font-semibold text-slate-900">{c.name}</span>
                          <span
                            className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                              info.availability === "in-house" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {info.availability === "in-house" ? t.inHouse : t.onRequest}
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
              <table className="w-full min-w-[520px] text-left text-sm text-slate-700">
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
                      <td className="px-4 py-3 font-semibold tabular-nums text-slate-900">
                        {formatEur(resinJobEstimate("ABS_LIKE", ex.volumeCm3) ?? 0, locale, 0)}
                      </td>
                      <td className="px-4 py-3 tabular-nums">{formatEur(resinJobEstimate("STANDARD", ex.volumeCm3) ?? 0, locale, 0)}</td>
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
