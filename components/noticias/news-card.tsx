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
import { formatNewsDate, getShortDescription } from "@/lib/noticias/api-client"

interface NewsCardProps {
  article: NewsDataArticle
  locale: string
  dict: any // Dictionary object with translations
}

export function NewsCard({ article, locale, dict }: NewsCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Imagen */}
      {article.image_url && (
        <div className="relative h-48 w-full bg-muted">
          <Image
            src={article.image_url}
            alt={article.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={(e) => {
              // Si la imagen falla, ocultar el contenedor
              const target = e.target as HTMLElement
              const parent = target.parentElement
              if (parent) parent.style.display = "none"
            }}
          />
        </div>
      )}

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
        <h3 className="text-lg font-bold mb-3 line-clamp-2 hover:text-primary transition-colors">
          <a
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {article.title}
          </a>
        </h3>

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
