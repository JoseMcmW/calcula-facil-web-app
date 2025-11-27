/**
 * Cliente para NewsData.io API
 * Incluye caché y manejo de rate limits
 */

import type {
  NewsDataResponse,
  NewsDataArticle,
  NoticiaCategoria,
} from "./types"

// Mapeo de idiomas
// NOTA: NewsData.io plan gratuito solo soporta algunos idiomas
// Para idiomas no soportados, usamos inglés como fallback
const LOCALE_TO_LANGUAGE: Record<string, string> = {
  es: "es",
  en: "en",
  pt: "pt",
  fr: "en", // Fallback a inglés (francés no disponible en plan gratuito)
  it: "en", // Fallback a inglés (italiano no disponible en plan gratuito)
}

// Cache simple en memoria (2 horas)
interface CacheEntry {
  data: NewsDataArticle[]
  timestamp: number
}

const cache = new Map<string, CacheEntry>()
const CACHE_DURATION = 2 * 60 * 60 * 1000 // 2 horas en ms

/**
 * Obtiene noticias de NewsData.io con caché
 */
export async function getNews({
  category,
  locale = "es",
  limit = 10,
  page,
}: {
  category?: NoticiaCategoria
  locale?: string
  limit?: number
  page?: string
}): Promise<{ articles: NewsDataArticle[]; nextPage?: string }> {
  const apiKey = process.env.NEWSDATA_API_KEY

  if (!apiKey) {
    console.error("❌ NEWSDATA_API_KEY no está configurada")
    return { articles: [] }
  }

  // Generar clave de caché (incluye page para diferentes páginas)
  const cacheKey = `news_${category || "all"}_${locale}_${limit}_${page || "first"}`

  // Verificar caché
  const cached = cache.get(cacheKey)
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    // Para respuestas en caché, no tenemos nextPage, así que solo retornamos los artículos
    return { articles: cached.data }
  }

  try {
    // Construir URL
    const language = LOCALE_TO_LANGUAGE[locale] || "es"
    const params = new URLSearchParams({
      apikey: apiKey,
      language: language,
      size: Math.min(limit, 10).toString(), // Max 10 artículos por request (plan gratuito)
    })

    if (category) {
      params.append("category", category)
    }

    // Agregar parámetro de página si existe
    if (page) {
      params.append("page", page)
    }

    const url = `https://newsdata.io/api/1/latest?${params.toString()}`

    const response = await fetch(url, {
      next: { revalidate: 7200 }, // Revalidar cada 2 horas
    })

    if (!response.ok) {
      console.error(`❌ NewsData API error: ${response.status}`)
      return { articles: [] }
    }

    const data: NewsDataResponse = await response.json()

    if (data.status === "success" && data.results) {
      // Guardar en caché
      cache.set(cacheKey, {
        data: data.results,
        timestamp: Date.now(),
      })

      return {
        articles: data.results,
        nextPage: data.nextPage,
      }
    }

    return { articles: [] }
  } catch (error) {
    console.error("❌ Error fetching news:", error)
    return { articles: [] }
  }
}

/**
 * Obtiene noticias de todas las categorías
 */
export async function getAllCategoriesNews(
  locale: string = "es"
): Promise<Record<NoticiaCategoria, NewsDataArticle[]>> {
  const categories: NoticiaCategoria[] = [
    "business",
    "health",
    "food",
    "technology",
  ]

  const results = await Promise.all(
    categories.map(async (category) => {
      const { articles } = await getNews({ category, locale, limit: 10 })
      return { category, articles }
    })
  )

  return results.reduce(
    (acc, { category, articles }) => {
      acc[category] = articles
      return acc
    },
    {} as Record<NoticiaCategoria, NewsDataArticle[]>
  )
}

/**
 * Formatea la fecha de la noticia
 */
export function formatNewsDate(pubDate: string, locale: string): string {
  try {
    const date = new Date(pubDate)
    return new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date)
  } catch {
    return pubDate
  }
}

/**
 * Extrae un resumen corto del contenido
 */
export function getShortDescription(
  description: string,
  maxLength: number = 150
): string {
  if (!description) return ""
  if (description.length <= maxLength) return description
  return description.substring(0, maxLength).trim() + "..."
}
