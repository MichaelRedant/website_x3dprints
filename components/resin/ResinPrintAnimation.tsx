// MSLA-resinprinter als animatie: de printplaat trekt een print laag per laag uit de hars
// (met de korte "peel"-beweging per laag en een UV-flits eronder), laat afdruppen en zakt terug.
// Pure SVG + CSS, geen JavaScript. Zelfde lijnstijl als components/FilamentHeroVisual.tsx.
// prefers-reduced-motion: de globale regel in app/globals.css zet alle animaties stil.

type Props = {
  locale: "nl" | "en"
  className?: string
}

const CYCLE_S = 11
const STEPS = 8
const STEP_PX = 9 // totale lift = 72
const RISE_START = 4
const STEP_PCT = 5
const DOWN_PX = 10 // onderaan zakt de plaat tot de print half in de hars hangt
const LIQUID_Y = 158 // hoogte van het harsoppervlak

function pct(n: number) {
  return `${Math.round(n * 100) / 100}%`
}

/** Keyframes voor de printplaat: trapsgewijs omhoog met peel per laag, boven wachten, vloeiend terug. */
function plateKeyframes(): string {
  const frames: string[] = [`0%, ${pct(RISE_START)} { transform: translateY(${DOWN_PX}px); }`]
  for (let k = 0; k < STEPS; k += 1) {
    const s = RISE_START + k * STEP_PCT
    const base = DOWN_PX - STEP_PX * k
    const next = DOWN_PX - STEP_PX * (k + 1)
    frames.push(`${pct(s + 0.6)} { transform: translateY(${base}px); animation-timing-function: cubic-bezier(.3,0,.2,1); }`)
    frames.push(`${pct(s + 2)} { transform: translateY(${next - 5}px); animation-timing-function: cubic-bezier(.4,0,.2,1); }`)
    frames.push(`${pct(s + 3.4)} { transform: translateY(${next}px); }`)
    frames.push(`${pct(s + STEP_PCT)} { transform: translateY(${next}px); }`)
  }
  const top = DOWN_PX - STEP_PX * STEPS
  frames.push(`56% { transform: translateY(${top}px); animation-timing-function: cubic-bezier(.65,0,.35,1); }`)
  frames.push(`90%, 100% { transform: translateY(${DOWN_PX}px); }`)
  return `@keyframes resin-anim-plate { ${frames.join(" ")} }`
}

/** UV-flits onder de bak: kort oplichten bij elke laag. */
function uvKeyframes(): string {
  const frames: string[] = ["0% { opacity: .15; }"]
  for (let k = 0; k < STEPS; k += 1) {
    const s = RISE_START + k * STEP_PCT
    frames.push(`${pct(s + 3.4)} { opacity: .15; }`)
    frames.push(`${pct(s + 3.9)} { opacity: .95; }`)
    frames.push(`${pct(s + 4.8)} { opacity: .15; }`)
  }
  frames.push("100% { opacity: .15; }")
  return `@keyframes resin-anim-uv { ${frames.join(" ")} }`
}

const CSS = `
${plateKeyframes()}
${uvKeyframes()}
@keyframes resin-anim-drip {
  0%, 46% { transform: translateY(0); opacity: 0; }
  48% { opacity: .9; }
  56% { transform: translateY(36px); opacity: .9; }
  57%, 100% { transform: translateY(36px); opacity: 0; }
}
@keyframes resin-anim-ripple {
  0%, 55% { transform: scaleX(.2); opacity: 0; }
  57% { opacity: .8; }
  64%, 100% { transform: scaleX(1); opacity: 0; }
}
@keyframes resin-anim-surface {
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(-12px); }
}
.resin-anim-plate { animation: resin-anim-plate ${CYCLE_S}s linear infinite; }
.resin-anim-uv { animation: resin-anim-uv ${CYCLE_S}s linear infinite; }
.resin-anim-drip { animation: resin-anim-drip ${CYCLE_S}s ease-in infinite; transform-box: fill-box; }
.resin-anim-drip-2 { animation-delay: .35s; }
.resin-anim-ripple { animation: resin-anim-ripple ${CYCLE_S}s ease-out infinite; transform-box: fill-box; transform-origin: 50% 50%; }
.resin-anim-ripple-2 { animation-delay: .35s; }
.resin-anim-surface { animation: resin-anim-surface 6s ease-in-out infinite; }
`

const COPY = {
  nl: {
    title: "Animatie van een resinprinter",
    desc: "De printplaat trekt een print laag per laag uit de vloeibare hars, telkens na een korte UV-belichting van onderen. Boven druppelt de overtollige hars af, daarna zakt de plaat terug in de bak.",
    caption: "Zo ontstaat een resinprint: ondersteboven, laag per laag uit de hars getrokken.",
  },
  en: {
    title: "Animation of a resin printer",
    desc: "The build plate pulls a print out of the liquid resin layer by layer, each time after a short UV exposure from below. At the top the excess resin drips off, then the plate lowers back into the vat.",
    caption: "How a resin print is made: upside down, pulled out of the resin layer by layer.",
  },
} as const

// Upside-down toren (miniatuur) onder de printplaat. Coördinaten in viewBox 320 × 240.
const MODEL_RECTS: Array<[number, number, number, number]> = [
  [130, 112, 60, 8], // sokkel tegen de plaat
  [139, 120, 42, 46], // romp
  [135, 164, 50, 6], // rand
  [135, 170, 12, 12], // kantelen (hangen onderaan)
  [154, 170, 12, 12],
  [173, 170, 12, 12],
]

export default function ResinPrintAnimation({ locale, className }: Props) {
  const t = COPY[locale]
  const frame = "fill-white/35 stroke-indigo-200/70 dark:fill-slate-900/55 dark:stroke-cyan-200/45"
  const frameSoft = "fill-white/55 stroke-indigo-200/60 dark:fill-slate-900/70 dark:stroke-cyan-200/50"

  return (
    <figure className={className}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/60 p-4 shadow-xl shadow-indigo-500/10 backdrop-blur dark:border-slate-700/60 dark:bg-slate-900/50">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_100%,rgba(129,140,248,0.22),transparent_65%)]"
        />
        <svg viewBox="0 0 320 240" role="img" aria-labelledby="resin-anim-title resin-anim-desc" className="filament-hero-visual relative h-auto w-full">
          <title id="resin-anim-title">{t.title}</title>
          <desc id="resin-anim-desc">{t.desc}</desc>
          <defs>
            <linearGradient id="resin-anim-model" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c7d2fe" />
              <stop offset="60%" stopColor="#8b93a7" />
              <stop offset="100%" stopColor="#5d6672" />
            </linearGradient>
            <linearGradient id="resin-anim-liquid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a5b4fc" stopOpacity=".55" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity=".65" />
            </linearGradient>
            <radialGradient id="resin-anim-uvglow" cx="50%" cy="0%" r="70%">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity=".95" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
            </radialGradient>
            <pattern id="resin-anim-layers" width="6" height="3" patternUnits="userSpaceOnUse">
              <path d="M0 2.6H6" stroke="rgba(15,23,42,0.16)" strokeWidth="0.6" />
            </pattern>
            <clipPath id="resin-anim-clip">
              {MODEL_RECTS.map(([x, y, w, h]) => (
                <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={1.5} />
              ))}
            </clipPath>
            <clipPath id="resin-anim-vatclip">
              <rect x={74} y={152} width={172} height={44} rx={6} />
            </clipPath>
          </defs>

          {/* schaduw */}
          <ellipse cx={160} cy={222} rx={110} ry={10} className="fill-indigo-200/25 dark:fill-cyan-200/10" />

          {/* behuizing: voet en Z-as */}
          <rect x={50} y={196} width={220} height={20} rx={8} className={frame} strokeWidth={3} />
          <rect x={262} y={22} width={12} height={176} rx={5} className={frameSoft} strokeWidth={2.5} />
          <rect x={256} y={16} width={24} height={10} rx={4} className={frame} strokeWidth={2.5} />

          {/* UV-licht onder de bak */}
          <rect x={86} y={199} width={148} height={5} rx={2.5} className="fill-indigo-300/50 dark:fill-cyan-300/30" />
          <g className="resin-anim-uv">
            <ellipse cx={160} cy={198} rx={78} ry={14} fill="url(#resin-anim-uvglow)" />
          </g>

          {/* printplaat + model (bewegen samen) */}
          <g className="resin-anim-plate">
            <rect x={196} y={102} width={70} height={7} rx={3} className={frameSoft} strokeWidth={2} />
            <rect x={110} y={100} width={100} height={12} rx={4} className={frame} strokeWidth={3} />
            <g clipPath="url(#resin-anim-clip)">
              <rect x={128} y={110} width={64} height={74} fill="url(#resin-anim-model)" />
              <rect x={128} y={110} width={64} height={74} fill="url(#resin-anim-layers)" />
              <rect x={128} y={110} width={10} height={74} fill="rgba(255,255,255,0.35)" />
            </g>
            {/* druppels aan de kantelen */}
            <circle cx={141} cy={184} r={2.2} className="resin-anim-drip fill-indigo-400/90 dark:fill-cyan-300/80" />
            <circle cx={179} cy={184} r={1.8} className="resin-anim-drip resin-anim-drip-2 fill-indigo-400/90 dark:fill-cyan-300/80" />
          </g>

          {/* hars in de bak, vóór het model: het ondergedompelde deel kleurt mee */}
          <g clipPath="url(#resin-anim-vatclip)">
            <rect x={74} y={LIQUID_Y} width={172} height={196 - LIQUID_Y} fill="url(#resin-anim-liquid)" />
            <g className="resin-anim-surface">
              <path
                d={`M60 ${LIQUID_Y} Q 72 ${LIQUID_Y - 2} 84 ${LIQUID_Y} T 108 ${LIQUID_Y} T 132 ${LIQUID_Y} T 156 ${LIQUID_Y} T 180 ${LIQUID_Y} T 204 ${LIQUID_Y} T 228 ${LIQUID_Y} T 252 ${LIQUID_Y} T 276 ${LIQUID_Y}`}
                fill="none"
                stroke="rgba(255,255,255,0.75)"
                strokeWidth={1.4}
              />
            </g>
          </g>
          {/* rimpels waar de druppels landen */}
          <ellipse cx={141} cy={LIQUID_Y + 0.5} rx={7} ry={1.6} fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth={0.8} className="resin-anim-ripple" />
          <ellipse cx={179} cy={LIQUID_Y + 0.5} rx={6} ry={1.4} fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth={0.8} className="resin-anim-ripple resin-anim-ripple-2" />

          {/* bak */}
          <rect x={72} y={148} width={176} height={50} rx={8} fill="none" className="stroke-indigo-300/80 dark:stroke-cyan-200/55" strokeWidth={3} />
          <rect x={66} y={144} width={188} height={8} rx={4} className={frame} strokeWidth={2.5} />
        </svg>
      </div>
      <figcaption className="mt-3 text-xs text-slate-500">{t.caption}</figcaption>
    </figure>
  )
}
