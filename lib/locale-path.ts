import { i18n, type Locale } from "@/config/i18n.config"

export const SITE_URL = "https://calcula-facil-app.vercel.app"

/** Prefijo de ruta de un idioma. Todas las páginas lo llevan: sin él, proxy.ts redirige */
export function localePrefix(locale: Locale): string {
  return `/${locale}`
}

/** Canónica y hreflang de una página; `path` va sin prefijo de idioma ("" es la portada) */
export function pageAlternates(locale: Locale, path: string) {
  return {
    canonical: `${SITE_URL}${localePrefix(locale)}${path}`,
    languages: {
      ...Object.fromEntries(i18n.locales.map((l) => [l, `${SITE_URL}${localePrefix(l)}${path}`])),
      // Sin prefijo, proxy.ts elige el idioma del navegador
      "x-default": `${SITE_URL}${path}`,
    },
  }
}
