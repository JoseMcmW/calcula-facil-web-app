/**
 * API Route para obtener más noticias con paginación
 * POST /api/noticias/all
 */

import { NextRequest, NextResponse } from "next/server"
import { getNews } from "@/lib/noticias/api-client"
import type { NoticiaCategoria, NewsDataArticle } from "@/lib/noticias/types"

const CATEGORIES: NoticiaCategoria[] = ["business", "health", "food", "technology"]

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { locale = "es", nextPageTokens = {} } = body

    // Obtener noticias de todas las categorías con sus respectivos nextPage tokens
    const results = await Promise.all(
      CATEGORIES.map(async (category) => {
        const pageToken = nextPageTokens[category]
        const { articles, nextPage } = await getNews({
          category,
          locale,
          limit: 10,
          page: pageToken,
        })
        return {
          category,
          articles,
          nextPage,
        }
      })
    )

    // Combinar y ordenar las noticias
    const allArticles: NewsDataArticle[] = results
      .flatMap(r => r.articles)
      .sort((a, b) => {
        const dateA = new Date(a.pubDate).getTime()
        const dateB = new Date(b.pubDate).getTime()
        return dateB - dateA
      })

    // Guardar los nuevos tokens de nextPage
    const newNextPageTokens: Record<string, string> = {}
    let hasAnyMore = false

    results.forEach(({ category, nextPage }) => {
      if (nextPage) {
        newNextPageTokens[category] = nextPage
        hasAnyMore = true
      }
    })

    return NextResponse.json({
      articles: allArticles,
      nextPageTokens: newNextPageTokens,
      hasMore: hasAnyMore,
    })
  } catch (error) {
    console.error("Error in /api/noticias/all:", error)
    return NextResponse.json(
      { error: "Failed to fetch news" },
      { status: 500 }
    )
  }
}
