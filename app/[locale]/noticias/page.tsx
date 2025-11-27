/**
 * Página principal de Noticias
 * Muestra las últimas noticias de todas las categorías
 */

import type { Metadata } from "next"
import type { Locale } from "@/config/i18n.config"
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

  if (allNews.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">{dict.noticias.noNews}</p>
      </div>
    )
  }

  // Importar el componente de paginación
  const { NewsListWithPagination } = await import(
    "@/components/noticias/news-list-pagination"
  )

  // Mostrar solo las primeras 10 noticias inicialmente
  return (
    <NewsListWithPagination
      initialNews={allNews.slice(0, 10)}
      allAvailableNews={allNews}
      locale={locale}
      dict={dict}
    />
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
      {/* Premium Header */}
      {/* Modern Minimalist Header */}
      <section className="relative overflow-hidden bg-background py-8">
        {/* Gradient from primary color to transparent */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-primary/5 to-transparent" />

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
              <span className="mr-2 text-base">📰</span>
              CalculaFácil News
            </div>

            {/* Title */}
            <h1 className="mb-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {dict.noticias.title}
            </h1>

            {/* Subtitle */}
            <p className="mx-auto max-w-2xl text-base text-muted-foreground">
              {dict.noticias.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Aviso de idioma para FR e IT */}
      {(locale === "fr" || locale === "it") && dict.noticias.languageNotice && (
        <section className="container mx-auto px-4 pt-4">
          <div className="mx-auto max-w-3xl rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-200">
            {dict.noticias.languageNotice}
          </div>
        </section>
      )}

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
