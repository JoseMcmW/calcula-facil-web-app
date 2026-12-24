'use client'

/**
 * Tarjeta de noticia individual
 * Incluye atribución de fuente y link a artículo original
 */

import Image from "next/image"
import { ExternalLink, Calendar, Building2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { NewsDataArticle } from "@/lib/noticias/types"
import type { Dictionary } from "@/types/dictionary"
import { formatNewsDate, getShortDescription } from "@/lib/noticias/api-client"

interface NewsCardProps {
  article: NewsDataArticle
  locale: string
  dict: Dictionary
}

export function NewsCard({ article, locale, dict }: NewsCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Imagen o Placeholder */}
      <div className="relative h-48 w-full bg-muted">
        {article.image_url ? (
          <Image
            src={article.image_url}
            alt={article.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={(e) => {
              // Si la imagen falla, mostrar placeholder
              const target = e.target as HTMLElement
              const parent = target.parentElement
              if (parent) {
                parent.innerHTML = `
                  <div class="flex items-center justify-center h-full w-full bg-muted">
                    <svg class="h-16 w-16 text-muted-foreground/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                `
              }
            }}
          />
        ) : (
          // Placeholder cuando no hay imagen
          <div className="flex items-center justify-center h-full w-full bg-muted">
            <svg
              className="h-16 w-16 text-muted-foreground/30"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
      </div>

      <CardContent className="p-6">
        {/* Categoría badge */}
        {article.category && article.category.length > 0 && (
          <div className="mb-3">
            <Badge variant="secondary" className="text-xs">
              {article.category[0]}
            </Badge>
          </div>
        )}

        {/* Título */}
        <h2 className="text-lg font-bold mb-3 line-clamp-2 hover:text-primary transition-colors">
          <a
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {article.title}
          </a>
        </h2>

        {/* Descripción */}
        {article.description && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
            {getShortDescription(article.description, 180)}
          </p>
        )}

        {/* Metadata: Fuente y Fecha */}
        <div className="space-y-2 text-xs text-muted-foreground">
          {/* Fuente */}
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            <span className="font-medium">{article.source_name}</span>
          </div>

          {/* Fecha */}
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <time dateTime={article.pubDate}>
              {formatNewsDate(article.pubDate, locale)}
            </time>
          </div>
        </div>

        {/* Botón "Leer más" */}
        <a
          href={article.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline mt-4"
        >
          {dict.noticias.readMore}
          <ExternalLink className="h-4 w-4" />
        </a>
      </CardContent>
    </Card>
  )
}
