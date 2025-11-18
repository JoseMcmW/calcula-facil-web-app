/**
 * Calculadoras List Page with i18n support
 * Catálogo completo de todas las calculadoras disponibles
 * Organizado por categorías
 */

import Link from "next/link"
import type { Locale } from "@/config/i18n.config"
import type { Metadata } from "next"
import {
  Calculator,
  Percent,
  Heart,
  TrendingUp,
  DollarSign,
  Scale,
  Clock,
  Thermometer,
  Zap,
  PieChart,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AdSenseSpace } from "@/components/adsense-space"
import { getDictionary } from "@/lib/getDictionary"

// Tipo para definir calculadoras
type Calculadora = {
  id: string
  titleKey: string
  descriptionKey: string
  icon: typeof Calculator
  categoryKey: string
}

// Lista de todas las calculadoras disponibles
const calculadoras: Calculadora[] = [
  {
    id: "porcentaje",
    titleKey: "percentage",
    descriptionKey: "percentageDescription",
    icon: Percent,
    categoryKey: "mathematics",
  },
  {
    id: "imc",
    titleKey: "bmi",
    descriptionKey: "bmiDescription",
    icon: Heart,
    categoryKey: "health",
  },
  {
    id: "interes-compuesto",
    titleKey: "compoundInterest",
    descriptionKey: "compoundInterestDescription",
    icon: TrendingUp,
    categoryKey: "finance",
  },
  {
    id: "conversor-divisas",
    titleKey: "currencyConverter",
    descriptionKey: "currencyConverterDescription",
    icon: DollarSign,
    categoryKey: "finance",
  },
  {
    id: "cientifica",
    titleKey: "scientific",
    descriptionKey: "scientificDescription",
    icon: Calculator,
    categoryKey: "mathematics",
  },
  {
    id: "conversor-unidades",
    titleKey: "unitConverter",
    descriptionKey: "unitConverterDescription",
    icon: Scale,
    categoryKey: "conversions",
  },
  {
    id: "edad",
    titleKey: "age",
    descriptionKey: "ageDescription",
    icon: Clock,
    categoryKey: "utilities",
  },
  {
    id: "calorias",
    titleKey: "calories",
    descriptionKey: "caloriesDescription",
    icon: Thermometer,
    categoryKey: "health",
  },
  {
    id: "propina",
    titleKey: "tip",
    descriptionKey: "tipDescription",
    icon: DollarSign,
    categoryKey: "utilities",
  },
  {
    id: "velocidad",
    titleKey: "speed",
    descriptionKey: "speedDescription",
    icon: Zap,
    categoryKey: "conversions",
  },
  {
    id: "prestamo",
    titleKey: "loan",
    descriptionKey: "loanDescription",
    icon: PieChart,
    categoryKey: "finance",
  },
]

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const dictionary = await getDictionary(locale)
  const baseUrl = locale === "es" ? "" : `/${locale}`

  return {
    title: dictionary.calculators.allCalculators,
    description: dictionary.calculators.allCalculatorsDescription,
    alternates: {
      canonical: `https://calculadorafacilonline.com${baseUrl}/calculadoras`,
      languages: {
        es: `https://calculadorafacilonline.com/calculadoras`,
        en: `https://calculadorafacilonline.com/en/calculadoras`,
        pt: `https://calculadorafacilonline.com/pt/calculadoras`,
        fr: `https://calculadorafacilonline.com/fr/calculadoras`,
        it: `https://calculadorafacilonline.com/it/calculadoras`,
      },
    },
  }
}

export default async function CalculadorasPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const dictionary = await getDictionary(locale)
  const baseUrl = locale === "es" ? "" : `/${locale}`

  // Agrupar calculadoras por categoría
  const categorias = Array.from(new Set(calculadoras.map((c) => c.categoryKey)))

  return (
    <>
      <main className="flex-1">
        {/* Header Section */}
        <section className="container mx-auto px-4 py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
              {dictionary.calculators.allCalculators}
            </h1>
            <p className="mb-8 text-lg text-muted-foreground">
              {dictionary.calculators.allCalculatorsDescription}
            </p>
          </div>
        </section>

        {/* AdSense Space */}
        <section className="container mx-auto px-4 py-4">
          <AdSenseSpace size="leaderboard" className="mx-auto max-w-4xl" />
        </section>

        {/* Calculadoras por categoría */}
        {categorias.map((categoria) => {
          const calcPorCategoria = calculadoras.filter((c) => c.categoryKey === categoria)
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
                      key={calc.id}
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
                          <Link href={`${baseUrl}/calculadoras/${calc.id}`}>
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

        {/* AdSense Space */}
        <section className="container mx-auto px-4 py-8">
          <AdSenseSpace size="rectangle" className="mx-auto" />
        </section>
      </main>
    </>
  )
}
