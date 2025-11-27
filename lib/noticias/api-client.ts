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
const LOCALE_TO_LANGUAGE: Record<string, string> = {
  es: "es",
  en: "en",
  pt: "pt",
  fr: "fr",
  it: "it",
}

// Cache simple en memoria (2 horas)
interface CacheEntry {
  data: NewsDataArticle[]
  timestamp: number
}

const cache = new Map<string, CacheEntry>()
const CACHE_DURATION = 2 * 60 * 60 * 1000 // 2 horas en ms
const CACHE_DURATION_ON_ERROR = 15 * 60 * 1000 // 15 minutos en caso de error

// Rate limiting: delay entre requests
let lastRequestTime = 0
const MIN_REQUEST_INTERVAL = 1000 // 1 segundo entre requests

/**
 * Añade un delay para evitar rate limits
 */
async function waitForRateLimit() {
  const now = Date.now()
  const timeSinceLastRequest = now - lastRequestTime

  if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
    const waitTime = MIN_REQUEST_INTERVAL - timeSinceLastRequest
    await new Promise(resolve => setTimeout(resolve, waitTime))
  }

  lastRequestTime = Date.now()
}

/**
 * Retry con exponential backoff para manejar errores 429
 */
async function fetchWithRetry(
  url: string,
  maxRetries = 3
): Promise<Response> {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      await waitForRateLimit()

      const response = await fetch(url, {
        next: { revalidate: 7200 }, // Revalidar cada 2 horas
      })

      // Si es 429 (rate limit), esperar y reintentar
      if (response.status === 429) {
        const waitTime = Math.pow(2, attempt) * 2000 // 2s, 4s, 8s
        console.warn(`⚠️ Rate limit hit (429). Retrying in ${waitTime}ms (attempt ${attempt + 1}/${maxRetries})`)

        if (attempt < maxRetries - 1) {
          await new Promise(resolve => setTimeout(resolve, waitTime))
          continue
        }
      }

      return response
    } catch (error) {
      if (attempt === maxRetries - 1) throw error

      const waitTime = Math.pow(2, attempt) * 1000
      console.warn(`⚠️ Request failed. Retrying in ${waitTime}ms (attempt ${attempt + 1}/${maxRetries})`)
      await new Promise(resolve => setTimeout(resolve, waitTime))
    }
  }

  throw new Error('Max retries exceeded')
}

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

    // Usar fetchWithRetry para manejar rate limits
    const response = await fetchWithRetry(url)

    if (!response.ok) {
      console.error(`❌ NewsData API error: ${response.status}`)

      // Si es 429, cachear resultado vacío por 15 minutos para evitar spam
      if (response.status === 429) {
        console.warn(`⚠️ Rate limit - caching empty result for ${CACHE_DURATION_ON_ERROR / 60000} minutes`)
        cache.set(cacheKey, {
          data: [],
          timestamp: Date.now() - (CACHE_DURATION - CACHE_DURATION_ON_ERROR), // Expira en 15 min
        })
      }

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
 * IMPORTANTE: Hace requests secuenciales con delay para evitar rate limits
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

  // Hacer requests secuencialmente para evitar rate limits
  // En lugar de Promise.all que hace todo en paralelo
  const results: Array<{ category: NoticiaCategoria; articles: NewsDataArticle[] }> = []

  for (const category of categories) {
    const { articles } = await getNews({ category, locale, limit: 10 })
    results.push({ category, articles })
  }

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
