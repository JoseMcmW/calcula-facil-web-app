/**
 * Página de noticias por categoría
 * /noticias/business, /noticias/health, etc.
 */

import { localePrefix } from "@/lib/locale-path"
import type { Metadata } from "next"
import type { Locale } from "@/config/i18n.config"
import type { Dictionary } from "@/types/dictionary"
import { notFound } from "next/navigation"
import { NewsCard } from "@/components/noticias/news-card"
import { NewsFilters } from "@/components/noticias/news-filters"
import { NewsGridSkeleton } from "@/components/noticias/news-skeleton"
import { getNews } from "@/lib/noticias/api-client"
import { CATEGORIAS, type NoticiaCategoria } from "@/lib/noticias/types"
import { Suspense } from "react"
import { getDictionary } from "@/lib/getDictionary"

// Categorías válidas
const VALID_CATEGORIES: NoticiaCategoria[] = [
  "business",
  "health",
  "food",
  "technology",
]

export async function generateStaticParams() {
  return VALID_CATEGORIES.map((categoria) => ({
    categoria,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; categoria: string }>
}): Promise<Metadata> {
  const { locale, categoria } = await params

  // Validar categoría
  if (!VALID_CATEGORIES.includes(categoria as NoticiaCategoria)) {
    return {}
  }

  const cat = CATEGORIAS[categoria as NoticiaCategoria]
  const baseUrl = localePrefix(locale)

  const title = `${cat.nombre[locale]} | Noticias | CalculaFácil`
  const description = cat.descripcion[locale]

  return {
    title,
    description,
    alternates: {
      canonical: `https://calcula-facil-app.vercel.app${baseUrl}/noticias/${categoria}`,
      languages: {
        es: `https://calcula-facil-app.vercel.app/noticias/${categoria}`,
        en: `https://calcula-facil-app.vercel.app/en/noticias/${categoria}`,
        pt: `https://calcula-facil-app.vercel.app/pt/noticias/${categoria}`,
        fr: `https://calcula-facil-app.vercel.app/fr/noticias/${categoria}`,
        it: `https://calcula-facil-app.vercel.app/it/noticias/${categoria}`,
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: locale,
      url: `https://calcula-facil-app.vercel.app${baseUrl}/noticias/${categoria}`,
    },
  }
}

async function CategoryNewsContent({
  categoria,
  locale,
  dict,
}: {
  categoria: NoticiaCategoria
  locale: Locale
  dict: Dictionary
}) {
  // Obtener noticias de la categoría
  const { articles } = await getNews({ category: categoria, locale, limit: 10 })

  if (articles.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">{dict.noticias.noNews}</p>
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

export default async function CategoriaPage({
  params,
}: {
  params: Promise<{ locale: Locale; categoria: string }>
}) {
  const { locale, categoria } = await params
  const dict = await getDictionary(locale)

  // Validar categoría
  if (!VALID_CATEGORIES.includes(categoria as NoticiaCategoria)) {
    notFound()
  }

  const cat = CATEGORIAS[categoria as NoticiaCategoria]
  const baseUrl = locale === "es" ? "/noticias" : `/${locale}/noticias`

  return (
    <main className="min-h-screen bg-background">
      {/* Header con gradiente y color de categoría */}
      {/* Premium Category Header */}
      {/* Modern Minimalist Category Header */}
      <section className="relative overflow-hidden bg-background py-8">
        {/* Gradient from category color to transparent */}
        <div className={`absolute inset-0 bg-linear-to-b ${cat.color}`} />

        {/* Dot Pattern - Primary Color */}
        <div className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, var(--primary) 1px, transparent 0)`,
            backgroundSize: '24px 24px'
          }}
        />

        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            {/* Badge */}
            <div className="mb-3 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary backdrop-blur-sm">
              <span className="mr-2 text-base">{cat.icon}</span>
              CalculaFácil News
            </div>

            {/* Title */}
            <h1 className="mb-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {cat.nombre[locale]}
            </h1>

            {/* Subtitle */}
            <p className="mx-auto max-w-2xl text-base text-muted-foreground">
              {cat.descripcion[locale]}
            </p>
          </div>
        </div>
      </section>

      {/* Filtros por categoría */}
      <section className="container mx-auto px-4 py-8">
        <NewsFilters
          currentCategory={categoria as NoticiaCategoria}
          locale={locale}
          baseUrl={baseUrl}
          dict={dict}
        />
      </section>

      {/* Grid de noticias */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid gap-8">
          {/* Contenido principal */}
          <div>
            <Suspense fallback={<NewsGridSkeleton count={10} />}>
              <CategoryNewsContent
                categoria={categoria as NoticiaCategoria}
                locale={locale}
                dict={dict}
              />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Footer con atribución */}
      <section className="container mx-auto px-4 py-8">
        <div className="text-center text-sm text-muted-foreground">
          <p>
            {dict.noticias.poweredBy}{" "}
            <a
              href="https://newsdata.io"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium hover:underline"
            >
              NewsData.io
            </a>
          </p>
        </div>
      </section>
    </main>
  )
}
