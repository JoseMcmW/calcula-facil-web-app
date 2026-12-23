import { MetadataRoute } from 'next'

/**
 * Robots.txt Generator
 * Provides crawler directives and sitemap location
 * https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots
 */

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/_next/'],
      },
    ],
    sitemap: 'https://calcula-facil-app.vercel.app/sitemap.xml',
  }
}

