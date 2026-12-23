import { i18n, type Locale } from "@/config/i18n.config"

export const SITE_URL = "https://calcula-facil-app.vercel.app"

/** Prefijo de las URL canónicas: el idioma por defecto no lleva prefijo */
export function localePrefix(locale: Locale): string {
  return locale === i18n.defaultLocale ? "" : `/${locale}`
}
