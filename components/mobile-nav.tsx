"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, Calculator, Home, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"

// Lista de calculadoras para el menú móvil
const calculadoras = [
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

export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Abrir menú de navegación">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Abrir menú</span>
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
          <div className="flex flex-col gap-6">
            {/* Navegación principal */}
            <nav className="flex flex-col gap-2">
              <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Navegación</h3>
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
              >
                <Home className="h-4 w-4" />
                Inicio
              </Link>
              <Link
                href="/calculadoras"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
              >
                <Calculator className="h-4 w-4" />
                Todas las Calculadoras
              </Link>
              <Link
                href="/blog"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
              >
                <BookOpen className="h-4 w-4" />
                Blog
              </Link>
            </nav>

            {/* Separador */}
            <div className="h-px bg-border" />

            {/* Lista de calculadoras */}
            <div className="flex flex-col gap-2">
              <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Calculadoras</h3>
              {calculadoras.map((calc) => (
                <Link
                  key={calc.id}
                  href={`/calculadoras/${calc.id}`}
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
