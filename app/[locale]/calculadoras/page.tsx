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
import { getDictionary } from "@/lib/getDictionary"
import { ItemListSchema, BreadcrumbSchema } from "@/components/structured-data"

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
  {
    id: "divisor-de-cuenta",
    titleKey: "billSplitter",
    descriptionKey: "billSplitterDescription",
    icon: DollarSign,
    categoryKey: "utilities",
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
  const baseUrl = locale === "es" ? "" : `/${locale}`

  // Agrupar calculadoras por categoría
  const categorias = Array.from(new Set(calculadoras.map((c) => c.categoryKey)))

  // Preparar items para el schema de ItemList
  const itemListItems = calculadoras.map((calc) => ({
    name: String(dictionary.calculators[calc.titleKey as keyof typeof dictionary.calculators]),
    description: String(dictionary.calculators[calc.descriptionKey as keyof typeof dictionary.calculators]),
    url: `https://calcula-facil-app.vercel.app${baseUrl}/calculadoras/${calc.id}`,
  }))

  return (
    <>
      {/* Structured Data for SEO */}
      <BreadcrumbSchema
        items={[
          { name: "Inicio", url: `https://calcula-facil-app.vercel.app${baseUrl}` },
          { name: "Calculadoras", url: `https://calcula-facil-app.vercel.app${baseUrl}/calculadoras` },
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
                Todas las Calculadoras
              </h1>

              {/* Subtitle */}
              <p className="mx-auto max-w-2xl text-base text-muted-foreground">
                Catálogo completo de herramientas gratuitas
              </p>
            </div>
          </div>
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
      </main>
    </>
  )
}
