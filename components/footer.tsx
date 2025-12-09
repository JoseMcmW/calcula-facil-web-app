/**
 * Footer Component with i18n support
 * Pie de página con enlaces, información de copyright y soporte multiidioma
 */

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Calculator } from "lucide-react"
import { AdSenseSpace } from "@/components/adsense-space"
import { ADSENSE_SLOTS } from "@/lib/adsense"
import type { Locale } from "@/config/i18n.config"

interface FooterProps {
  locale?: Locale
}

export function Footer({ locale = "es" }: FooterProps) {
  const pathname = usePathname()
  const currentYear = new Date().getFullYear()

  // Obtener el locale del pathname si no se proporciona
  const currentLocale = locale || (pathname?.split("/")[1] as Locale) || "es"
  const baseUrl = currentLocale === "es" ? "" : `/${currentLocale}`

  // Textos por idioma
  const footerTexts: Record<
    Locale,
    {
      description: string
      calculators: string
      resources: string
      legal: string
      seeAll: string
      guides: string
      faq: string
      privacy: string
      terms: string
      copyright: string
      adsSpace: string
      percent: string
      bmi: string
      interest: string
    }
  > = {
    es: {
      description: "Herramientas de cálculo gratuitas para simplificar tu vida diaria.",
      calculators: "Calculadoras",
      resources: "Recursos",
      legal: "Legal",
      seeAll: "Ver todas →",
      guides: "Guías",
      faq: "Preguntas Frecuentes",
      privacy: "Política de Privacidad",
      terms: "Términos de Uso",
      copyright: "Todos los derechos reservados.",
      adsSpace: "Espacio para Google AdSense (728x90)",
      percent: "Calculadora de Porcentaje",
      bmi: "Calculadora de IMC",
      interest: "Interés Compuesto",
    },
    en: {
      description: "Free calculation tools to simplify your daily life.",
      calculators: "Calculators",
      resources: "Resources",
      legal: "Legal",
      seeAll: "View all →",
      guides: "Guides",
      faq: "Frequently Asked Questions",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      copyright: "All rights reserved.",
      adsSpace: "Space for Google AdSense (728x90)",
      percent: "Percentage Calculator",
      bmi: "BMI Calculator",
      interest: "Compound Interest",
    },
    pt: {
      description: "Ferramentas de cálculo gratuitas para simplificar sua vida diária.",
      calculators: "Calculadoras",
      resources: "Recursos",
      legal: "Legal",
      seeAll: "Ver todas →",
      guides: "Guias",
      faq: "Perguntas Frequentes",
      privacy: "Política de Privacidade",
      terms: "Termos de Uso",
      copyright: "Todos os direitos reservados.",
      adsSpace: "Espaço para Google AdSense (728x90)",
      percent: "Calculadora de Porcentagem",
      bmi: "Calculadora de IMC",
      interest: "Juros Compostos",
    },
    fr: {
      description: "Outils de calcul gratuits pour simplifier votre vie quotidienne.",
      calculators: "Calculatrices",
      resources: "Ressources",
      legal: "Légal",
      seeAll: "Voir tout →",
      guides: "Guides",
      faq: "Questions Fréquemment Posées",
      privacy: "Politique de Confidentialité",
      terms: "Conditions d'Utilisation",
      copyright: "Tous droits réservés.",
      adsSpace: "Espace pour Google AdSense (728x90)",
      percent: "Calculatrice de Pourcentage",
      bmi: "Calculatrice IMC",
      interest: "Intérêt Composé",
    },
    it: {
      description: "Strumenti di calcolo gratuiti per semplificare la tua vita quotidiana.",
      calculators: "Calcolatrici",
      resources: "Risorse",
      legal: "Legale",
      seeAll: "Visualizza tutto →",
      guides: "Guide",
      faq: "Domande Frequenti",
      privacy: "Informativa sulla Privacy",
      terms: "Termini di Utilizzo",
      copyright: "Tutti i diritti riservati.",
      adsSpace: "Spazio per Google AdSense (728x90)",
      percent: "Calcolatore di Percentuale",
      bmi: "Calcolatore di IMC",
      interest: "Interesse Composto",
    },
  }

  const texts = footerTexts[currentLocale]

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
              <li>
                <Link
                  href={`${baseUrl}/calculadoras/porcentaje`}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {texts.percent}
                </Link>
              </li>
              <li>
                <Link
                  href={`${baseUrl}/calculadoras/imc`}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {texts.bmi}
                </Link>
              </li>
              <li>
                <Link
                  href={`${baseUrl}/calculadoras/interes-compuesto`}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {texts.interest}
                </Link>
              </li>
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

        {/* Espacio para Google AdSense */}
        <div className="mt-8 border-t border-border pt-8">
          <div className="flex justify-center">
            <AdSenseSpace size="leaderboard" adSlot={ADSENSE_SLOTS.FOOTER.LEADERBOARD} />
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
