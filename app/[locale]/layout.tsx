import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { i18n } from "@/config/i18n.config"
import type { Locale } from "@/config/i18n.config"

/**
 * Genera parámetros estáticos para todas las locales soportadas
 * Según documentación oficial: "Static rendering via `generateStaticParams`
 * pre-generates routes for specified locales"
 */
export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }))
}

// Metadata con soporte multiidioma
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params

  const isSpanish = locale === "es"
  const baseUrl = "https://calcula-facil-app.vercel.app"
  const siteUrl = isSpanish ? baseUrl : `${baseUrl}/en`

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: isSpanish
        ? "CalculaFácil - Calculadoras Online Gratuitas | 11 Herramientas Precisas"
        : "CalculaFácil - Free Online Calculators | 11 Precise Tools",
      template: `%s | CalculaFácil${!isSpanish ? " - ${locale.toUpperCase()}" : ""}`,
    },
    description: isSpanish
      ? "🔢 Calculadoras online 100% gratuitas: IMC, Porcentaje, Préstamos, Divisas y más. ⚡ Resultados precisos al instante. Sin registro ni instalación. ¡Pruébala ahora!"
      : "🔢 100% free online calculators: BMI, Percentage, Loans, Currencies and more. ⚡ Accurate results instantly. No registration or installation needed. Try it now!",
    keywords: isSpanish
      ? [
          "calculadora online gratis",
          "calculadora de porcentaje",
          "calculadora IMC",
          "calculadora cientifica online",
          "conversor de divisas",
        ]
      : [
          "free online calculator",
          "percentage calculator",
          "BMI calculator",
          "scientific calculator online",
          "currency converter",
        ],
    alternates: {
      canonical: siteUrl,
      languages: {
        es: `${baseUrl}/es`,
        en: `${baseUrl}/en`,
      },
    },
    openGraph: {
      type: "website",
      locale: isSpanish ? "es_ES" : "en_US",
      url: siteUrl,
      siteName: "CalculaFácil",
      title: isSpanish
        ? "CalculaFácil - Calculadoras Online Gratuitas"
        : "CalculaFácil - Free Online Calculators",
      description: isSpanish
        ? "Calculadoras online 100% gratuitas para todas tus necesidades"
        : "100% free online calculators for all your needs",
    },
  }
}


export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale: string }>
}>) {
  const { locale: localeParam } = await params

  // Validar que locale es una locale válida
  if (!i18n.locales.includes(localeParam as Locale)) {
    throw new Error(`Invalid locale: ${localeParam}`)
  }

  const locale = localeParam as Locale

  return (
    <>
      {/* hreflang tags para SEO multiidioma */}
      <link rel="alternate" hrefLang="es" href="https://calcula-facil-app.vercel.app/" />
      <link rel="alternate" hrefLang="en" href="https://calcula-facil-app.vercel.app/en" />
      <link rel="alternate" hrefLang="pt" href="https://calcula-facil-app.vercel.app/pt" />
      <link rel="alternate" hrefLang="fr" href="https://calcula-facil-app.vercel.app/fr" />
      <link rel="alternate" hrefLang="it" href="https://calcula-facil-app.vercel.app/it" />
      <link rel="alternate" hrefLang="x-default" href="https://calcula-facil-app.vercel.app/" />

      <Header locale={locale} />
      {children}
      <Footer locale={locale} />
    </>
  )
}
