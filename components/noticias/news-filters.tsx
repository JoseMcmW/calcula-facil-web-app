/**
 * Filtros por categoría de noticias
 */

import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { CATEGORIAS, type NoticiaCategoria } from "@/lib/noticias/types"
import type { Dictionary } from "@/types/dictionary"

interface NewsFiltersProps {
  currentCategory?: NoticiaCategoria
  locale: string
  baseUrl: string
  dict: Dictionary
}

export function NewsFilters({
  currentCategory,
  locale,
  baseUrl,
  dict,
}: NewsFiltersProps) {
  const categories: NoticiaCategoria[] = [
    "business",
    "health",
    "food",
    "technology",
  ]

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {/* Botón "Todas" */}
      <Link href={baseUrl}>
        <Badge
          variant={!currentCategory ? "default" : "outline"}
          className="cursor-pointer px-4 py-2 text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          {dict.noticias.allCategories}
        </Badge>
      </Link>

      {/* Botones por categoría */}
      {categories.map((cat) => {
        const info = CATEGORIAS[cat]
        const isActive = currentCategory === cat

        return (
          <Link key={cat} href={`${baseUrl}/${cat}`}>
            <Badge
              variant={isActive ? "default" : "outline"}
              className="cursor-pointer px-4 py-2 text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              {info.icon} {info.nombre[locale as keyof typeof info.nombre]}
            </Badge>
          </Link>
        )
      })}
    </div>
  )
}
