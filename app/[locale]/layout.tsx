import type React from "react"
import Script from "next/script"
import type { Metadata, Viewport } from "next"
import { notFound } from "next/navigation"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { GoogleAnalytics } from "@/components/google-analytics"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { i18n } from "@/config/i18n.config"
import type { Locale } from "@/config/i18n.config"
import "../globals.css"

// Configuración de fuentes optimizadas
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
})

// Metadata común a todos los idiomas
const baseMetadata: Metadata = {
  metadataBase: new URL("https://calcula-facil-app.vercel.app"),
  title: {
    default: "CalculaFácil - Calculadoras Online Gratuitas | 12 Herramientas Precisas",
    template: "%s | CalculaFácil",
  },
  description:
    "🔢 Calculadoras online 100% gratuitas: IMC, Porcentaje, Préstamos, Divisas y más. ⚡ Resultados precisos al instante. Sin registro ni instalación. ¡Pruébala ahora!",
  keywords: [
    "calculadora online gratis",
    "calculadora de porcentaje",
    "calculadora IMC",
    "calculadora cientifica online",
    "conversor de divisas",
    "calculadora de prestamos",
    "calculadora de interes compuesto",
    "conversor de unidades",
    "calculadora de calorias",
    "calculadora de propina",
    "herramientas matematicas gratis",
  ],
  authors: [{ name: "CalculaFácil" }],
  creator: "CalculaFácil",
  publisher: "CalculaFácil",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://calcula-facil-app.vercel.app",
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://calcula-facil-app.vercel.app",
    siteName: "CalculaFácil",
    title: "CalculaFácil - Calculadoras Online Gratuitas | 12 Herramientas Precisas",
    description:
      "🔢 Calculadoras online 100% gratuitas: IMC, Porcentaje, Préstamos, Divisas y más. ⚡ Resultados precisos al instante.",
    images: [
      {
        url: "/api/og?type=home",
        width: 1200,
        height: 630,
        alt: "CalculaFácil - Calculadoras Online Gratuitas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CalculaFácil - Calculadoras Online Gratuitas",
    description:
      "🔢 Calculadoras online 100% gratuitas: IMC, Porcentaje, Préstamos, Divisas y más. ⚡ Resultados precisos al instante.",
    images: ["/api/og?type=home"],
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
      },
      {
        url: "/icon-light.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
}

// Configuración del viewport
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
}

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
    ...baseMetadata,
    metadataBase: new URL(baseUrl),
    title: {
      default: isSpanish
        ? "CalculaFácil - Calculadoras Online Gratuitas | 12 Herramientas Precisas"
        : "CalculaFácil - Free Online Calculators | 12 Precise Tools",
      template: `%s | CalculaFácil${isSpanish ? "" : ` - ${locale.toUpperCase()}`}`,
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
    notFound()
  }

  const locale = localeParam as Locale

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* hreflang tags para SEO multiidioma */}
        <link rel="alternate" hrefLang="es" href="https://calcula-facil-app.vercel.app/" />
        <link rel="alternate" hrefLang="en" href="https://calcula-facil-app.vercel.app/en" />
        <link rel="alternate" hrefLang="pt" href="https://calcula-facil-app.vercel.app/pt" />
        <link rel="alternate" hrefLang="fr" href="https://calcula-facil-app.vercel.app/fr" />
        <link rel="alternate" hrefLang="it" href="https://calcula-facil-app.vercel.app/it" />
        <link rel="alternate" hrefLang="x-default" href="https://calcula-facil-app.vercel.app/" />

        {/* Google Analytics */}
        <GoogleAnalytics />
      </head>
      <body className={`${inter.className} antialiased`}>
        {/* ThemeProvider para modo claro/oscuro */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Header locale={locale} />
          {children}
          <Footer locale={locale} />
          <Analytics />
        </ThemeProvider>
        {/* Google AdSense Script - Anuncios Automáticos */}
        {process.env.NODE_ENV === 'production' && (
          <Script
            id="adsbygoogle-js"
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3030077595594237"
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  )
}
