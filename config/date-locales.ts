import type { Locale } from "./i18n.config"

/** Código regional que usan Intl y toLocaleDateString para cada idioma */
export const DATE_LOCALES: Record<Locale, string> = {
  es: "es-ES",
  en: "en-US",
  pt: "pt-BR",
  fr: "fr-FR",
  it: "it-IT"
}
