/**
 * Home Page with i18n support
 * Página principal de CalculaFácil con soporte multiidioma
 * Incluye hero, calculadoras destacadas y secciones informativas
 */

import { localePrefix } from "@/lib/locale-path"
import Link from "next/link"
import type { Locale } from "@/config/i18n.config"
import type { Metadata } from "next"
import { ArrowRight, Calculator, TrendingUp, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LegalDisclaimer } from "@/components/legal-disclaimer"
import { OrganizationSchema, WebSiteSchema } from "@/components/structured-data"
import { getDictionary } from "@/lib/getDictionary"
import { CALCULATORS, findCalculator, type CalculatorSlug } from "@/lib/calculators"

// Calculadoras destacadas en la portada, en orden de aparición
const POPULAR_SLUGS: CalculatorSlug[] = [
  "divisor-de-cuenta",
  "porcentaje",
  "imc",
  "interes-compuesto",
  "conversor-divisas",
  "cientifica",
  "conversor-unidades",
]
// Clases completas para que Tailwind las detecte
const POPULAR_DELAYS = [
  "animate-delay-100",
  "animate-delay-100",
  "animate-delay-200",
  "animate-delay-300",
  "animate-delay-400",
  "animate-delay-500",
  "animate-delay-600",
]

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const dictionary = await getDictionary(locale)
  const baseUrl = localePrefix(locale)

  return {
    // La plantilla del layout no se aplica a la página de su mismo segmento
    title: { absolute: `${dictionary.hero.title} | CalculaFácil` },
    description: dictionary.hero.description,
    alternates: {
      canonical: `https://calcula-facil-app.vercel.app${baseUrl}`,
      languages: {
        es: `https://calcula-facil-app.vercel.app`,
        en: `https://calcula-facil-app.vercel.app/en`,
        pt: `https://calcula-facil-app.vercel.app/pt`,
        fr: `https://calcula-facil-app.vercel.app/fr`,
        it: `https://calcula-facil-app.vercel.app/it`,
      },
    },
  }
}

export default async function LocaleHomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const dictionary = await getDictionary(locale)

  // Base URL based on locale (Spanish has no prefix, others have /{locale})
  const baseUrl = localePrefix(locale)

  const aiCalculators = CALCULATORS.filter((calc) => "isAIPowered" in calc)
  const popularCalculators = POPULAR_SLUGS.flatMap((slug) => findCalculator(slug) ?? [])

  const features = [
    {
      icon: Calculator,
      titleKey: "free",
      descriptionKey: "freeDescription",
      delay: "animate-delay-100",
    },
    {
      icon: TrendingUp,
      titleKey: "accurate",
      descriptionKey: "accurateDescription",
      delay: "animate-delay-200",
    },
    {
      icon: Heart,
      titleKey: "easy",
      descriptionKey: "easyDescription",
      delay: "animate-delay-300",
    },
  ]

  return (
    <>
      {/* Structured Data for SEO */}
      <OrganizationSchema />
      <WebSiteSchema />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center animate-fade-in-up">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
              {dictionary.hero.title} <span className="text-primary">{dictionary.hero.titleHighlight}</span> {dictionary.hero.subtitle}
            </h1>
            <p className="mb-8 text-lg text-muted-foreground text-pretty md:text-xl animate-fade-in-up animate-delay-100">
              {dictionary.hero.description}
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row animate-fade-in-up animate-delay-200">
              <Button asChild size="lg" className="w-full sm:w-auto transition-transform hover:scale-105">
                <Link href={`${baseUrl}/calculadoras`}>
                  {dictionary.hero.buttonPrimary}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full sm:w-auto bg-transparent transition-transform hover:scale-105"
              >
                <Link href="#populares">{dictionary.hero.buttonSecondary}</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* AI-Powered Calculators Section */}
        {aiCalculators.length > 0 && (
          <section id="ai-calculators" aria-labelledby="ai-calculators-title" className="container mx-auto px-4 py-16">
            <div className="mb-12 text-center animate-fade-in">
              <h2 id="ai-calculators-title" className="mb-4 text-3xl font-bold text-balance">{dictionary.calculators.aiPowered}</h2>
              <p className="text-muted-foreground text-pretty">{dictionary.calculators.aiPoweredDescription}</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" role="list">
              {aiCalculators.map((calc) => {
                const IconComponent = calc.icon
                return (
                  <Card
                    key={calc.slug}
                    role="listitem"
                    className={`group relative transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-fade-in-up animate-delay-100`}
                  >
                    <Badge className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                      {dictionary.calculators.aiPoweredBadge}
                    </Badge>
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
                      <Button
                        asChild
                        variant="ghost"
                        className="w-full justify-start group-hover:text-primary transition-colors"
                      >
                        <Link href={`${baseUrl}/calculadoras/${calc.slug}`}>
                          {dictionary.calculators.useCalculator}
                          <ArrowRight className="ml-auto h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </section>
        )}

        {/* Calculadoras Populares */}
        <section id="populares" className="container mx-auto px-4 py-16">
          <div className="mb-12 text-center animate-fade-in">
            <h2 className="mb-4 text-3xl font-bold text-balance">{dictionary.calculators.popular}</h2>
            <p className="text-muted-foreground text-pretty">{dictionary.calculators.popularDescription}</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {popularCalculators.map((calc, index) => {
              const IconComponent = calc.icon
              return (
                <Card
                  key={calc.slug}
                  className={`group transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-fade-in-up ${POPULAR_DELAYS[index]}`}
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
                    <Button
                      asChild
                      variant="ghost"
                      className="w-full justify-start group-hover:text-primary transition-colors"
                    >
                      <Link href={`${baseUrl}/calculadoras/${calc.slug}`}>
                        {dictionary.calculators.useCalculator}
                        <ArrowRight className="ml-auto h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="mt-12 text-center animate-fade-in">
            <Button asChild size="lg" variant="outline" className="transition-transform hover:scale-105 bg-transparent">
              <Link href={`${baseUrl}/calculadoras`}>
                {dictionary.calculators.viewAll}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Características */}
        <section className="bg-muted/50 py-16">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center animate-fade-in">
              <h2 className="mb-4 text-3xl font-bold text-balance">{dictionary.features.title}</h2>
              <p className="text-muted-foreground text-pretty">{dictionary.features.description}</p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {features.map((feature) => {
                const IconComponent = feature.icon
                return (
                  <div key={feature.titleKey} className={`text-center animate-fade-in-up ${feature.delay}`}>
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 transition-all duration-300 hover:scale-110 hover:bg-primary/20">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">
                      {String(dictionary.features[feature.titleKey as keyof typeof dictionary.features])}
                    </h3>
                    <p className="text-muted-foreground text-pretty">
                      {String(dictionary.features[feature.descriptionKey as keyof typeof dictionary.features])}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Legal Disclaimer */}
        <section className="container mx-auto px-4 pb-8">
          <div className="mx-auto max-w-4xl">
            <LegalDisclaimer />
          </div>
        </section>
      </main>
    </>
  )
}
