"use client"

// Resin-prijsberekening: resin kiezen, grootte, aantal -> prijs + offerteknop met alle keuzes voorgevuld.
// Krijgt enkel publieke verkooptarieven binnen (geen marges). Meet resultaat en aanvraagklik apart.
import { useEffect, useMemo, useRef, useState } from "react"
import { ArrowRight, Check, Minus, Plus } from "lucide-react"
import { trackEvent } from "@/lib/analytics"
import { localizeHref } from "@/lib/i18n/paths"
import { RESIN_SIZE_PRESETS, resinOrderTotal, type ResinPresetId } from "@/lib/resin-public"

export type ResinCalcOption = {
  key: string
  name: string
  tagline: string
  rate: number
  rateIsFrom: boolean
}

type Props = {
  locale: "nl" | "en"
  options: ResinCalcOption[]
  setupEur: number
  /** Bron voor de meting en het contactformulier, bv. "resin_calculator_pricing". */
  source: string
  defaultKey?: string
}

const COPY = {
  nl: {
    resin: "1. Welke resin?",
    size: "2. Hoe groot?",
    custom: "Eigen volume",
    customHint: "cm³ uit je slicer",
    volumeLabel: "Volume per stuk (cm³)",
    qty: "3. Hoeveel stuks?",
    less: "Eén minder",
    more: "Eén meer",
    perCm3: "/ cm³",
    from: "vanaf",
    total: "Jouw prijs",
    perPiece: (v: string) => `${v} per stuk`,
    pieces: (n: number) => (n === 1 ? "1 stuk" : `${n} stuks`),
    included: ["Bestand persoonlijk nagekeken", "Printen, wassen en uitharden", "Supports weg en controle"],
    extra: "Zonder verzending, afhalen in Herzele is gratis. Btw niet toegepast (kleineondernemersregeling).",
    cta: "Vraag deze prijs aan",
    quoteIntro: "Resinprijs via de prijsberekening",
    series: "Meer dan 10 stuks? Dan maak ik een scherpe prijs op maat.",
  },
  en: {
    resin: "1. Which resin?",
    size: "2. How big?",
    custom: "Own volume",
    customHint: "cm³ from your slicer",
    volumeLabel: "Volume per piece (cm³)",
    qty: "3. How many?",
    less: "One less",
    more: "One more",
    perCm3: "/ cm³",
    from: "from",
    total: "Your price",
    perPiece: (v: string) => `${v} per piece`,
    pieces: (n: number) => (n === 1 ? "1 piece" : `${n} pieces`),
    included: ["File checked personally", "Printing, washing and curing", "Supports removed and checked"],
    extra: "Excluding shipping, pickup in Herzele is free. VAT not applied (Belgian small business scheme).",
    cta: "Request this price",
    quoteIntro: "Resin price from the price calculator",
    series: "More than 10 pieces? I will make you a sharp custom price.",
  },
} as const

function tile(active: boolean) {
  return [
    "flex w-full flex-col items-start rounded-2xl border p-4 text-left transition",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300",
    active
      ? "border-emerald-300/80 bg-emerald-300/10 shadow-[0_0_0_1px_rgba(110,231,183,0.4)]"
      : "border-slate-700/80 bg-slate-900/60 hover:border-slate-500",
  ].join(" ")
}

export default function ResinPriceCalculator({ locale, options, setupEur, source, defaultKey }: Props) {
  const t = COPY[locale]
  const euro = useMemo(
    () => new Intl.NumberFormat(locale === "en" ? "en-BE" : "nl-BE", { style: "currency", currency: "EUR", minimumFractionDigits: 0, maximumFractionDigits: 2 }),
    [locale],
  )
  const euro2 = useMemo(
    () => new Intl.NumberFormat(locale === "en" ? "en-BE" : "nl-BE", { style: "currency", currency: "EUR", minimumFractionDigits: 2 }),
    [locale],
  )
  const [key, setKey] = useState(defaultKey ?? options[0]?.key ?? "")
  const [preset, setPreset] = useState<ResinPresetId>("mini")
  const [customVolume, setCustomVolume] = useState(10)
  const [quantity, setQuantity] = useState(1)

  const option = options.find((o) => o.key === key) ?? options[0]
  const presetInfo = RESIN_SIZE_PRESETS.find((p) => p.id === preset)
  const volume = preset === "custom" ? Math.max(0.1, customVolume) : presetInfo?.volumeCm3 ?? 3
  const total = option ? resinOrderTotal(volume, quantity, option.rate, setupEur) : 0
  const perPiece = quantity > 1 ? Math.ceil((total / quantity) * 100) / 100 : total

  // Meting: één "resultaat" zodra iemand iets aanpast, apart van de aanvraagklik.
  const interacted = useRef(false)
  const touch = () => {
    if (interacted.current) return
    interacted.current = true
    trackEvent({ action: "resin_calc_result", category: "resin_calculator", label: source })
  }

  // Mobiele balk: zichtbaar zolang de berekening in beeld is maar de resultaatkaart nog niet.
  // (sticky werkt niet op deze site: body heeft overflow-x hidden.)
  const wrapRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const [wrapInView, setWrapInView] = useState(false)
  const [cardInView, setCardInView] = useState(false)
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === wrapRef.current) setWrapInView(e.isIntersecting)
        if (e.target === cardRef.current) setCardInView(e.isIntersecting)
      }
    })
    if (wrapRef.current) io.observe(wrapRef.current)
    if (cardRef.current) io.observe(cardRef.current)
    return () => io.disconnect()
  }, [])
  const showBar = wrapInView && !cardInView

  const sizeLabel = preset === "custom" ? `${volume} cm³` : `${locale === "en" ? presetInfo?.en : presetInfo?.nl} (${presetInfo?.volumeCm3} cm³)`
  const quote = [t.quoteIntro, option?.name, sizeLabel, t.pieces(quantity), euro.format(total)].filter(Boolean).join(" | ")
  const params = new URLSearchParams({ material: option?.name ?? "Resin", quote, quantity: String(quantity), source })
  const contactHref = localizeHref(`/contact?${params.toString()}`, locale)

  return (
    <div ref={wrapRef} className="rounded-[2rem] border border-slate-700/70 bg-slate-950/80 p-5 text-slate-100 shadow-[0_30px_80px_rgba(2,6,23,0.35)] sm:p-8">
      {/* Mobiel: flex-kolom zodat de resultaatkaart onderaan het scherm kan plakken; desktop: twee kolommen. */}
      <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[1.35fr_0.9fr]">
        <div className="space-y-7">
          <fieldset>
            <legend className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-400">{t.resin}</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {options.map((o) => (
                <button
                  key={o.key}
                  type="button"
                  aria-pressed={key === o.key}
                  onClick={() => {
                    setKey(o.key)
                    touch()
                  }}
                  className={tile(key === o.key)}
                >
                  <span className="flex w-full items-baseline justify-between gap-2">
                    <span className="font-semibold text-white">{o.name}</span>
                    <span className="text-sm tabular-nums text-emerald-300">
                      {o.rateIsFrom ? `${t.from} ` : ""}
                      {euro2.format(o.rate)} {t.perCm3}
                    </span>
                  </span>
                  <span className="mt-1 text-sm text-slate-300">{o.tagline}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-400">{t.size}</legend>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {RESIN_SIZE_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={preset === p.id}
                  onClick={() => {
                    setPreset(p.id)
                    touch()
                  }}
                  className={tile(preset === p.id)}
                >
                  <span className="font-semibold text-white">{locale === "en" ? p.en : p.nl}</span>
                  <span className="mt-1 text-xs text-slate-300">{locale === "en" ? p.hintEn : p.hintNl}</span>
                </button>
              ))}
              <button
                type="button"
                aria-pressed={preset === "custom"}
                onClick={() => {
                  setPreset("custom")
                  touch()
                }}
                className={tile(preset === "custom")}
              >
                <span className="font-semibold text-white">{t.custom}</span>
                <span className="mt-1 text-xs text-slate-300">{t.customHint}</span>
              </button>
            </div>
            {preset === "custom" ? (
              <label className="mt-4 block text-sm font-medium text-slate-200">
                {t.volumeLabel}
                <input
                  type="number"
                  inputMode="decimal"
                  min={0.1}
                  max={5000}
                  step={0.1}
                  value={customVolume}
                  onChange={(e) => {
                    setCustomVolume(Number(e.target.value) || 0)
                    touch()
                  }}
                  className="mt-2 block h-11 w-40 rounded-xl border border-slate-700 bg-slate-900 px-3 font-mono text-base font-semibold tabular-nums text-white focus:border-emerald-300 focus:outline-none"
                />
              </label>
            ) : null}
          </fieldset>

          <fieldset>
            <legend className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-400">{t.qty}</legend>
            <div className="mt-3 inline-flex items-center rounded-xl border border-slate-700 bg-slate-900">
              <button
                type="button"
                aria-label={t.less}
                onClick={() => {
                  setQuantity((q) => Math.max(1, q - 1))
                  touch()
                }}
                className="grid h-11 w-11 place-items-center rounded-l-xl text-slate-200 transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300"
              >
                <Minus aria-hidden className="h-4 w-4" />
              </button>
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={999}
                aria-label={t.qty}
                value={quantity}
                onChange={(e) => {
                  setQuantity(Math.min(999, Math.max(1, Math.round(Number(e.target.value) || 1))))
                  touch()
                }}
                className="h-11 w-16 border-x border-slate-700 bg-transparent text-center font-mono text-base font-semibold tabular-nums text-white focus:outline-none"
              />
              <button
                type="button"
                aria-label={t.more}
                onClick={() => {
                  setQuantity((q) => Math.min(999, q + 1))
                  touch()
                }}
                className="grid h-11 w-11 place-items-center rounded-r-xl text-slate-200 transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300"
              >
                <Plus aria-hidden className="h-4 w-4" />
              </button>
            </div>
          </fieldset>
        </div>

        {/* Resultaat: bedrag, inbegrepen en offerteknop altijd samen; op mobiel blijft de kaart onderaan in beeld. */}
        <div ref={cardRef} className="lg:sticky lg:top-28 lg:self-start">
          <div
            aria-live="polite"
            className="rounded-3xl border border-emerald-300/70 bg-[linear-gradient(160deg,rgba(16,185,129,0.22),rgba(15,23,42,0.96)_55%)] p-4 shadow-[0_24px_60px_rgba(16,185,129,0.18)] backdrop-blur sm:p-6"
          >
            {/* Mobiel: bedrag en knop naast elkaar, compact. */}
            <div className="flex items-center justify-between gap-3 sm:hidden">
              <div className="min-w-0">
                <p className="truncate text-xs text-slate-300">
                  {option?.name} · {t.pieces(quantity)}
                </p>
                <p className="text-3xl font-bold tracking-tight text-white tabular-nums">{euro.format(total)}</p>
              </div>
              <a
                href={contactHref}
                onClick={() => trackEvent({ action: "resin_calc_quote_click", category: "resin_calculator", label: `${source}:${option?.key}:${preset}:${quantity}` })}
                className="inline-flex flex-none items-center gap-1.5 rounded-xl bg-emerald-300 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
              >
                {t.cta}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-2 text-[11px] leading-4 text-slate-300 sm:hidden">{t.included.join(" · ")}</p>

            <div className="hidden sm:block">
            <p className="text-sm font-semibold text-emerald-300">{t.total}</p>
            <p className="mt-1 text-sm text-slate-300">
              {option?.name} · {sizeLabel} · {t.pieces(quantity)}
            </p>
            <p className="mt-3 text-5xl font-bold tracking-tight text-white tabular-nums">{euro.format(total)}</p>
            {quantity > 1 ? <p className="mt-1 text-sm text-slate-300">{t.perPiece(euro.format(perPiece))}</p> : null}
            <ul className="mt-4 space-y-1.5 text-sm text-slate-200">
              {t.included.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check aria-hidden className="h-4 w-4 flex-none text-emerald-300" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={contactHref}
              onClick={() => trackEvent({ action: "resin_calc_quote_click", category: "resin_calculator", label: `${source}:${option?.key}:${preset}:${quantity}` })}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-300 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
            >
              {t.cta}
              <ArrowRight aria-hidden className="h-4 w-4" />
            </a>
            <p className="mt-3 text-xs leading-5 text-slate-400">{t.extra}</p>
            </div>
            {quantity >= 10 ? <p className="mt-2 text-xs text-emerald-200">{t.series}</p> : null}
          </div>
        </div>
      </div>

      {/* Vaste mobiele balk: bedrag en offerteknop altijd binnen bereik tijdens het kiezen. */}
      <div
        aria-hidden={!showBar}
        className={`fixed inset-x-3 bottom-[4.5rem] z-40 transition duration-200 motion-reduce:transition-none sm:hidden ${
          showBar ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-300/70 bg-slate-950/95 p-3 shadow-[0_18px_40px_rgba(2,6,23,0.5)] backdrop-blur">
          <div className="min-w-0">
            <p className="truncate text-[11px] text-slate-300">
              {option?.name} · {t.pieces(quantity)}
            </p>
            <p className="text-2xl font-bold tracking-tight text-white tabular-nums">{euro.format(total)}</p>
          </div>
          <a
            href={contactHref}
            tabIndex={showBar ? 0 : -1}
            onClick={() => trackEvent({ action: "resin_calc_quote_click", category: "resin_calculator", label: `${source}:bar:${option?.key}:${preset}:${quantity}` })}
            className="inline-flex flex-none items-center gap-1.5 rounded-xl bg-emerald-300 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
          >
            {t.cta}
            <ArrowRight aria-hidden className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  )
}
