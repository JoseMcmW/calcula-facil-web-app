"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, Calculator, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { Locale } from "@/config/i18n.config"
import { useMounted } from "@/hooks/use-mounted"

interface MobileNavProps {
  locale?: Locale
}

// Lista de calculadoras para el menú móvil con soporte multiidioma
const calculadorasEs = [
  { id: "porcentaje", nombre: "Calculadora de Porcentaje" },
  { id: "imc", nombre: "Calculadora de IMC" },
  { id: "interes-compuesto", nombre: "Interés Compuesto" },
  { id: "conversor-divisas", nombre: "Conversor de Divisas" },
  { id: "cientifica", nombre: "Calculadora Científica" },
  { id: "conversor-unidades", nombre: "Conversor de Unidades" },
  { id: "edad", nombre: "Calculadora de Edad" },
  { id: "calorias", nombre: "Calculadora de Calorías" },
  { id: "propina", nombre: "Calculadora de Propina" },
  { id: "velocidad", nombre: "Conversor de Velocidad" },
  { id: "prestamo", nombre: "Calculadora de Préstamo" },
]

const calculadorasEn = [
  { id: "porcentaje", nombre: "Percentage Calculator" },
  { id: "imc", nombre: "BMI Calculator" },
  { id: "interes-compuesto", nombre: "Compound Interest" },
  { id: "conversor-divisas", nombre: "Currency Converter" },
  { id: "cientifica", nombre: "Scientific Calculator" },
  { id: "conversor-unidades", nombre: "Unit Converter" },
  { id: "edad", nombre: "Age Calculator" },
  { id: "calorias", nombre: "Calorie Calculator" },
  { id: "propina", nombre: "Tip Calculator" },
  { id: "velocidad", nombre: "Speed Converter" },
  { id: "prestamo", nombre: "Loan Calculator" },
]

const calculadorasPt = [
  { id: "porcentaje", nombre: "Calculadora de Porcentagem" },
  { id: "imc", nombre: "Calculadora de IMC" },
  { id: "interes-compuesto", nombre: "Juros Compostos" },
  { id: "conversor-divisas", nombre: "Conversor de Moedas" },
  { id: "cientifica", nombre: "Calculadora Científica" },
  { id: "conversor-unidades", nombre: "Conversor de Unidades" },
  { id: "edad", nombre: "Calculadora de Idade" },
  { id: "calorias", nombre: "Calculadora de Calorias" },
  { id: "propina", nombre: "Calculadora de Gorjeta" },
  { id: "velocidad", nombre: "Conversor de Velocidade" },
  { id: "prestamo", nombre: "Calculadora de Empréstimo" },
]

const calculadorasFr = [
  { id: "porcentaje", nombre: "Calculatrice de Pourcentage" },
  { id: "imc", nombre: "Calculatrice IMC" },
  { id: "interes-compuesto", nombre: "Intérêt Composé" },
  { id: "conversor-divisas", nombre: "Convertisseur de Devises" },
  { id: "cientifica", nombre: "Calculatrice Scientifique" },
  { id: "conversor-unidades", nombre: "Convertisseur d'Unités" },
  { id: "edad", nombre: "Calculatrice d'Âge" },
  { id: "calorias", nombre: "Calculatrice de Calories" },
  { id: "propina", nombre: "Calculatrice de Pourboire" },
  { id: "velocidad", nombre: "Convertisseur de Vitesse" },
  { id: "prestamo", nombre: "Calculatrice de Prêt" },
]

const calculadorasIt = [
  { id: "porcentaje", nombre: "Calcolatore di Percentuale" },
  { id: "imc", nombre: "Calcolatore di IMC" },
  { id: "interes-compuesto", nombre: "Interesse Composto" },
  { id: "conversor-divisas", nombre: "Convertitore di Valute" },
  { id: "cientifica", nombre: "Calcolatore Scientifico" },
  { id: "conversor-unidades", nombre: "Convertitore di Unità" },
  { id: "edad", nombre: "Calcolatore di Età" },
  { id: "calorias", nombre: "Calcolatore di Calorie" },
  { id: "propina", nombre: "Calcolatore di Mancia" },
  { id: "velocidad", nombre: "Convertitore di Velocità" },
  { id: "prestamo", nombre: "Calcolatore di Prestito" },
]

const calculadorasByLocale: Record<Locale, typeof calculadorasEs> = {
  es: calculadorasEs,
  en: calculadorasEn,
  pt: calculadorasPt,
  fr: calculadorasFr,
  it: calculadorasIt,
}

const navLabelsByLocale: Record<
  Locale,
  { menu: string; navigation: string; allCalculators: string; calculators: string; mercados: string; noticias: string; home: string }
> = {
  es: { menu: "Abrir menú", navigation: "Navegación", allCalculators: "Todas las Calculadoras", calculators: "Calculadoras", mercados: "Mercados", noticias: "Noticias", home: "Inicio" },
  en: { menu: "Open menu", navigation: "Navigation", allCalculators: "All Calculators", calculators: "Calculators", mercados: "Markets", noticias: "News", home: "Home" },
  pt: { menu: "Abrir menu", navigation: "Navegação", allCalculators: "Todas as Calculadoras", calculators: "Calculadoras", mercados: "Mercados", noticias: "Notícias", home: "Início" },
  fr: { menu: "Ouvrir le menu", navigation: "Navigation", allCalculators: "Toutes les Calculatrices", calculators: "Calculatrices", mercados: "Marchés", noticias: "Actualités", home: "Accueil" },
  it: { menu: "Apri menu", navigation: "Navigazione", allCalculators: "Tutte le Calcolatrici", calculators: "Calcolatrici", mercados: "Mercati", noticias: "Notizie", home: "Home" },
}

export function MobileNav({ locale = "es" }: MobileNavProps) {
  const [open, setOpen] = useState(false)
  const mounted = useMounted()
  const currentLocale = locale
  const baseUrl = currentLocale === "es" ? "" : `/${currentLocale}`
  const calculadoras = calculadorasByLocale[currentLocale]
  const labels = navLabelsByLocale[currentLocale]

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" className="lg:hidden" aria-label={labels.menu} disabled>
        <Menu className="h-5 w-5" />
        <span className="sr-only">{labels.menu}</span>
      </Button>
    )
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label={labels.menu}>
          <Menu className="h-5 w-5" />
          <span className="sr-only">{labels.menu}</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] sm:w-[350px]">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Calculator className="h-5 w-5 text-primary-foreground" />
            </div>
            <span>
              Calcula<span className="text-primary">Fácil</span>
            </span>
          </SheetTitle>
        </SheetHeader>

        <ScrollArea className="my-4 h-[calc(100vh-8rem)] pb-10">
          <div className="flex flex-col gap-6 px-3">
            {/* Navegación principal */}
            <nav className="flex flex-col gap-2">
              <h3 className="mb-2 text-sm font-semibold text-muted-foreground">{labels.navigation}</h3>
              <Link
                href={baseUrl || "/"}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
              >
                <Home className="h-4 w-4" />
                {labels.home}
              </Link>
              <Link
                href={`${baseUrl}/calculadoras`}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
              >
                <Calculator className="h-4 w-4" />
                {labels.allCalculators}
              </Link>
              <Link
                href={`${baseUrl}/mercados`}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                {labels.mercados}
              </Link>
              <Link
                href={`${baseUrl}/noticias`}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>
                {labels.noticias}
              </Link>
            </nav>

            {/* Separador */}
            <div className="h-px bg-border" />

            {/* Lista de calculadoras */}
            <div className="flex flex-col gap-2">
              <h3 className="mb-2 text-sm font-semibold text-muted-foreground">{labels.calculators}</h3>
              {calculadoras.map((calc) => (
                <Link
                  key={calc.id}
                  href={`${baseUrl}/calculadoras/${calc.id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted"
                >
                  {calc.nombre}
                </Link>
              ))}
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  )
}
