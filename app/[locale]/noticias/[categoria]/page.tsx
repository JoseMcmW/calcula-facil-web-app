/**
 * Página de noticias por categoría
 * /noticias/business, /noticias/health, etc.
 */

import type { Metadata } from "next"
import type { Locale } from "@/config/i18n.config"
import { notFound } from "next/navigation"
import { NewsCard } from "@/components/noticias/news-card"
import { NewsFilters } from "@/components/noticias/news-filters"
import { NewsGridSkeleton } from "@/components/noticias/news-skeleton"
import { getNews } from "@/lib/noticias/api-client"
import { CATEGORIAS, type NoticiaCategoria } from "@/lib/noticias/types"
import { Suspense } from "react"
import { AdSenseSpace } from "@/components/adsense-space"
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
  const baseUrl = locale === "es" ? "" : `/${locale}`

  const title = `${cat.nombre[locale]} | Noticias | CalculaFácil`
  const description = cat.descripcion[locale]

  return {
    title,
    description,
    alternates: {
      canonical: `https://calculadorafacilonline.com${baseUrl}/noticias/${categoria}`,
      languages: {
        es: `https://calculadorafacilonline.com/noticias/${categoria}`,
        en: `https://calculadorafacilonline.com/en/noticias/${categoria}`,
        pt: `https://calculadorafacilonline.com/pt/noticias/${categoria}`,
        fr: `https://calculadorafacilonline.com/fr/noticias/${categoria}`,
        it: `https://calculadorafacilonline.com/it/noticias/${categoria}`,
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: locale,
      url: `https://calculadorafacilonline.com${baseUrl}/noticias/${categoria}`,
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
  dict: any
}) {
  // Obtener noticias de la categoría
  const articles = await getNews({ category: categoria, locale, limit: 10 })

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
      <section
        className={`bg-gradient-to-br ${cat.color} text-white py-12`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {cat.icon} {cat.nombre[locale]}
            </h1>
            <p className="text-lg md:text-xl opacity-90">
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
        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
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

          {/* Sidebar con AdSense */}
          <aside className="space-y-6">
            {/* AdSense 300x600 */}
            <div className="sticky top-4">
              <AdSenseSpace size="sidebar" adSlot="YOUR_SLOT_ID" />
            </div>
          </aside>
        </div>
      </section>

      {/* Footer con atribución */}
      < section className="container mx-auto px-4 py-8" >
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
      </section >
    </main >
  )
}
