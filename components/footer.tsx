/**
 * Footer Component
 * Pie de página con enlaces, información de copyright y espacio para AdSense
 */

import Link from "next/link"
import { Calculator } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Branding */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Calculator className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">
                Calcula<span className="text-primary">Fácil</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Herramientas de cálculo gratuitas para simplificar tu vida diaria.
            </p>
          </div>

          {/* Enlaces Calculadoras */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Calculadoras</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/calculadoras/porcentaje"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Calculadora de Porcentaje
                </Link>
              </li>
              <li>
                <Link
                  href="/calculadoras/imc"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Calculadora de IMC
                </Link>
              </li>
              <li>
                <Link
                  href="/calculadoras/interes-compuesto"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Interés Compuesto
                </Link>
              </li>
              <li>
                <Link href="/calculadoras" className="text-muted-foreground hover:text-foreground transition-colors">
                  Ver todas →
                </Link>
              </li>
            </ul>
          </div>

          {/* Enlaces Recursos */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Recursos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-foreground transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/guias" className="text-muted-foreground hover:text-foreground transition-colors">
                  Guías
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-muted-foreground hover:text-foreground transition-colors">
                  Preguntas Frecuentes
                </Link>
              </li>
            </ul>
          </div>

          {/* Enlaces Legal */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacidad" className="text-muted-foreground hover:text-foreground transition-colors">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos" className="text-muted-foreground hover:text-foreground transition-colors">
                  Términos de Uso
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-muted-foreground hover:text-foreground transition-colors">
                  Política de Cookies
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Espacio para Google AdSense */}
        <div className="mt-8 border-t border-border pt-8">
          <div className="flex min-h-[90px] items-center justify-center rounded-lg border border-dashed border-border bg-muted/50">
            <p className="text-xs text-muted-foreground">Espacio para Google AdSense (728x90)</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© {currentYear} CalculaFácil. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
