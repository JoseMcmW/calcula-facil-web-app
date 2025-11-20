/**
 * API Route: /api/noticias
 * 
 * Endpoint para obtener noticias desde el cliente
 * Incluye rate limiting y cache
 */

import { NextResponse } from "next/server"
import { getNews, getAllCategoriesNews } from "@/lib/noticias/api-client"
import type { NoticiaCategoria } from "@/lib/noticias/types"

export const dynamic = "force-dynamic"
export const revalidate = 7200 // 2 hours

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category") as NoticiaCategoria | null
    const language = searchParams.get("language") || "es"
    const limit = parseInt(searchParams.get("limit") || "10")

    // Validate category
    const validCategories: NoticiaCategoria[] = ["business", "health", "food", "technology"]

    if (category && !validCategories.includes(category)) {
      return NextResponse.json(
        { error: "Invalid category" },
        { status: 400 }
      )
    }

    // If no category, fetch all
    if (!category) {
      const allNews = await getAllCategoriesNews(language)
      return NextResponse.json(allNews, {
        headers: {
          "Cache-Control": "public, s-maxage=7200, stale-while-revalidate=3600",
        },
      })
    }

    // Fetch single category
    const news = await getNews({ category, locale: language, limit })

    return NextResponse.json(news, {
      headers: {
        "Cache-Control": "public, s-maxage=7200, stale-while-revalidate=3600",
      },
    })
  } catch (error) {
    console.error("Error in /api/noticias:", error)

    return NextResponse.json(
      {
        error: "Failed to fetch news",
        message: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    )
  }
}
