/**
 * Calculadoras List Page
 * Catálogo completo de todas las calculadoras disponibles
 * Organizado por categorías con búsqueda y filtros
 */

import Link from "next/link"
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
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AdSenseSpace } from "@/components/adsense-space"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Todas las Calculadoras",
  description: "Catálogo completo de calculadoras gratuitas para matemáticas, finanzas, salud, conversiones y más.",
  openGraph: {
    title: "Todas las Calculadoras | CalculaFácil",
    description: "Catálogo completo de calculadoras gratuitas para matemáticas, finanzas, salud, conversiones y más.",
  },
}

// Tipo para definir calculadoras
type Calculadora = {
  id: string
  nombre: string
  descripcion: string
  icono: typeof Calculator
  categoria: string
}

// Lista de todas las calculadoras disponibles
const calculadoras: Calculadora[] = [
  {
    id: "porcentaje",
    nombre: "Calculadora de Porcentaje",
    descripcion: "Calcula porcentajes, aumentos y descuentos",
    icono: Percent,
    categoria: "Matemáticas",
  },
  {
    id: "imc",
    nombre: "Calculadora de IMC",
    descripcion: "Índice de Masa Corporal y estado de salud",
    icono: Heart,
    categoria: "Salud",
  },
  {
    id: "interes-compuesto",
    nombre: "Interés Compuesto",
    descripcion: "Crecimiento de inversiones a largo plazo",
    icono: TrendingUp,
    categoria: "Finanzas",
  },
  {
    id: "conversor-divisas",
    nombre: "Conversor de Divisas",
    descripcion: "Conversión entre diferentes monedas",
    icono: DollarSign,
    categoria: "Finanzas",
  },
  {
    id: "cientifica",
    nombre: "Calculadora Científica",
    descripcion: "Funciones trigonométricas y logarítmicas",
    icono: Calculator,
    categoria: "Matemáticas",
  },
  {
    id: "conversor-unidades",
    nombre: "Conversor de Unidades",
    descripcion: "Longitud, peso, temperatura y más",
    icono: Scale,
    categoria: "Conversiones",
  },
  {
    id: "edad",
    nombre: "Calculadora de Edad",
    descripcion: "Calcula tu edad exacta en años, meses y días",
    icono: Clock,
    categoria: "Utilidades",
  },
  {
    id: "calorias",
    nombre: "Calculadora de Calorías",
    descripcion: "Calcula tu ingesta calórica diaria",
    icono: Thermometer,
    categoria: "Salud",
  },
  {
    id: "propina",
    nombre: "Calculadora de Propina",
    descripcion: "Calcula propinas y división de cuenta",
    icono: DollarSign,
    categoria: "Utilidades",
  },
  {
    id: "velocidad",
    nombre: "Conversor de Velocidad",
    descripcion: "Convierte km/h, mph, m/s y más",
    icono: Zap,
    categoria: "Conversiones",
  },
  {
    id: "prestamo",
    nombre: "Calculadora de Préstamo",
    descripcion: "Calcula cuotas y amortización",
    icono: PieChart,
    categoria: "Finanzas",
  },
]

// Agrupar calculadoras por categoría
const categorias = Array.from(new Set(calculadoras.map((c) => c.categoria)))

export default function CalculadorasPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border bg-muted/30 py-12">
          <div className="container mx-auto px-4">
            <h1 className="mb-4 text-4xl font-bold text-balance">Todas las Calculadoras</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Encuentra la herramienta perfecta para tus cálculos. {calculadoras.length} calculadoras disponibles.
            </p>
          </div>
        </section>

        {/* Espacio para AdSense */}
        <section className="container mx-auto px-4 py-6">
          <AdSenseSpace size="leaderboard" className="mx-auto max-w-4xl" />
        </section>

        {/* Calculadoras por categoría */}
        <section className="container mx-auto px-4 py-12">
          {categorias.map((categoria) => {
            const calculadorasCategoria = calculadoras.filter((c) => c.categoria === categoria)

            return (
              <div key={categoria} className="mb-16">
                <h2 className="mb-6 text-2xl font-bold">{categoria}</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {calculadorasCategoria.map((calc) => {
                    const Icono = calc.icono
                    return (
                      <Card key={calc.id} className="group transition-shadow hover:shadow-lg">
                        <CardHeader>
                          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Icono className="h-6 w-6" />
                          </div>
                          <CardTitle className="text-xl">{calc.nombre}</CardTitle>
                          <CardDescription>{calc.descripcion}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <Button asChild variant="ghost" className="w-full justify-start group-hover:text-primary">
                            <Link href={`/calculadoras/${calc.id}`}>Usar calculadora →</Link>
                          </Button>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </section>

        {/* Espacio para AdSense */}
        <section className="container mx-auto px-4 py-6">
          <AdSenseSpace size="rectangle" className="mx-auto" />
        </section>
      </main>

      <Footer />
    </div>
  )
}
