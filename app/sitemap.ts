import { MetadataRoute } from 'next'

/**
 * Dynamic Sitemap Generator
 * Automatically generates sitemap.xml for all pages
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
]

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://calculadorafacilonline.com'
  const currentDate = new Date()

  // Páginas estáticas
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/calculadoras`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/terminos`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ]

  // Páginas de calculadoras dinámicas
  const calculatorPages: MetadataRoute.Sitemap = calculadoras.map((slug) => ({
    url: `${baseUrl}/calculadoras/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  return [...staticPages, ...calculatorPages]
}

