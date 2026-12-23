import { MetadataRoute } from 'next'
import { i18n, type Locale } from '@/config/i18n.config'

/**
 * Dynamic Sitemap Generator with hreflang alternates
 * Optimizado para SEO multiidioma según Google Best Practices
 * https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
 */

// Lista de calculadoras disponibles
const calculadoras = [
  'porcentaje',
  'imc',
  'interes-compuesto',
  'conversor-divisas',
  'cientifica',
  'conversor-unidades',
  'edad',
  'calorias',
  'propina',
  'velocidad',
  'prestamo',
  'divisor-de-cuenta',
]

// Páginas estáticas (sin calculadoras)
const staticPages = [
  '',              // Home
  '/calculadoras', // Calculator index
  '/faq',          // FAQ
  '/terminos',     // Terms
  '/mercados',     // Markets
  '/noticias',     // News
  '/privacidad',   // Privacy policy
]

// Helper para generar alternates hreflang
function generateAlternates(path: string) {
  const baseUrl = 'https://calcula-facil-app.vercel.app'
  const alternates: { hreflang: string; href: string }[] = []
  
  for (const locale of i18n.locales) {
    const localePrefix = locale === i18n.defaultLocale ? '' : `/${locale}`
    alternates.push({
      hreflang: locale,
      href: `${baseUrl}${localePrefix}${path}`,
    })
  }
  
  // x-default apunta al idioma por defecto (español)
  alternates.push({
    hreflang: 'x-default',
    href: `${baseUrl}${path}`,
  })
  
  return alternates
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://calcula-facil-app.vercel.app'
  const currentDate = new Date()
  const urls: MetadataRoute.Sitemap = []

  // Generate URLs for each locale with alternates
  for (const locale of i18n.locales) {
    const localePrefix = locale === i18n.defaultLocale ? '' : `/${locale}`

    // Add static pages for this locale
    for (const page of staticPages) {
      urls.push({
        url: `${baseUrl}${localePrefix}${page}`,
        lastModified: currentDate,
        changeFrequency: page === '' ? 'daily' : 'weekly',
        priority: page === '' ? 1.0 : page === '/calculadoras' ? 0.9 : 0.7,
        alternates: {
          languages: Object.fromEntries(
            i18n.locales.map((loc) => [
              loc,
              `${baseUrl}${loc === i18n.defaultLocale ? '' : `/${loc}`}${page}`,
            ])
          ) as Record<Locale | 'x-default', string>,
        },
      })
    }

    // Add calculator pages for this locale with alternates
    for (const slug of calculadoras) {
      const calcPath = `/calculadoras/${slug}`
      urls.push({
        url: `${baseUrl}${localePrefix}${calcPath}`,
        lastModified: currentDate,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
        alternates: {
          languages: Object.fromEntries(
            i18n.locales.map((loc) => [
              loc,
              `${baseUrl}${loc === i18n.defaultLocale ? '' : `/${loc}`}${calcPath}`,
            ])
          ) as Record<Locale | 'x-default', string>,
        },
      })
    }
  }

  return urls
}

