import { MetadataRoute } from 'next'
import { i18n } from '@/config/i18n.config'

/**
 * Dynamic Sitemap Generator
 * Automatically generates sitemap.xml for all pages in all supported locales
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

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://calculadorafacilonline.com'
  const currentDate = new Date()
  const urls: MetadataRoute.Sitemap = []

  // Generate URLs for each locale
  for (const locale of i18n.locales) {
    // For default locale (es), don't add locale prefix
    const localePrefix = locale === i18n.defaultLocale ? '' : `/${locale}`

    // Add static pages for this locale
    for (const page of staticPages) {
      urls.push({
        url: `${baseUrl}${localePrefix}${page}`,
        lastModified: currentDate,
        changeFrequency: page === '' ? 'daily' : 'weekly',
        priority: page === '' ? 1.0 : page === '/calculadoras' ? 0.9 : 0.7,
      })
    }

    // Add calculator pages for this locale
    for (const slug of calculadoras) {
      urls.push({
        url: `${baseUrl}${localePrefix}/calculadoras/${slug}`,
        lastModified: currentDate,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      })
    }
  }

  return urls
}

