// Resinkleuren per type als kleurvierkantjes + duidelijke melding: geen meerkleurige prints. Server component.
// Kleuren en hex-codes: RESIN_COLOR_GROUPS (lib/resin-catalog.ts), bron Anycubic EU-winkel.
import Link from "next/link"
import { localizeHref } from "@/lib/i18n/paths"
import { RESIN_COLOR_GROUPS, RESIN_ORDER, type ResinColor, type ResinKey, resinCopyByLocale } from "@/lib/resin-catalog"
import { RESIN_RATE_IS_FROM, formatEur, publicResinRate } from "@/lib/resin-pricing"

type Props = {
  locale: "nl" | "en"
  /** Id voor de kop (anker in de inhoudstafel). */
  id: string
  /** Enkel deze resin tonen (detailpagina), met kleinere kop. */
  only?: ResinKey
  /** Id van de prijsberekening: maakt de vierkantjes klikbaar om die kleur te kiezen. */
  pickTarget?: string
}

const CHECKER =
  "conic-gradient(#e2e8f0 0 25%, #ffffff 0 50%, #e2e8f0 0 75%, #ffffff 0) 0 0 / 10px 10px"

function swatchStyle(color: ResinColor) {
  if (!color.translucent) {
    return { background: `linear-gradient(145deg, rgba(255,255,255,0.28), rgba(255,255,255,0) 45%, rgba(0,0,0,0.12)), ${color.hex}` }
  }
  // Doorschijnend: kleur half transparant over een dambord, zodat je de transparantie ziet.
  return { background: `linear-gradient(145deg, rgba(255,255,255,0.45), rgba(255,255,255,0) 50%), linear-gradient(${color.hex}b3, ${color.hex}b3), ${CHECKER}` }
}

const COPY = {
  nl: {
    title: "Welke kleuren zijn mogelijk?",
    titleOnly: "Kleuren",
    intro: (n: number) =>
      `Elke resinprint is uit één kleur. Per resintype zie je hieronder welke kleuren de fabrikant maakt: samen ${n} kleuren. Grijs en zwart ABS-like liggen op voorraad; alle andere kleuren zijn leverbaar en bestel ik voor jouw project.`,
    introOnly: (n: number, name: string) =>
      `Elke resinprint is uit één kleur. ${name} bestaat in ${n} kleuren. Grijs en zwart liggen op voorraad; alle andere kleuren zijn leverbaar.`,
    inHouse: "Op voorraad",
    transl: "doorschijnend",
    perCm3: "/ cm³",
    from: "vanaf",
    basedOn: "Kleuren van",
    legendInHouse: "Op voorraad: meteen printbaar.",
    legendOrder: "Andere kleuren: leverbaar, ik bestel ze voor jouw project.",
    legendTransl: "Dambord = doorschijnend of transparant.",
    legendScreen: "Kleuren op een scherm wijken altijd wat af van de echte resin.",
    pick: "Kies deze kleur",
    pickHint: "Klik op een kleur: je prijsberekening neemt ze meteen over, en ze staat in je offerteaanvraag.",
    monoTitle: "Geen meerkleurige prints in resin",
    monoBody:
      "Een resinprinter print uit één bak met één kleur hars. Een stuk met meerdere kleuren in één print kan dus niet. Wil je toch meer kleuren, dan zijn er drie goede routes:",
    routes: [
      { t: "Delen apart printen", d: "Elk deel in zijn eigen kleur, daarna verlijmd. Werkt goed bij figuren met een aparte sokkel of accessoires." },
      { t: "Schilderen", d: "Grijs is de ideale ondergrond. Primer aanbrengen kan als extra (vanaf € 10); schilderen doe je zelf of laat je doen." },
      { t: "Meerkleurig met filament", d: "Moet het echt in één stuk en in meerdere kleuren, dan print ik het met FDM in meerdere kleuren filament." },
    ],
    fdmLink: "Bekijk 3D printen met filament",
    allColors: "Alle resinkleuren bekijken",
  },
  en: {
    title: "Which colours are possible?",
    titleOnly: "Colours",
    intro: (n: number) =>
      `Every resin print is a single colour. Below you see, per resin type, which colours the manufacturer makes: ${n} colours in total. Grey and black ABS-like are in stock; all other colours are available and ordered for your project.`,
    introOnly: (n: number, name: string) =>
      `Every resin print is a single colour. ${name} comes in ${n} colours. Grey and black are in stock; all other colours are available.`,
    inHouse: "In stock",
    transl: "translucent",
    perCm3: "/ cm³",
    from: "from",
    basedOn: "Colours of",
    legendInHouse: "In stock: ready to print.",
    legendOrder: "Other colours: available, ordered for your project.",
    legendTransl: "Checkerboard = translucent or clear.",
    legendScreen: "Colours on a screen always differ a little from the real resin.",
    pick: "Choose this colour",
    pickHint: "Tap a colour: your price calculation takes it over straight away, and it is included in your quote request.",
    monoTitle: "No multicolour prints in resin",
    monoBody:
      "A resin printer prints from one vat with one colour of resin. A part with several colours in one print is therefore not possible. Want more colours anyway? There are three good routes:",
    routes: [
      { t: "Print parts separately", d: "Each part in its own colour, then glued together. Works well for figures with a separate base or accessories." },
      { t: "Paint it", d: "Grey is the ideal base. Primer can be added as an extra (from € 10); painting is up to you or a painter." },
      { t: "Multicolour in filament", d: "If it really has to be one piece in several colours, I print it with FDM in multiple filament colours." },
    ],
    fdmLink: "See filament 3D printing",
    allColors: "See all resin colours",
  },
} as const

export default function ResinColors({ locale, id, only, pickTarget }: Props) {
  const t = COPY[locale]
  const names = resinCopyByLocale(locale)
  const groups = only
    ? RESIN_COLOR_GROUPS.filter((g) => g.resin === only)
    : [...RESIN_COLOR_GROUPS].sort((a, b) => RESIN_ORDER.indexOf(a.resin) - RESIN_ORDER.indexOf(b.resin))
  const count = new Set(groups.flatMap((g) => g.colors.map((c) => c.anycubic + c.hex))).size
  const H = only ? "h2" : "h2"

  return (
    <div>
      <H
        id={id}
        className={
          only
            ? "scroll-mt-28 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            : "scroll-mt-28 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
        }
      >
        {only ? `${t.titleOnly}: ${names[only].name}` : t.title}
      </H>
      <p className="mt-3 max-w-3xl text-slate-600">{only ? t.introOnly(count, names[only].name) : t.intro(count)}</p>
      {pickTarget ? <p className="mt-2 max-w-3xl text-sm font-medium text-indigo-600">{t.pickHint}</p> : null}

      <div className="mt-6 space-y-4">
        {groups.map((group) => {
          const rate = publicResinRate(group.resin)
          return (
            <section
              key={group.resin}
              aria-labelledby={`${id}-${group.resin}`}
              className="rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-sm sm:p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 id={`${id}-${group.resin}`} className="text-lg font-semibold text-slate-900">
                  {names[group.resin].name}
                  <span className="ml-2 text-sm font-medium tabular-nums text-slate-500">
                    {rate === null ? "" : `${RESIN_RATE_IS_FROM[group.resin] ? `${t.from} ` : ""}${formatEur(rate, locale)} ${t.perCm3}`}
                  </span>
                </h3>
                <a
                  href={group.sourceUrl}
                  rel="noopener"
                  target="_blank"
                  className="text-xs text-slate-500 underline-offset-4 hover:text-slate-700 hover:underline"
                >
                  {t.basedOn} {group.product}
                </a>
              </div>
              <ul className="mt-4 grid grid-cols-3 gap-x-3 gap-y-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
                {group.colors.map((color) => {
                  const label = locale === "en" ? color.en : color.nl
                  const inner = (
                    <>
                      <span
                        aria-hidden
                        className={`relative block aspect-square w-full max-w-16 rounded-xl border shadow-sm ${
                          color.inHouse ? "border-emerald-500 ring-2 ring-emerald-400/70 ring-offset-2 ring-offset-white" : "border-slate-300/80"
                        }`}
                        style={swatchStyle(color)}
                      >
                        {color.inHouse ? (
                          <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white shadow">
                            <svg viewBox="0 0 20 20" className="h-3 w-3" aria-hidden>
                              <path fill="currentColor" d="M8.2 13.6 4.6 10l-1.2 1.2 4.8 4.8 9-9-1.2-1.2z" />
                            </svg>
                          </span>
                        ) : null}
                      </span>
                      <span className="mt-1.5 block truncate text-xs font-semibold text-slate-800">{label}</span>
                      {color.inHouse ? (
                        <span className="block text-[10px] font-semibold uppercase tracking-wide text-emerald-700">{t.inHouse}</span>
                      ) : (
                        <span className="block truncate text-[10px] text-slate-500">{color.anycubic}</span>
                      )}
                    </>
                  )
                  const title = `${label} (${color.anycubic})${color.translucent ? `, ${t.transl}` : ""}`
                  return (
                    <li key={color.anycubic} className="min-w-0" title={title}>
                      {pickTarget ? (
                        // Klik = naar de prijsberekening met deze kleur gekozen.
                        <a
                          href={`?resin=${group.resin}&kleur=${encodeURIComponent(color.anycubic)}#${pickTarget}`}
                          data-resin-pick=""
                          data-resin={group.resin}
                          data-kleur={color.anycubic}
                          aria-label={`${t.pick}: ${label} (${names[group.resin].name})`}
                          className="group block rounded-xl transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                        >
                          {inner}
                        </a>
                      ) : (
                        inner
                      )}
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-500">
        <li className="flex items-center gap-1.5">
          <span aria-hidden className="h-3 w-3 rounded-sm bg-emerald-500" />
          {t.legendInHouse}
        </li>
        <li>{t.legendOrder}</li>
        <li className="flex items-center gap-1.5">
          <span aria-hidden className="h-3 w-3 rounded-sm border border-slate-300" style={{ background: CHECKER }} />
          {t.legendTransl}
        </li>
        <li>{t.legendScreen}</li>
      </ul>

      {only ? (
        <Link
          href={`${localizeHref("/resin-3d-printen", locale)}#resin-kleuren`}
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
        >
          {t.allColors} <span aria-hidden>-&gt;</span>
        </Link>
      ) : null}

      <div className="mt-6 rounded-2xl border border-indigo-200/80 bg-indigo-50/60 p-6">
        <div className="flex items-start gap-3">
          <svg viewBox="0 0 24 24" aria-hidden className="mt-0.5 h-6 w-6 flex-none text-indigo-600">
            <circle cx="9" cy="12" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="15" cy="12" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeDasharray="2.5 2.5" />
            <path d="M4 20 20 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <div>
            <p className="text-base font-semibold text-slate-900">{t.monoTitle}</p>
            <p className="mt-1 text-sm leading-6 text-slate-700">{t.monoBody}</p>
          </div>
        </div>
        <ol className="mt-4 grid gap-3 md:grid-cols-3">
          {t.routes.map((r, i) => (
            <li key={r.t} className="rounded-xl border border-white/70 bg-white/80 p-4">
              <span className="text-xs font-semibold tabular-nums text-indigo-500">{String(i + 1).padStart(2, "0")}</span>
              <span className="mt-1 block font-semibold text-slate-900">{r.t}</span>
              <span className="mt-1 block text-sm leading-6 text-slate-600">{r.d}</span>
            </li>
          ))}
        </ol>
        <Link
          href={localizeHref("/3d-printen", locale)}
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
        >
          {t.fdmLink} <span aria-hidden>-&gt;</span>
        </Link>
      </div>
    </div>
  )
}
