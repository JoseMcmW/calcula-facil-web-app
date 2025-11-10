/**
 * Header Component
 * Navegación principal de la aplicación
 * Incluye logo, navegación y botón de cambio de tema
 * Responsive con menú móvil
 */

import Link from "next/link"
import { Calculator } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { MobileNav } from "@/components/mobile-nav"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo y nombre */}
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Calculator className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">
            Calcula<span className="text-primary">Fácil</span>
          </span>
        </Link>

        {/* Navegación */}
        <nav className="hidden items-center gap-6 md:flex" role="navigation" aria-label="Navegación principal">
          <Link href="/" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
            Inicio
          </Link>
          <Link
            href="/calculadoras"
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            Calculadoras
          </Link>
          <Link href="/blog" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
            Blog
          </Link>
        </nav>

        {/* Acciones */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <MobileNav />
          <Button asChild variant="default" size="sm" className="hidden md:inline-flex">
            <Link href="/calculadoras">Ver Calculadoras</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
