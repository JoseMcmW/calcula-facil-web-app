/**
 * Carga el diccionario de traducción para el idioma especificado
 * Según la documentación oficial de Next.js:
 * "Translation files remain server-side only, preventing bundle size bloat"
 * "Server Components handle all localization logic automatically"
 */

import type { Locale } from "@/config/i18n.config"

const dictionaries = {
  es: () => import('@/dictionaries/es.json').then(module => module.default),
  en: () => import('@/dictionaries/en.json').then(module => module.default),
  pt: () => import('@/dictionaries/pt.json').then(module => module.default),
  fr: () => import('@/dictionaries/fr.json').then(module => module.default),
  it: () => import('@/dictionaries/it.json').then(module => module.default),
}

export const getDictionary = async (locale: Locale) => {
  // Si no está soportado, usar español como default
  if (!(locale in dictionaries)) {
    return dictionaries.es()
  }
  return dictionaries[locale as keyof typeof dictionaries]()
}
