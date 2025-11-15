/**
 * Configuración de Internacionalización (i18n)
 * Según la documentación oficial de Next.js para App Router
 */

export const i18n = {
  defaultLocale: 'es',
  locales: ['es', 'en', 'pt', 'fr', 'it'],
} as const

export type Locale = (typeof i18n.locales)[number]
