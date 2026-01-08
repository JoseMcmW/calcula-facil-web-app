/**
 * News Grid Component
 * Grid responsive para mostrar múltiples noticias
 */

import { NewsCard } from "./news-card"
import type { NewsDataArticle } from "@/lib/noticias/types"
import type { Dictionary } from "@/types/dictionary"

interface NewsGridProps {
  articles: NewsDataArticle[]
  locale: string
  dict: Dictionary
}

export function NewsGrid({ articles, locale, dict }: NewsGridProps) {
  if (articles.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No hay noticias disponibles en este momento.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <NewsCard
          key={article.article_id}
          article={article}
          locale={locale}
          dict={dict}
        />
      ))}
    </div>
  )
}
