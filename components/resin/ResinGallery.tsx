// Galerij met voorbeeldprints per resintype. Server component.
// Fabrieksfoto's (Anycubic) staan altijd zichtbaar gelabeld en krijgen de juiste bron in het schema.
import Image from "next/image"
import Link from "next/link"
import { localizeHref } from "@/lib/i18n/paths"
import { RESIN_ORDER, RESIN_PHOTOS, type ResinKey, type ResinPhoto, resinCopyByLocale } from "@/lib/resin-catalog"
import { buildImageGallerySchema, buildImageObjectSchema } from "@/lib/seo"

type Props = {
  locale: "nl" | "en"
  id: string
  pageUrl: string
  /** Enkel deze resincategorie tonen (detailpagina). */
  only?: ResinKey
}

const COPY = {
  nl: {
    title: "Voorbeeldprints per resintype",
    titleOnly: "Voorbeeldprints",
    intro:
      "Zo ziet elk resintype eruit na het printen, nog zonder verf. Deze voorbeeldfoto's zijn van Anycubic, de fabrikant van mijn printer en resin, en worden gebruikt met hun toestemming. Foto's van mijn eigen prints volgen.",
    badge: "Voorbeeld Anycubic",
    printedIn: "Geprint in",
    credit: "Foto: Anycubic, gebruikt met toestemming.",
    galleryName: "Voorbeeldprints in resin per resintype",
    galleryDesc: "Voorbeeldprints van Anycubic in ABS-like, standard, high detail en specialty resin, ongeschilderd.",
    more: "Meer over",
  },
  en: {
    title: "Example prints per resin type",
    titleOnly: "Example prints",
    intro:
      "This is how each resin type looks straight off the printer, unpainted. These example photos are by Anycubic, the maker of my printer and resin, and are used with their permission. Photos of my own prints will follow.",
    badge: "Anycubic example",
    printedIn: "Printed in",
    credit: "Photo: Anycubic, used with permission.",
    galleryName: "Example resin prints per resin type",
    galleryDesc: "Example prints by Anycubic in ABS-like, standard, high detail and specialty resin, unpainted.",
    more: "More about",
  },
} as const

const ANYCUBIC = { "@type": "Organization", name: "Anycubic", url: "https://www.anycubic.com" }
const X3D = { "@type": "Organization", name: "X3DPrints", url: "https://www.x3dprints.be" }

function photoSchema(photo: ResinPhoto, locale: "nl" | "en") {
  const owner = photo.credit === "anycubic" ? ANYCUBIC : X3D
  return buildImageObjectSchema({
    url: photo.src,
    caption: locale === "en" ? photo.captionEn : photo.captionNl,
    description: `${locale === "en" ? photo.altEn : photo.altNl} (${photo.resinProduct})`,
    inLanguage: locale === "en" ? "en-BE" : "nl-BE",
    creditText: photo.credit === "anycubic" ? "Anycubic" : "X3DPrints",
    creator: owner,
    copyrightHolder: owner,
    representativeOfPage: false,
  })
}

export default function ResinGallery({ locale, id, pageUrl, only }: Props) {
  const t = COPY[locale]
  const names = resinCopyByLocale(locale)
  const photos = RESIN_PHOTOS.filter((p) => !only || p.resin === only)
  if (!photos.length) return null

  const groups = RESIN_ORDER.map((key) => ({ key, items: photos.filter((p) => p.resin === key) })).filter((g) => g.items.length)
  const schema = buildImageGallerySchema({
    name: t.galleryName,
    description: t.galleryDesc,
    url: `${pageUrl}#${id}`,
    inLanguage: locale === "en" ? "en-BE" : "nl-BE",
    publisher: X3D,
    images: photos.map((p) => photoSchema(p, locale)),
  })

  return (
    <div>
      <h2
        id={id}
        className={
          only
            ? "scroll-mt-28 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            : "scroll-mt-28 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
        }
      >
        {only ? `${t.titleOnly}: ${names[only].name}` : t.title}
      </h2>
      <p className="mt-3 max-w-3xl text-slate-600">{t.intro}</p>

      <div className="mt-6 space-y-8">
        {groups.map((group) => (
          <section key={group.key} aria-labelledby={`${id}-${group.key}`}>
            {only ? null : (
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 id={`${id}-${group.key}`} className="text-lg font-semibold text-slate-900">
                  {names[group.key].name}
                </h3>
                {group.key === "ABS_LIKE" ? (
                  <Link
                    href={localizeHref("/materials/abs-like-resin", locale)}
                    className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    {t.more} {names[group.key].name} <span aria-hidden>-&gt;</span>
                  </Link>
                ) : null}
              </div>
            )}
            <ul className="mt-3 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {group.items.map((photo) => (
                <li key={photo.src}>
                  <figure className="group h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                    {/* Vast wit, ook in donkere modus: de foto's hebben een witte studio-achtergrond. */}
                    <div className="relative aspect-square" style={{ background: "#ffffff" }}>
                      <Image
                        src={photo.src}
                        width={photo.width}
                        height={photo.height}
                        alt={locale === "en" ? photo.altEn : photo.altNl}
                        loading="lazy"
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                        className="h-full w-full object-contain p-2 transition duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                      {photo.credit === "anycubic" ? (
                        <span className="absolute left-2 top-2 rounded-full bg-slate-900/75 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur">
                          {t.badge}
                        </span>
                      ) : null}
                    </div>
                    <figcaption className="border-t border-slate-200/70 p-3">
                      <span className="block text-sm font-semibold leading-snug text-slate-900">
                        {locale === "en" ? photo.captionEn : photo.captionNl}
                      </span>
                      <span className="mt-1 block text-xs text-slate-500">
                        {t.printedIn} {photo.resinProduct}
                      </span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-4 text-xs text-slate-500">{t.credit}</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  )
}
