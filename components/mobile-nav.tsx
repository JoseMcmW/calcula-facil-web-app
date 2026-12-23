"use client"

import type { Dictionary } from "@/types/dictionary"
import type { CalculatorLink } from "@/lib/calculators"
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
  labels: Dictionary["nav"]
  calculators: CalculatorLink[]
}

export function MobileNav({ locale = "es", labels, calculators }: MobileNavProps) {
  const [open, setOpen] = useState(false)
  const mounted = useMounted()
  const currentLocale = locale
  const baseUrl = currentLocale === "es" ? "" : `/${currentLocale}`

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
              {calculators.map((calc) => (
                <Link
                  key={calc.slug}
                  href={`${baseUrl}/calculadoras/${calc.slug}`}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted"
                >
                  {calc.name}
                </Link>
              ))}
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  )
}
