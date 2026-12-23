/**
 * Header Component with i18n support
 * Navegación principal de la aplicación con soporte multiidioma
 * Incluye logo, navegación, selector de idioma y botón de cambio de tema
 * Responsive con menú móvil
 */

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Calculator } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { MobileNav } from "@/components/mobile-nav"
import { LanguageSwitcher } from "@/components/language-switcher"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/config/i18n.config"

interface HeaderProps {
  locale?: Locale
}

export function Header({ locale = "es" }: HeaderProps) {
  const pathname = usePathname()

  // Obtener el locale del pathname si no se proporciona
  const currentLocale = locale || (pathname?.split("/")[1] as Locale) || "es"

  // Base URLs para navegación
  const baseUrl = currentLocale === "es" ? "" : `/${currentLocale}`

  // Textos por idioma
  const navLabels: Record<Locale, { home: string; calculators: string; mercados: string; noticias: string; seeCalculators: string }> = {
    es: {
      home: "Inicio",
      calculators: "Calculadoras",
      mercados: "Mercados",
      noticias: "Noticias",
      seeCalculators: "Ver Calculadoras",
    },
    en: {
      home: "Home",
      calculators: "Calculators",
      mercados: "Markets",
      noticias: "News",
      seeCalculators: "View Calculators",
    },
    pt: {
      home: "Início",
      calculators: "Calculadoras",
      mercados: "Mercados",
      noticias: "Notícias",
      seeCalculators: "Ver Calculadoras",
    },
    fr: {
      home: "Accueil",
      calculators: "Calculatrices",
      mercados: "Marchés",
      noticias: "Actualités",
      seeCalculators: "Voir les Calculatrices",
    },
    it: {
      home: "Home",
      calculators: "Calcolatrici",
      mercados: "Mercati",
      noticias: "Notizie",
      seeCalculators: "Visualizza Calcolatrici",
    },
  }

  const labels = navLabels[currentLocale]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo y nombre */}
        <Link href={baseUrl || "/"} className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Calculator className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">
            Calcula<span className="text-primary">Fácil</span>
          </span>
        </Link>

        {/* Navegación */}
        <nav className="hidden items-center gap-6 lg:flex" role="navigation" aria-label={`${currentLocale === "es" ? "Navegación" : "Navigation"} principal`}>
          <Link
            href={baseUrl || "/"}
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            {labels.home}
          </Link>
          <Link
            href={`${baseUrl}/calculadoras`}
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            {labels.calculators}
          </Link>
          <Link
            href={`${baseUrl}/mercados`}
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            {labels.mercados}
          </Link>
          <Link
            href={`${baseUrl}/noticias`}
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            {labels.noticias}
          </Link>
        </nav>

        {/* Acciones */}
        <div className="flex items-center gap-2">
          <LanguageSwitcher currentLocale={currentLocale} />
          <ThemeToggle />
          <MobileNav locale={currentLocale} />
          <Button asChild variant="default" size="sm" className="hidden lg:inline-flex">
            <Link href={`${baseUrl}/calculadoras`}>{labels.seeCalculators}</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
