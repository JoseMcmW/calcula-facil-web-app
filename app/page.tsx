/**
 * Home Page
 * Página principal de CalculaFácil
 * Incluye hero, calculadoras destacadas y secciones informativas
 */

import Link from "next/link"
import { ArrowRight, Calculator, TrendingUp, Heart, DollarSign, Percent, Scale } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AdSenseSpace } from "@/components/adsense-space"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
              Calculadoras <span className="text-primary">rápidas y precisas</span> para todos
            </h1>
            <p className="mb-8 text-lg text-muted-foreground text-pretty md:text-xl">
              Herramientas gratuitas de cálculo para matemáticas, finanzas, salud y más. Sin instalación, sin registro.
              Simplemente calcula.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/calculadoras">
                  Ver Todas las Calculadoras
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                <Link href="#populares">Explorar Populares</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Espacio para AdSense - Leaderboard */}
        <section className="container mx-auto px-4 py-4">
          <AdSenseSpace size="leaderboard" className="mx-auto max-w-4xl" />
        </section>

        {/* Calculadoras Populares */}
        <section id="populares" className="container mx-auto px-4 py-16">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-balance">Calculadoras más utilizadas</h2>
            <p className="text-muted-foreground text-pretty">Las herramientas favoritas de nuestra comunidad</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Calculadora de Porcentaje */}
            <Card className="group transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Percent className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Calculadora de Porcentaje</CardTitle>
                <CardDescription>Calcula porcentajes, aumentos, descuentos y proporciones fácilmente</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="ghost" className="w-full justify-start group-hover:text-primary">
                  <Link href="/calculadoras/porcentaje">
                    Usar calculadora
                    <ArrowRight className="ml-auto h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Calculadora de IMC */}
            <Card className="group transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Heart className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Calculadora de IMC</CardTitle>
                <CardDescription>Calcula tu Índice de Masa Corporal y conoce tu estado de salud</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="ghost" className="w-full justify-start group-hover:text-primary">
                  <Link href="/calculadoras/imc">
                    Usar calculadora
                    <ArrowRight className="ml-auto h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Interés Compuesto */}
            <Card className="group transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Interés Compuesto</CardTitle>
                <CardDescription>Calcula el crecimiento de tus inversiones con interés compuesto</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="ghost" className="w-full justify-start group-hover:text-primary">
                  <Link href="/calculadoras/interes-compuesto">
                    Usar calculadora
                    <ArrowRight className="ml-auto h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Conversor de Divisas */}
            <Card className="group transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <DollarSign className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Conversor de Divisas</CardTitle>
                <CardDescription>Convierte entre diferentes monedas con tasas actualizadas</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="ghost" className="w-full justify-start group-hover:text-primary">
                  <Link href="/calculadoras/conversor-divisas">
                    Usar calculadora
                    <ArrowRight className="ml-auto h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Calculadora Científica */}
            <Card className="group transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Calculator className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Calculadora Científica</CardTitle>
                <CardDescription>Calculadora avanzada con funciones trigonométricas y logarítmicas</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="ghost" className="w-full justify-start group-hover:text-primary">
                  <Link href="/calculadoras/cientifica">
                    Usar calculadora
                    <ArrowRight className="ml-auto h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Conversor de Unidades */}
            <Card className="group transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Scale className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Conversor de Unidades</CardTitle>
                <CardDescription>Convierte longitud, peso, temperatura y más unidades</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="ghost" className="w-full justify-start group-hover:text-primary">
                  <Link href="/calculadoras/conversor-unidades">
                    Usar calculadora
                    <ArrowRight className="ml-auto h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/calculadoras">
                Ver todas las calculadoras
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Características */}
        <section className="bg-muted/50 py-16">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-balance">¿Por qué elegir CalculaFácil?</h2>
              <p className="text-muted-foreground text-pretty">Diseñado para ser rápido, preciso y fácil de usar</p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Calculator className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">100% Gratuito</h3>
                <p className="text-muted-foreground text-pretty">
                  Todas nuestras calculadoras son completamente gratuitas, sin límites ni restricciones
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Resultados Precisos</h3>
                <p className="text-muted-foreground text-pretty">
                  Algoritmos probados y validados para garantizar cálculos exactos
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Fácil de Usar</h3>
                <p className="text-muted-foreground text-pretty">
                  Interfaz intuitiva y responsive que funciona en cualquier dispositivo
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Espacio para AdSense - Rectangle */}
        <section className="container mx-auto px-4 py-8">
          <AdSenseSpace size="rectangle" className="mx-auto" />
        </section>
      </main>

      <Footer />
    </div>
  )
}
