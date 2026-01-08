"use client"

import { useState } from "react"
import type { Locale } from "@/config/i18n.config"
import type { NewsDataArticle } from "@/lib/noticias/types"
import type { Dictionary } from "@/types/dictionary"
import { NewsCard } from "./news-card"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

interface NewsListWithPaginationProps {
  initialNews: NewsDataArticle[]
  allAvailableNews: NewsDataArticle[]
  locale: Locale
  dict: Dictionary
}

export function NewsListWithPagination({
  initialNews,
  allAvailableNews,
  locale,
  dict,
}: NewsListWithPaginationProps) {
  const [displayedNews, setDisplayedNews] = useState<NewsDataArticle[]>(initialNews)
  const [currentIndex, setCurrentIndex] = useState(10)
  const [loading, setLoading] = useState(false)
  const [nextPageTokens, setNextPageTokens] = useState<Record<string, string>>({})
  const [hasMoreFromApi, setHasMoreFromApi] = useState(true)

  // Determinar si hay más noticias disponibles (local o desde API)
  const hasLocalNews = currentIndex < allAvailableNews.length
  const hasMore = hasLocalNews || hasMoreFromApi

  const loadMore = async () => {
    setLoading(true)

    try {
      // Primero, cargar más noticias del pool local (las 40 iniciales)
      if (hasLocalNews) {
        const nextBatch = allAvailableNews.slice(currentIndex, currentIndex + 10)
        setDisplayedNews((prev) => [...prev, ...nextBatch])
        setCurrentIndex((prev) => prev + 10)
      }
      // Si ya mostramos todas las locales, fetch desde la API
      else if (hasMoreFromApi) {
        const response = await fetch("/api/noticias/all", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            locale,
            nextPageTokens,
          }),
        })

        if (!response.ok) throw new Error("Failed to load more news")

        const data = await response.json()

        if (data.articles && data.articles.length > 0) {
          // Filtrar artículos duplicados basándose en article_id
          const existingIds = new Set(displayedNews.map(a => a.article_id))
          const newUniqueArticles = data.articles.filter(
            (article: NewsDataArticle) => !existingIds.has(article.article_id)
          )

          // Mostrar solo las primeras 10 noticias únicas
          const newsToShow = newUniqueArticles.slice(0, 10)

          if (newsToShow.length > 0) {
            setDisplayedNews((prev) => [...prev, ...newsToShow])
          }

          setNextPageTokens(data.nextPageTokens || {})
          setHasMoreFromApi(data.hasMore || false)
        } else {
          setHasMoreFromApi(false)
        }
      }
    } catch (error) {
      console.error("Error loading more news:", error)
      setHasMoreFromApi(false)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {displayedNews.map((article) => (
          <NewsCard
            key={article.article_id}
            article={article}
            locale={locale}
            dict={dict}
          />
        ))}
      </div>

      {hasMore && (
        <div className="flex justify-center pt-8">
          <Button
            onClick={loadMore}
            disabled={loading}
            size="lg"
            variant="outline"
            className="min-w-[200px]"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {dict.noticias.loading || "Cargando..."}
              </>
            ) : (
              <>{dict.noticias.loadMore || "Cargar más noticias"}</>
            )}
          </Button>
        </div>
      )}
    </div>
  )
}
