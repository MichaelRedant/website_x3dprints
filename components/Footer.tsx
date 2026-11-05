"use client"

import Link from "next/link"
import Image from "next/image"
import Container from "./Container"
import FooterLocationFinder from "./FooterLocationFinder"
import CookieSettingsButton from "./CookieSettingsButton"
import { useLocale } from "./LocaleProvider"
import { localizeHref } from "@/lib/i18n/paths"
import { SOCIAL_PROFILES } from "@/lib/social-profiles"

const googleReviewLink = "https://g.page/r/CSpxVPgHhTzZEAE/review"

const COPY = {
  nl: {
    cta: {
      title: "Klaar om te printen?",
      body: "Stuur je STL/STEP en ontvang snel een transparante offerte.",
      button: "Offerte aanvragen",
    },
    brand: {
      description:
        "3D-printstudio uit Herzele (regio Gent). Prototypes en zowel kleine als grotere series met nette afwerking. Onderdeel van Xinudesign.",
    },
    contact: {
      title: "Contact",
      location: "Herzele, Oost-Vlaanderen",
      review: "Deel je Google review",
    },
    links: {
      title: "Links",
      items: [
        { label: "Services", href: "/services" },
        { label: "3D printen", href: "/3d-printen" },
        { label: "Resin 3D printen", href: "/resin-3d-printen" },
        { label: "Materialen", href: "/materials" },
        { label: "Organizers", href: "/organizers" },
        { label: "Portfolio", href: "/portfolio" },
        { label: "Segmenten", href: "/segments" },
        { label: "Cases", href: "/cases" },
        { label: "Blog & kennisbank", href: "/blog" },
        { label: "3D modelleren", href: "/3d-modelleren" },
        { label: "3D modellen vinden", href: "/3d-modellen-vinden" },
        { label: "Duurzaamheid", href: "/sustainability" },
        { label: "Over ons", href: "/about" },
        { label: "Prijzen", href: "/pricing" },
        { label: "FAQ", href: "/faq" },
        { label: "Privacybeleid", href: "/privacy" },
        { label: "Algemene voorwaarden", href: "/algemene-voorwaarden" },
        { label: "Retour & herroepingsrecht", href: "/retour-herroepingsrecht" },
        { label: "Cookiebeleid", href: "/cookies" },
        { label: "Sitemap", href: "/sitemap.xml", external: true },
      ],
    },
    local: {
      title: "Lokale pagina's",
      body: "Vind je stad zonder lange lijsten. Zoek en filter per letter.",
    },
    copyright: "Alle rechten voorbehouden.",
    pixapop: {
      title: "Pixapop-partner",
      body: "Gebrouwen door je favoriete Pixapop-partner in crime (extra koffie inbegrepen).",
    },
  },
  en: {
    cta: {
      title: "Ready to print?",
      body: "Send your STL/STEP and get a clear quote fast.",
      button: "Request a quote",
    },
    brand: {
      description:
        "3D printing studio in Herzele (Ghent region). Prototypes and small to large batches with clean finish. Part of Xinudesign.",
    },
    contact: {
      title: "Contact",
      location: "Herzele, East Flanders",
      review: "Share your Google review",
    },
    links: {
      title: "Links",
      items: [
        { label: "Services", href: "/services" },
        { label: "3D printing", href: "/3d-printen" },
        { label: "Resin 3D printing", href: "/resin-3d-printen" },
        { label: "Materials", href: "/materials" },
        { label: "Organizers", href: "/organizers/modugrid" },
        { label: "Portfolio", href: "/portfolio" },
        { label: "Segments", href: "/segments" },
        { label: "Cases", href: "/cases" },
        { label: "Blog & knowledge base", href: "/blog" },
        { label: "3D modeling", href: "/3d-modelleren" },
        { label: "Find 3D models", href: "/en/3d-modellen-vinden" },
        { label: "Sustainability", href: "/sustainability" },
        { label: "About", href: "/about" },
        { label: "Pricing", href: "/pricing" },
        { label: "FAQ", href: "/faq" },
        { label: "Privacy policy", href: "/privacy" },
        { label: "Terms and conditions", href: "/algemene-voorwaarden" },
        { label: "Returns & withdrawal", href: "/retour-herroepingsrecht" },
        { label: "Cookie policy", href: "/cookies" },
        { label: "Sitemap", href: "/sitemap.xml", external: true },
      ],
    },
    local: {
      title: "Local pages",
      body: "Find your city without long lists. Search and filter by letter.",
    },
    copyright: "All rights reserved.",
    pixapop: {
      title: "Pixapop partner",
      body: "Brewed by your favorite Pixapop partner in crime (extra coffee included).",
    },
  },
}

function SocialIcon({ type, className }: { type: string; className?: string }) {
  if (type === "pinterest") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className={className}>
        <path
          fill="currentColor"
          d="M12 2a10 10 0 0 0-3.64 19.31c-.09-1.64-.02-3.61.41-5.46l1.29-5.46s-.32-.66-.32-1.63c0-1.53.88-2.67 1.99-2.67.94 0 1.39.7 1.39 1.55 0 .94-.6 2.35-.91 3.66-.26 1.09.55 1.98 1.62 1.98 1.94 0 3.44-2.05 3.44-5.01 0-2.62-1.88-4.45-4.57-4.45-3.11 0-4.94 2.33-4.94 4.75 0 .94.36 1.95.82 2.5.09.11.1.2.08.31l-.3 1.23c-.05.2-.16.24-.37.15-1.39-.65-2.26-2.68-2.26-4.31 0-3.51 2.55-6.73 7.35-6.73 3.86 0 6.86 2.75 6.86 6.42 0 3.83-2.42 6.92-5.77 6.92-1.13 0-2.19-.59-2.55-1.28l-.69 2.64c-.25.97-.93 2.18-1.39 2.92.99.31 2.04.48 3.13.48A10 10 0 0 0 12 2Z"
        />
      </svg>
    )
  }
  if (type === "youtube") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className={className}>
        <path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
      </svg>
    )
  }
  if (type === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className={className}>
        <path fill="currentColor" d="M24 12a12 12 0 1 0-13.88 11.85v-8.39H7.08V12h3.04V9.36c0-3 1.79-4.66 4.53-4.66 1.31 0 2.69.23 2.69.23v2.96h-1.51c-1.49 0-1.95.92-1.95 1.87V12h3.32l-.53 3.46h-2.79v8.39A12 12 0 0 0 24 12Z" />
      </svg>
    )
  }
  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className={className}>
        <path
          fill="currentColor"
          d="M4.98 3.5A2.49 2.49 0 1 1 5 8.48 2.49 2.49 0 0 1 4.98 3.5zM3.5 9h3v11h-3zM9 9h2.87v1.5h.04c.4-.75 1.39-1.54 2.86-1.54 3.06 0 3.63 2 3.63 4.63V20H15v-4.7c0-1.12-.02-2.56-1.56-2.56-1.56 0-1.8 1.22-1.8 2.48V20H9z"
        />
      </svg>
    )
  }
  if (type === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className={className}>
        <path
          fill="currentColor"
          d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.9.3 2.3.5.6.2 1 .5 1.5 1s.7.9 1 1.5c.2.4.4 1.1.5 2.3.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.9-.5 2.3-.2.6-.5 1-1 1.5s-.9.7-1.5 1c-.4.2-1.1.4-2.3.5-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.9-.3-2.3-.5-.6-.2-1-.5-1.5-1s-.7-.9-1-1.5c-.2-.4-.4-1.1-.5-2.3C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.9.5-2.3.2-.6.5-1 1-1.5s.9-.7 1.5-1c.4-.2 1.1-.4 2.3-.5C8.4 2.2 8.8 2.2 12 2.2m0 1.8c-3.2 0-3.5 0-4.7.1-1.1.1-1.7.3-2 .4-.5.2-.8.4-1.2.8-.4.4-.6.7-.8 1.2-.1.3-.3.9-.4 2-.1 1.2-.1 1.5-.1 4.7s0 3.5.1 4.7c.1 1.1.3 1.7.4 2 .2.5.4.8.8 1.2.4.4.7.6 1.2.8.3.1.9.3 2 .4 1.2.1 1.5.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.3 2-.4.5-.2.8-.4 1.2-.8.4-.4.6-.7.8-1.2.1-.3.3-.9.4-2 .1-1.2.1-1.5.1-4.7s0-3.5-.1-4.7c-.1-1.1-.3-1.7-.4-2-.2-.5-.4-.8-.8-1.2-.4-.4-.7-.6-1.2-.8-.3-.1-.9-.3-2-.4-1.2-.1-1.5-.1-4.7-.1m0 3.3A6.7 6.7 0 1 1 5.3 14 6.7 6.7 0 0 1 12 7.3m0 11.1a4.4 4.4 0 1 0 0-8.9 4.4 4.4 0 0 0 0 8.9M17.9 6.2a1.6 1.6 0 1 0 0-3.3 1.6 1.6 0 0 0 0 3.3Z"
        />
      </svg>
    )
  }
  return null
}

export default function Footer() {
  const { locale } = useLocale()
  const localize = (href: string) => localizeHref(href, locale)
  const copy = locale === "en" ? COPY.en : COPY.nl

  return (
    <footer className="relative mt-24">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-300/60 to-transparent dark:via-slate-700/70" />

      <div className="px-6 sm:px-8 lg:px-12">
        <div className="mx-auto -mt-10 max-w-6xl">
          <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-6 text-center shadow-sm backdrop-blur dark:border-slate-700/70 dark:bg-slate-950/80 sm:flex sm:items-center sm:justify-between sm:text-left sm:p-8">
            <div className="space-y-1">
              <p className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-50">{copy.cta.title}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">{copy.cta.body}</p>
            </div>
            <div className="mt-4 flex justify-center sm:mt-0 sm:justify-end">
              <Link
                href={localize("/contact")}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/70 bg-[linear-gradient(90deg,#6366f1,45%,#22d3ee)] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(99,102,241,.35)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:border-cyan-300/50 dark:bg-[linear-gradient(105deg,#4338ca,#0369a1)] dark:text-white dark:shadow-[0_12px_34px_rgba(8,145,178,.25)] dark:ring-offset-slate-950"
              >
                {copy.cta.button}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t bg-white/60 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
        <Container className="grid gap-10 py-12 text-center text-sm text-slate-600 dark:text-slate-300 md:grid-cols-5 md:text-left">
          <div className="md:col-span-2">
            <Link href={localize("/")} className="inline-flex items-center gap-3">
              <Image src="/Logo.webp" alt="X3DPrints logo" width={44} height={44} className="h-11 w-11 object-contain" />
              <span className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-50">X3DPrints</span>
            </Link>
            <p className="mx-auto mt-3 max-w-prose md:mx-0">{copy.brand.description}</p>

            <div className="mt-4 flex items-center justify-center gap-3 md:justify-start">
              {SOCIAL_PROFILES.map(({ href, label, icon }) => (
                <Link
                  key={href}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/70 bg-white/70 text-slate-700 transition hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-slate-50"
                >
                  <SocialIcon type={icon} className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <div className="font-semibold text-slate-900 dark:text-slate-50">{copy.contact.title}</div>
            <ul className="mt-3 space-y-1">
              <li>{copy.contact.location}</li>
              <li>
                <a href="mailto:michael@xinudesign.be" className="underline-offset-2 hover:underline">
                  michael@xinudesign.be
                </a>
              </li>
            </ul>
            <a
              href={googleReviewLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-amber-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-white dark:border-amber-300/30 dark:bg-slate-900 dark:text-amber-200 dark:hover:bg-slate-800"
            >
              <span aria-hidden className="text-base leading-none">★</span>
              {copy.contact.review}
            </a>
          </div>

          <div>
            <div className="font-semibold text-slate-900 dark:text-slate-50">{copy.links.title}</div>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-left text-sm text-slate-700 dark:text-slate-300 sm:grid-cols-2">
              {copy.links.items.map((item) => (
                <li key={item.href}>
                  {item.external ? (
                    <a href={item.href} className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-50">
                      {item.label}
                    </a>
                  ) : (
                    <Link href={localize(item.href)} className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-50">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-semibold text-slate-900 dark:text-slate-50">{copy.local.title}</div>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">{copy.local.body}</p>
            <div className="mt-3">
              <FooterLocationFinder />
            </div>
          </div>
        </Container>

        <div className="border-t dark:border-slate-800">
          <Container className="flex flex-col items-center justify-center gap-4 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
            <p>
              (c) {new Date().getFullYear()} X3DPrints. {copy.copyright}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <CookieSettingsButton className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100" />
              <Link
                href="https://www.pixapop.be"
                className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/80 px-3 py-2 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-600 dark:hover:bg-slate-800"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/Pixapop_black-e1687083855421-1024x299.webp"
                  alt="Pixapop partner"
                  width={120}
                  height={32}
                  className="h-6 w-auto opacity-90 transition group-hover:opacity-100 dark:brightness-200 dark:invert"
                />
                <div className="flex flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-200">
                    {copy.pixapop.title}
                  </span>
                  <span className="max-w-[240px] text-slate-500 dark:text-slate-400 sm:max-w-none">
                    {copy.pixapop.body}
                  </span>
                </div>
              </Link>
            </div>
          </Container>
        </div>
      </div>
    </footer>
  )
}
