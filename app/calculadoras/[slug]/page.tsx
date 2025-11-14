/**
 * Calculadora Dynamic Page
 * Página dinámica para cada calculadora individual
 * Usa rutas dinámicas de Next.js: /calculadoras/[nombre]
 */

import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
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

// Definición de calculadoras disponibles
const calculadoras = {
  porcentaje: {
    titulo: "Calculadora de Porcentaje",
    descripcion: "Calcula porcentajes, aumentos, descuentos y proporciones de forma rápida y precisa.",
    componente: CalculadoraPorcentaje,
  },
  imc: {
    titulo: "Calculadora de IMC (Índice de Masa Corporal)",
    descripcion: "Calcula tu IMC y descubre tu estado de salud según tu peso y altura.",
    componente: CalculadoraIMC,
  },
  "interes-compuesto": {
    titulo: "Calculadora de Interés Compuesto",
    descripcion: "Calcula el crecimiento de tus inversiones con interés compuesto a lo largo del tiempo.",
    componente: CalculadoraInteresCompuesto,
  },
  "conversor-divisas": {
    titulo: "Conversor de Divisas",
    descripcion: "Convierte entre diferentes monedas del mundo con tasas de cambio actualizadas.",
    componente: CalculadoraConversorDivisas,
  },
  cientifica: {
    titulo: "Calculadora Científica",
    descripcion: "Realiza operaciones avanzadas: trigonometría, logaritmos, potencias y más.",
    componente: CalculadoraCientifica,
  },
  "conversor-unidades": {
    titulo: "Conversor de Unidades",
    descripcion: "Convierte longitud, peso, temperatura, volumen y más unidades de medida.",
    componente: CalculadoraConversorUnidades,
  },
  edad: {
    titulo: "Calculadora de Edad",
    descripcion: "Calcula tu edad exacta en años, meses, días y obtén estadísticas interesantes.",
    componente: CalculadoraEdad,
  },
  calorias: {
    titulo: "Calculadora de Calorías",
    descripcion: "Calcula tu requerimiento calórico diario según edad, peso, altura y actividad.",
    componente: CalculadoraCalorias,
  },
  propina: {
    titulo: "Calculadora de Propina",
    descripcion: "Calcula propinas y divide la cuenta entre varias personas fácilmente.",
    componente: CalculadoraPropina,
  },
  velocidad: {
    titulo: "Conversor de Velocidad",
    descripcion: "Convierte entre km/h, mph, m/s, nudos y otras unidades de velocidad.",
    componente: CalculadoraVelocidad,
  },
  prestamo: {
    titulo: "Calculadora de Préstamo",
    descripcion: "Calcula cuotas mensuales y tabla de amortización para tu préstamo.",
    componente: CalculadoraPrestamo,
  },
}

type Props = {
  params: { slug: string }
}

// Generación de metadata dinámica para SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const calc = calculadoras[slug as keyof typeof calculadoras]

  if (!calc) {
    return {
      title: "Calculadora no encontrada",
    }
  }

  const canonicalUrl = `https://calculadorafacilonline.com/calculadoras/${slug}`

  return {
    title: calc.titulo,
    description: calc.descripcion,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${calc.titulo} | CalculaFácil`,
      description: calc.descripcion,
      url: canonicalUrl,
      type: "website",
      images: [
        {
          url: `/api/og?type=calculator&slug=${slug}`,
          width: 1200,
          height: 630,
          alt: calc.titulo,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${calc.titulo} | CalculaFácil`,
      description: calc.descripcion,
      images: [`/api/og?type=calculator&slug=${slug}`],
    },
  }
}

// Generación de rutas estáticas en build time
export function generateStaticParams() {
  return Object.keys(calculadoras).map((slug) => ({
    slug,
  }))
}

export default async function CalculadoraPage({ params }: Props) {
  const { slug } = await params
  const calc = calculadoras[slug as keyof typeof calculadoras]

  // Si la calculadora no existe, mostrar 404
  if (!calc) {
    notFound()
  }

  const ComponenteCalculadora = calc.componente
  const canonicalUrl = `https://calculadorafacilonline.com/calculadoras/${slug}`

  return (
    <div className="flex min-h-screen flex-col">
      {/* Structured Data for SEO */}
      <CalculatorSchema name={calc.titulo} description={calc.descripcion} url={canonicalUrl} />
      <BreadcrumbSchema
        items={[
          { name: "Inicio", url: "https://calculadorafacilonline.com" },
          { name: "Calculadoras", url: "https://calculadorafacilonline.com/calculadoras" },
          { name: calc.titulo, url: canonicalUrl },
        ]}
      />

      <Header />

      <main className="flex-1">
        {/* Hero con título y descripción */}
        <section className="border-b border-border bg-muted/30 py-8">
          <div className="container mx-auto px-4">
            <h1 className="mb-3 text-3xl font-bold text-balance md:text-4xl">{calc.titulo}</h1>
            <p className="text-muted-foreground text-pretty md:text-lg">{calc.descripcion}</p>
          </div>
        </section>

        {/* Contenedor principal con calculadora y ads */}
        <section className="container mx-auto px-4 py-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
            {/* Calculadora */}
            <div className="space-y-6">
              <ComponenteCalculadora />
              {/* Legal Disclaimer */}
              <LegalDisclaimer />
            </div>

            {/* Sidebar con AdSense */}
            <aside className="space-y-6">
              <AdSenseSpace size="rectangle" />
              <AdSenseSpace size="rectangle" />
            </aside>
          </div>
        </section>

        {/* AdSense bottom */}
        <section className="container mx-auto px-4 py-6">
          <AdSenseSpace size="leaderboard" className="mx-auto max-w-4xl" />
        </section>
      </main>

      <Footer />
    </div>
  )
}
