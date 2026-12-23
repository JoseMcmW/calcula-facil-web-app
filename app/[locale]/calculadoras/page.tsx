/**
 * Calculadoras List Page with i18n support
 * Catálogo completo de todas las calculadoras disponibles
 * Organizado por categorías
 */

import { localePrefix } from "@/lib/locale-path"
import Link from "next/link"
import type { Locale } from "@/config/i18n.config"
import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { getDictionary } from "@/lib/getDictionary"
import { ItemListSchema, BreadcrumbSchema } from "@/components/structured-data"
import { CALCULATORS } from "@/lib/calculators"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const dictionary = await getDictionary(locale)
  const baseUrl = localePrefix(locale)

  return {
    title: dictionary.calculators.allCalculators,
    description: dictionary.calculators.allCalculatorsDescription,
    alternates: {
      canonical: `https://calcula-facil-app.vercel.app${baseUrl}/calculadoras`,
      languages: {
        es: `https://calcula-facil-app.vercel.app/calculadoras`,
        en: `https://calcula-facil-app.vercel.app/en/calculadoras`,
        pt: `https://calcula-facil-app.vercel.app/pt/calculadoras`,
        fr: `https://calcula-facil-app.vercel.app/fr/calculadoras`,
        it: `https://calcula-facil-app.vercel.app/it/calculadoras`,
      },
    },
  }
}

export default async function CalculadorasPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const dictionary = await getDictionary(locale)
  const baseUrl = localePrefix(locale)

  // Agrupar calculadoras por categoría
  const categorias = Array.from(new Set(CALCULATORS.map((c) => c.category)))

  // Preparar items para el schema de ItemList
  const itemListItems = CALCULATORS.map((calc) => ({
    name: String(dictionary.calculators[calc.titleKey as keyof typeof dictionary.calculators]),
    description: String(dictionary.calculators[calc.descriptionKey as keyof typeof dictionary.calculators]),
    url: `https://calcula-facil-app.vercel.app${baseUrl}/calculadoras/${calc.slug}`,
  }))

  return (
    <>
      {/* Structured Data for SEO */}
      <BreadcrumbSchema
        items={[
          { name: dictionary.calculators.breadcrumbHome, url: `https://calcula-facil-app.vercel.app${baseUrl}` },
          { name: dictionary.calculators.breadcrumbCalculators, url: `https://calcula-facil-app.vercel.app${baseUrl}/calculadoras` },
        ]}
      />
      <ItemListSchema
        name={String(dictionary.calculators.allCalculators)}
        description={String(dictionary.calculators.allCalculatorsDescription)}
        items={itemListItems}
      />

      <main className="flex-1">
        {/* Modern Minimalist Header */}
        <section className="relative overflow-hidden bg-background py-8">
          {/* Gradient from primary color to transparent */}
          <div className="absolute inset-0 bg-linear-to-b from-primary/20 via-primary/5 to-transparent" />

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
                <span className="mr-2 flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-1.5 w-1.5 animate-ping rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary"></span>
                </span>
                CalculaFácil Tools
              </div>

              {/* Title */}
              <h1 className="mb-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {dictionary.calculators.allTitle}
              </h1>

              {/* Subtitle */}
              <p className="mx-auto max-w-2xl text-base text-muted-foreground">
                {dictionary.calculators.allSubtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Calculadoras por categoría */}
        {categorias.map((categoria) => {
          const calcPorCategoria = CALCULATORS.filter((c) => c.category === categoria)
          const categoryName =
            dictionary.calculators.categories[categoria as keyof typeof dictionary.calculators.categories]

          return (
            <section key={categoria} className="container mx-auto px-4 py-16">
              <h2 className="mb-8 text-3xl font-bold">{categoryName}</h2>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {calcPorCategoria.map((calc) => {
                  const IconComponent = calc.icon
                  return (
                    <Card
                      key={calc.slug}
                      className="group transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                    >
                      <CardHeader>
                        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                          <IconComponent className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-xl">
                          {String(dictionary.calculators[calc.titleKey as keyof typeof dictionary.calculators])}
                        </CardTitle>
                        <CardDescription>
                          {String(dictionary.calculators[calc.descriptionKey as keyof typeof dictionary.calculators])}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Button asChild variant="ghost" className="w-full justify-start group-hover:text-primary">
                          <Link href={`${baseUrl}/calculadoras/${calc.slug}`}>
                            {dictionary.calculators.useCalculator}
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </section>
          )
        })}
      </main>
    </>
  )
}
