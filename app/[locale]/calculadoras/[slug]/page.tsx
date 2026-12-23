/**
 * Calculadora Dynamic Page with i18n support
 * Página dinámica para cada calculadora individual con soporte multiidioma
 * Usa rutas dinámicas de Next.js: /[locale]/calculadoras/[slug]
 */

import { localePrefix, pageAlternates } from "@/lib/locale-path"
import { notFound } from "next/navigation"
import { CALCULATORS, findCalculator } from "@/lib/calculators"
import type { Dictionary } from "@/types/dictionary"
import type { Locale } from "@/config/i18n.config"
import { CalculatorView } from "@/components/calculator-view"
import { LegalDisclaimer } from "@/components/legal-disclaimer"
import { CalculatorSchema, BreadcrumbSchema } from "@/components/structured-data"
import type { Metadata } from "next"
import { getDictionary } from "@/lib/getDictionary"
import { getCalculatorContent } from "@/lib/mdx-utils"
import { CalculatorContentRenderer } from "@/components/calculator-content"
import { AnimatedSection } from "@/components/ui/animated-section"
import { ScrollProgress } from "@/components/ui/scroll-progress"
import { ScrollToTop } from "@/components/ui/scroll-to-top"
import { ScrollToTop as ScrollToTopMount } from "@/components/scroll-to-top-mount"
import { Badge } from "@/components/ui/badge"
import { Calculator, BookOpen, TrendingUp } from "lucide-react"

type Props = {
  params: Promise<{ slug: string; locale: Locale }>
}

// Generación de metadata dinámica para SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale } = await params
  const calc = findCalculator(slug)
  const dictionary = await getDictionary(locale)

  if (!calc) {
    return {
      title: dictionary.calculators.notFoundTitle,
    }
  }

  const titulo = dictionary.calculators[calc.titleKey as keyof typeof dictionary.calculators] as string
  const descripcion = dictionary.calculators[
    calc.descriptionKey as keyof typeof dictionary.calculators
  ] as string

  const baseUrl = localePrefix(locale)
  const canonicalUrl = `https://calcula-facil-app.vercel.app${baseUrl}/calculadoras/${slug}`

  return {
    title: titulo,
    description: descripcion,
    alternates: pageAlternates(locale, `/calculadoras/${slug}`),
    openGraph: {
      title: titulo,
      description: descripcion,
      url: canonicalUrl,
      type: "website",
    },
  }
}

export async function generateStaticParams() {
  const slugs = CALCULATORS.map((calculator) => calculator.slug)
  const locales: Locale[] = ["es", "en", "pt", "fr", "it"]

  return slugs.flatMap((slug) => locales.map((locale) => ({ slug, locale })))
}

export default async function CalculadoraPage({ params }: Props) {
  const { slug, locale } = await params
  const dictionary = await getDictionary(locale)
  const baseUrl = localePrefix(locale)

  const calc = findCalculator(slug)

  if (!calc) {
    notFound()
  }
  const titulo = dictionary.calculators[calc.titleKey as keyof typeof dictionary.calculators] as string
  const descripcion = dictionary.calculators[calc.descriptionKey as keyof typeof dictionary.calculators] as string

  // Load MDX content if available
  const content = await getCalculatorContent(slug, locale)

  // Define related calculators based on the current calculator
  const relatedCalculatorsMap: Record<string, Array<{ slug: string; title: string }>> = {
    porcentaje: [
      { slug: 'propina', title: dictionary.calculators.tip as string },
      { slug: 'imc', title: dictionary.calculators.bmi as string },
      { slug: 'interes-compuesto', title: dictionary.calculators.compoundInterest as string },
    ],
    imc: [
      { slug: 'calorias', title: dictionary.calculators.calories as string },
      { slug: 'porcentaje', title: dictionary.calculators.percentage as string },
      { slug: 'edad', title: dictionary.calculators.age as string },
    ],
    'interes-compuesto': [
      { slug: 'prestamo', title: dictionary.calculators.loan as string },
      { slug: 'porcentaje', title: dictionary.calculators.percentage as string },
      { slug: 'conversor-divisas', title: dictionary.calculators.currencyConverter as string },
    ],
  }

  const relatedCalculators = relatedCalculatorsMap[slug] || []

  return (
    <>
      {/* Scroll to Top on Mount */}
      <ScrollToTopMount />

      {/* Structured Data */}
      <CalculatorSchema
        name={titulo}
        description={descripcion}
        url={`https://calcula-facil-app.vercel.app${baseUrl}/calculadoras/${slug}`}
      />
      <BreadcrumbSchema
        items={[
          { name: dictionary.calculators.breadcrumbHome, url: `https://calcula-facil-app.vercel.app${baseUrl}` },
          { name: dictionary.calculators.breadcrumbCalculators, url: `https://calcula-facil-app.vercel.app${baseUrl}/calculadoras` },
          { name: titulo, url: `https://calcula-facil-app.vercel.app${baseUrl}/calculadoras/${slug}` },
        ]}
      />

      {/* Scroll Progress Bar */}
      <ScrollProgress />

      <main className="flex-1">
        {/* Modern Minimalist Header - Same style as Mercado */}
        <section className="relative overflow-hidden bg-background py-8">
          {/* Gradient from primary color to transparent */}
          <div className="absolute inset-0 bg-linear-to-b from-primary/20 via-primary/5 to-transparent" />

          {/* Dot Pattern - Primary Color */}
          <div
            className="absolute inset-0 opacity-[0.15]"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)`,
              backgroundSize: '24px 24px',
            }}
          />

          <div className="container relative z-10 mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              {/* Badges */}
              <div className="mb-3 flex flex-wrap justify-center gap-2">
                <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary backdrop-blur-sm">
                  <span className="mr-2 flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-1.5 w-1.5 animate-ping rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary"></span>
                  </span>
                  CalculaFácil Tools
                </div>
                {content && (
                  <>
                    <div className="inline-flex items-center rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium">
                      {content.category}
                    </div>
                    <div className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
                      {content.difficulty}
                    </div>
                  </>
                )}
              </div>

              {/* Title */}
              <h1 className="mb-2 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                {titulo}
              </h1>

              {/* Description */}
              <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
                {descripcion}
              </p>
            </div>
          </div>
        </section>

        {/* Calculator Component - Appears FIRST after header */}
        <AnimatedSection delay={0} className="container mx-auto px-4 py-8">
          <div className="mx-auto max-w-4xl">
            <CalculatorView slug={calc.slug} dictionary={dictionary} />
          </div>
        </AnimatedSection>

        {/* Educational Content Section */}
        {content && (
          <AnimatedSection delay={200} className="container mx-auto px-4 py-12">
            <CalculatorContentRenderer
              content={content}
              locale={locale}
              relatedCalculators={relatedCalculators}
              relatedTitle={dictionary.calculators.related}
            />
          </AnimatedSection>
        )}

        {/* Legal Disclaimer */}
        <AnimatedSection delay={400} className="container mx-auto px-4 py-8">
          <LegalDisclaimer />
        </AnimatedSection>
      </main>

      {/* Scroll to Top Button */}
      <ScrollToTop />
    </>
  )
}
