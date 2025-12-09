/**
 * Calculadora Dynamic Page with i18n support
 * Página dinámica para cada calculadora individual con soporte multiidioma
 * Usa rutas dinámicas de Next.js: /[locale]/calculadoras/[slug]
 */

import { notFound } from "next/navigation"
import type { Locale } from "@/config/i18n.config"
import { AdSenseSpace } from "@/components/adsense-space"
import { ADSENSE_SLOTS } from "@/lib/adsense"
import { LegalDisclaimer } from "@/components/legal-disclaimer"
import { CalculadoraPorcentaje } from "@/components/calculadoras/calculadora-porcentaje"
import { CalculadoraIMC } from "@/components/calculadoras/calculadora-imc"
import { CalculadoraInteresCompuesto } from "@/components/calculadoras/calculadora-interes-compuesto"
import { CalculadoraConversorDivisas } from "@/components/calculadoras/calculadora-conversor-divisas"
import { CalculadoraCientifica } from "@/components/calculadoras/calculadora-cientifica"
import { CalculadoraConversorUnidades } from "@/components/calculadoras/calculadora-conversor-unidades"
import { CalculadoraEdad } from "@/components/calculadoras/calculadora-edad"
import { CalculadoraCalorias } from "@/components/calculadoras/calculadora-calorias"
import { CalculadoraPropina } from "@/components/calculadoras/calculadora-propina"
import { CalculadoraVelocidad } from "@/components/calculadoras/calculadora-velocidad"
import { CalculadoraPrestamo } from "@/components/calculadoras/calculadora-prestamo"
import { CalculadoraDivisorCuenta } from "@/components/calculadoras/calculadora-divisor-cuenta"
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

// Definición de calculadoras disponibles
const calculadoras = {
  porcentaje: {
    titleKey: "percentage",
    descriptionKey: "percentageDescription",
    componente: CalculadoraPorcentaje,
  },
  imc: {
    titleKey: "bmi",
    descriptionKey: "bmiDescription",
    componente: CalculadoraIMC,
  },
  "interes-compuesto": {
    titleKey: "compoundInterest",
    descriptionKey: "compoundInterestDescription",
    componente: CalculadoraInteresCompuesto,
  },
  "conversor-divisas": {
    titleKey: "currencyConverter",
    descriptionKey: "currencyConverterDescription",
    componente: CalculadoraConversorDivisas,
  },
  cientifica: {
    titleKey: "scientific",
    descriptionKey: "scientificDescription",
    componente: CalculadoraCientifica,
  },
  "conversor-unidades": {
    titleKey: "unitConverter",
    descriptionKey: "unitConverterDescription",
    componente: CalculadoraConversorUnidades,
  },
  edad: {
    titleKey: "age",
    descriptionKey: "ageDescription",
    componente: CalculadoraEdad,
  },
  calorias: {
    titleKey: "calories",
    descriptionKey: "caloriesDescription",
    componente: CalculadoraCalorias,
  },
  propina: {
    titleKey: "tip",
    descriptionKey: "tipDescription",
    componente: CalculadoraPropina,
  },
  velocidad: {
    titleKey: "speed",
    descriptionKey: "speedDescription",
    componente: CalculadoraVelocidad,
  },
  prestamo: {
    titleKey: "loan",
    descriptionKey: "loanDescription",
    componente: CalculadoraPrestamo,
  },
  "divisor-de-cuenta": {
    titleKey: "billSplitter",
    descriptionKey: "billSplitterDescription",
    componente: CalculadoraDivisorCuenta,
  },
}

type Props = {
  params: Promise<{ slug: string; locale: Locale }>
}

// Generación de metadata dinámica para SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale } = await params
  const calc = calculadoras[slug as keyof typeof calculadoras]
  const dictionary = await getDictionary(locale)

  if (!calc) {
    return {
      title: locale === "es" ? "Calculadora no encontrada" : "Calculator not found",
    }
  }

  const titulo = dictionary.calculators[calc.titleKey as keyof typeof dictionary.calculators] as string
  const descripcion = dictionary.calculators[
    calc.descriptionKey as keyof typeof dictionary.calculators
  ] as string

  const baseUrl = locale === "es" ? "" : `/${locale}`
  const canonicalUrl = `https://calculadorafacilonline.com${baseUrl}/calculadoras/${slug}`

  return {
    title: titulo,
    description: descripcion,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        es: `https://calculadorafacilonline.com/calculadoras/${slug}`,
        en: `https://calculadorafacilonline.com/en/calculadoras/${slug}`,
        pt: `https://calculadorafacilonline.com/pt/calculadoras/${slug}`,
        fr: `https://calculadorafacilonline.com/fr/calculadoras/${slug}`,
        it: `https://calculadorafacilonline.com/it/calculadoras/${slug}`,
      },
    },
    openGraph: {
      title: titulo,
      description: descripcion,
      url: canonicalUrl,
      type: "website",
    },
  }
}

export async function generateStaticParams() {
  const slugs = Object.keys(calculadoras)
  const locales: Locale[] = ["es", "en", "pt", "fr", "it"]

  return slugs.flatMap((slug) => locales.map((locale) => ({ slug, locale })))
}

export default async function CalculadoraPage({ params }: Props) {
  const { slug, locale } = await params
  const dictionary = await getDictionary(locale)
  const baseUrl = locale === "es" ? "" : `/${locale}`

  const calc = calculadoras[slug as keyof typeof calculadoras]

  if (!calc) {
    notFound()
  }

  const Component = calc.componente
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
        url={`https://calculadorafacilonline.com${baseUrl}/calculadoras/${slug}`}
      />
      <BreadcrumbSchema
        items={[
          { name: "Inicio", url: `https://calculadorafacilonline.com${baseUrl}` },
          { name: "Calculadoras", url: `https://calculadorafacilonline.com${baseUrl}/calculadoras` },
          { name: titulo, url: `https://calculadorafacilonline.com${baseUrl}/calculadoras/${slug}` },
        ]}
      />

      {/* Scroll Progress Bar */}
      <ScrollProgress />

      <main className="flex-1">
        {/* Modern Minimalist Header - Same style as Mercado */}
        <section className="relative overflow-hidden bg-background py-8">
          {/* Gradient from primary color to transparent */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-primary/5 to-transparent" />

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
              <div className="mb-3 flex justify-center gap-2">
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
            <Component dictionary={dictionary} />
          </div>
        </AnimatedSection>

        {/* AdSense Space after Calculator */}
        <AnimatedSection delay={100}>
          <div className="container mx-auto px-4 py-4">
            <AdSenseSpace adSlot={ADSENSE_SLOTS.CALCULATOR_DETAIL.TOP} />
          </div>
        </AnimatedSection>

        {/* Educational Content Section */}
        {content && (
          <AnimatedSection delay={200} className="container mx-auto px-4 py-12">
            <CalculatorContentRenderer
              content={content}
              locale={locale}
              relatedCalculators={relatedCalculators}
            />
          </AnimatedSection>
        )}

        {/* AdSense Space after Content */}
        {content && (
          <AnimatedSection delay={300}>
            <div className="container mx-auto px-4 py-4">
              <AdSenseSpace adSlot={ADSENSE_SLOTS.CALCULATOR_DETAIL.BOTTOM} />
            </div>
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
