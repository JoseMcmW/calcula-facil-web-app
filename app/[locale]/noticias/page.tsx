/**
 * Página principal de Noticias
 * Muestra las últimas noticias de todas las categorías
 */

import type { Metadata } from "next"
import type { Locale } from "@/config/i18n.config"
import { NewsCard } from "@/components/noticias/news-card"
import { NewsFilters } from "@/components/noticias/news-filters"
import { NewsGridSkeleton } from "@/components/noticias/news-skeleton"
import { getAllCategoriesNews } from "@/lib/noticias/api-client"
import { CATEGORIAS } from "@/lib/noticias/types"
import { Suspense } from "react"
import { AdSenseSpace } from "@/components/adsense-space"
import { getDictionary } from "@/lib/getDictionary"

// Metadata usando diccionario
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const dict = await getDictionary(locale)
  const baseUrl = locale === "es" ? "" : `/${locale}`

  return {
    title: dict.noticias.metadata.title,
    description: dict.noticias.metadata.description,
    alternates: {
      canonical: `https://calculadorafacilonline.com${baseUrl}/noticias`,
      languages: {
        es: "https://calculadorafacilonline.com/noticias",
        en: "https://calculadorafacilonline.com/en/noticias",
        pt: "https://calculadorafacilonline.com/pt/noticias",
        fr: "https://calculadorafacilonline.com/fr/noticias",
        it: "https://calculadorafacilonline.com/it/noticias",
      },
    },
    openGraph: {
      title: dict.noticias.metadata.title,
      description: dict.noticias.metadata.description,
      type: "website",
      locale: locale,
      url: `https://calculadorafacilonline.com${baseUrl}/noticias`,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.noticias.metadata.title,
      description: dict.noticias.metadata.description,
    },
  }
}

async function NewsContent({ locale, dict }: { locale: Locale; dict: any }) {
  // Obtener noticias de todas las categorías
  const newsbyCategory = await getAllCategoriesNews(locale)

  // Combinar todas las noticias y ordenar por fecha
  const allNews = Object.values(newsbyCategory)
    .flat()
    .sort((a, b) => {
      const dateA = new Date(a.pubDate).getTime()
      const dateB = new Date(b.pubDate).getTime()
      return dateB - dateA // Más recientes primero
    })
    .slice(0, 12) // Máximo 12 noticias en portada

  if (allNews.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">{dict.noticias.noNews}</p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {allNews.map((article) => (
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

export default async function NoticiasPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const dict = await getDictionary(locale)
  const baseUrl = locale === "es" ? "/noticias" : `/${locale}/noticias`

  return (
    <main className="min-h-screen bg-background">
      {/* Header con gradiente */}
      <section className="bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {dict.noticias.title}
            </h1>
            <p className="text-lg md:text-xl opacity-90">
              {dict.noticias.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Filtros por categoría */}
      <section className="container mx-auto px-4 py-8">
        <NewsFilters locale={locale} baseUrl={baseUrl} dict={dict} />
      </section>

      {/* Grid de noticias */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          {/* Contenido principal */}
          <div>
            <Suspense fallback={<NewsGridSkeleton count={12} />}>
              <NewsContent locale={locale} dict={dict} />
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
