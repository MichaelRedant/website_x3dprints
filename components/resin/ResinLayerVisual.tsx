// Server component, geen JS in de browser.
// Uitvergrote doorsnede van dezelfde bolle rand (straal 1,6 mm), geprint met lagen van
// 0,16 mm (FDM, standaardprofiel) en 0,05 mm (resin). Verhoudingen kloppen onderling.

type Props = {
  locale: "nl" | "en"
  className?: string
}

const UNIT_PER_MM = 100 // 1 svg-eenheid = 0,01 mm
const RADIUS = 1.6 * UNIT_PER_MM
const PANEL_W = 230
const PANEL_H = 200
const BASE_Y = 220 // onder de labels: top van de rand op y = 60
const ORIGIN_X = 24

function stairPath(layerMm: number): string {
  const h = layerMm * UNIT_PER_MM
  const layers = Math.ceil(RADIUS / h)
  let d = `M ${ORIGIN_X} ${BASE_Y}`
  let x = ORIGIN_X + RADIUS
  d += ` L ${x.toFixed(2)} ${BASE_Y}`
  for (let i = 0; i < layers; i += 1) {
    const top = Math.min((i + 1) * h, RADIUS)
    // Breedte van de laag = profielbreedte halverwege de laag (zoals een slicer de contour neemt).
    const mid = Math.min(i * h + h / 2, RADIUS)
    const width = Math.sqrt(Math.max(RADIUS * RADIUS - mid * mid, 0))
    const nx = ORIGIN_X + width
    d += ` L ${nx.toFixed(2)} ${(BASE_Y - i * h).toFixed(2)} L ${nx.toFixed(2)} ${(BASE_Y - top).toFixed(2)}`
    x = nx
  }
  d += ` L ${ORIGIN_X} ${(BASE_Y - RADIUS).toFixed(2)} Z`
  return d
}

function idealArc(): string {
  return `M ${ORIGIN_X + RADIUS} ${BASE_Y} A ${RADIUS} ${RADIUS} 0 0 0 ${ORIGIN_X} ${BASE_Y - RADIUS}`
}

const COPY = {
  nl: {
    title: "Laaglijnen op dezelfde bolle rand, sterk uitvergroot",
    desc: "Links FDM met lagen van 0,16 mm: duidelijke trapjes. Rechts resin met lagen van 0,05 mm: een bijna gladde rand.",
    fdm: "FDM",
    resin: "Resin",
    fdmLayer: "laag 0,16 mm",
    resinLayer: "laag 0,05 mm",
    ideal: "ontwerp",
    scale: "Doorsnede van een rand met straal 1,6 mm. Verhoudingen op schaal.",
  },
  en: {
    title: "Layer lines on the same curved edge, heavily magnified",
    desc: "Left FDM with 0.16 mm layers: clear steps. Right resin with 0.05 mm layers: an almost smooth edge.",
    fdm: "FDM",
    resin: "Resin",
    fdmLayer: "0.16 mm layer",
    resinLayer: "0.05 mm layer",
    ideal: "design",
    scale: "Cross-section of an edge with a 1.6 mm radius. Proportions to scale.",
  },
} as const

export default function ResinLayerVisual({ locale, className }: Props) {
  const t = COPY[locale]
  const fdm = stairPath(0.16)
  const resin = stairPath(0.05)
  const arc = idealArc()

  return (
    <figure className={className}>
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/60 p-5 shadow-xl shadow-indigo-500/10 backdrop-blur sm:p-6 dark:border-slate-700/60 dark:bg-slate-900/50">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_80%_0%,rgba(129,140,248,0.18),transparent_60%),radial-gradient(60%_50%_at_0%_100%,rgba(16,185,129,0.12),transparent_60%)]"
        />
        <svg
          viewBox={`0 0 ${PANEL_W * 2 + 20} ${PANEL_H + 34}`}
          role="img"
          aria-labelledby="resin-layer-title resin-layer-desc"
          className="relative h-auto w-full"
        >
          <title id="resin-layer-title">{t.title}</title>
          <desc id="resin-layer-desc">{t.desc}</desc>
          <defs>
            <linearGradient id="resin-fill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c7d2fe" />
              <stop offset="55%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
            <linearGradient id="fdm-fill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <pattern id="resin-grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M10 0H0V10" fill="none" stroke="rgba(148,163,184,0.10)" strokeWidth="0.6" />
            </pattern>
          </defs>

          {[0, 1].map((panel) => {
            const isResin = panel === 1
            return (
              <g key={panel} transform={`translate(${panel * (PANEL_W + 20)} 0)`}>
                <rect x="0" y="0" width={PANEL_W} height={PANEL_H + 34} rx="14" className="fill-white/70 stroke-indigo-200/70 dark:fill-slate-900/60 dark:stroke-cyan-200/30" />
                <rect x="0" y="0" width={PANEL_W} height={PANEL_H + 34} rx="14" fill="url(#resin-grid)" />
                <path d={isResin ? resin : fdm} fill={isResin ? "url(#resin-fill)" : "url(#fdm-fill)"} opacity={0.95} />
                <path d={arc} fill="none" stroke={isResin ? "#0891b2" : "#e11d48"} strokeWidth="1.2" strokeDasharray="4 3" />
                <text x="16" y="24" fontSize="15" fontWeight="700" letterSpacing="0.5" className="fill-slate-900 dark:fill-white">
                  {isResin ? t.resin : t.fdm}
                </text>
                <text x="16" y="42" fontSize="11" className="fill-slate-500 dark:fill-slate-400">
                  {isResin ? t.resinLayer : t.fdmLayer}
                </text>
                <g transform={`translate(${PANEL_W - 78} 22)`}>
                  <line x1="0" y1="0" x2="14" y2="0" stroke={isResin ? "#0891b2" : "#e11d48"} strokeWidth="1.2" strokeDasharray="4 3" />
                  <text x="20" y="4" fontSize="10" className="fill-slate-500 dark:fill-slate-300">
                    {t.ideal}
                  </text>
                </g>
                <line x1={ORIGIN_X - 6} y1={BASE_Y} x2={ORIGIN_X + RADIUS + 16} y2={BASE_Y} className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="1" />
              </g>
            )
          })}
        </svg>
      </div>
      <figcaption className="mt-3 text-xs text-slate-500">{t.scale}</figcaption>
    </figure>
  )
}
