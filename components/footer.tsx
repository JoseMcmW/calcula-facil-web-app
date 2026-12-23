/**
 * Footer Component with i18n support
 * Pie de página con enlaces, información de copyright y soporte multiidioma
 */

"use client"

import type { Dictionary } from "@/types/dictionary"
import type { CalculatorLink } from "@/lib/calculators"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Calculator } from "lucide-react"
import type { Locale } from "@/config/i18n.config"

interface FooterProps {
  locale?: Locale
  texts: Dictionary["footer"]
  calculators: CalculatorLink[]
}

export function Footer({ locale = "es", texts, calculators }: FooterProps) {
  const pathname = usePathname()
  const currentYear = new Date().getFullYear()

  // Obtener el locale del pathname si no se proporciona
  const currentLocale = locale || (pathname?.split("/")[1] as Locale) || "es"
  const baseUrl = currentLocale === "es" ? "" : `/${currentLocale}`

  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Branding */}
          <div className="md:col-span-1">
            <Link href={baseUrl || "/"} className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Calculator className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">
                Calcula<span className="text-primary">Fácil</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">{texts.description}</p>
          </div>

          {/* Enlaces Calculadoras */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">{texts.calculators}</h3>
            <ul className="space-y-2 text-sm">
              {calculators.map((calc) => (
                <li key={calc.slug}>
                  <Link
                    href={`${baseUrl}/calculadoras/${calc.slug}`}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {calc.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={`${baseUrl}/calculadoras`}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {texts.seeAll}
                </Link>
              </li>
            </ul>
          </div>

          {/* Enlaces Recursos */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">{texts.resources}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href={`${baseUrl}/faq`}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {texts.faq}
                </Link>
              </li>
            </ul>
          </div>

          {/* Enlaces Legal */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">{texts.legal}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href={`${baseUrl}/privacidad`}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {texts.privacy}
                </Link>
              </li>
              <li>
                <Link
                  href={`${baseUrl}/terminos`}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {texts.terms}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>
            © {currentYear} CalculaFácil. {texts.copyright}
          </p>
        </div>
      </div>
    </footer>
  )
}
