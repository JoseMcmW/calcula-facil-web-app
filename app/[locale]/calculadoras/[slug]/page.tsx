/**
 * Calculadora Dynamic Page with i18n support
 * Página dinámica para cada calculadora individual con soporte multiidioma
 * Usa rutas dinámicas de Next.js: /[locale]/calculadoras/[slug]
 */

import { notFound } from "next/navigation"
import type { Locale } from "@/config/i18n.config"
import { AdSenseSpace } from "@/components/adsense-space"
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
import { CalculatorSchema, BreadcrumbSchema } from "@/components/structured-data"
import type { Metadata } from "next"
import { getDictionary } from "@/lib/getDictionary"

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

  return (
    <>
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

      <main className="flex-1">
        {/* Header Section */}
        <section className="container mx-auto px-4 py-16 md:py-24">
          <div className="mx-auto max-w-3xl">
            <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">{titulo}</h1>
            <p className="text-lg text-muted-foreground">{descripcion}</p>
          </div>
        </section>

        {/* AdSense Space */}
        <section className="container mx-auto px-4 py-4">
          <AdSenseSpace size="leaderboard" className="mx-auto max-w-4xl" />
        </section>

        {/* Calculadora Component */}
        <section className="container mx-auto px-4 py-8">
          <div className="mx-auto max-w-4xl">
            <Component dictionary={dictionary} />
          </div>
        </section>

        {/* AdSense Space */}
        <section className="container mx-auto px-4 py-8">
          <AdSenseSpace size="rectangle" className="mx-auto" />
        </section>

        {/* Legal Disclaimer */}
        <section className="container mx-auto px-4 pb-8">
          <div className="mx-auto max-w-4xl">
            <LegalDisclaimer dictionary={dictionary} />
          </div>
        </section>
      </main>
    </>
  )
}
