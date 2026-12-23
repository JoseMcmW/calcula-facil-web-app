import { MetadataRoute } from 'next'
import { i18n } from '@/config/i18n.config'
import { CALCULATORS } from '@/lib/calculators'
import { localePrefix, pageAlternates } from '@/lib/locale-path'

/**
 * Dynamic Sitemap Generator with hreflang alternates
 * Optimizado para SEO multiidioma según Google Best Practices
 * https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
 */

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
  const baseUrl = 'https://calcula-facil-app.vercel.app'
  const currentDate = new Date()
  const urls: MetadataRoute.Sitemap = []

  // Generate URLs for each locale with alternates
  for (const locale of i18n.locales) {
    const prefix = localePrefix(locale)

    // Add static pages for this locale
    for (const page of staticPages) {
      urls.push({
        url: `${baseUrl}${prefix}${page}`,
        lastModified: currentDate,
        changeFrequency: page === '' ? 'daily' : 'weekly',
        priority: page === '' ? 1.0 : page === '/calculadoras' ? 0.9 : 0.7,
        alternates: {
          languages: pageAlternates(locale, page).languages,
        },
      })
    }

    // Add calculator pages for this locale with alternates
    for (const { slug } of CALCULATORS) {
      const calcPath = `/calculadoras/${slug}`
      urls.push({
        url: `${baseUrl}${prefix}${calcPath}`,
        lastModified: currentDate,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
        alternates: {
          languages: pageAlternates(locale, calcPath).languages,
        },
      })
    }
  }

  return urls
}

