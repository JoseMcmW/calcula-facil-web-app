import type React from "react"
import Script from "next/script"
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { GoogleAnalytics } from "@/components/google-analytics"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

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

// Metadata optimizada para SEO
export const metadata: Metadata = {
  metadataBase: new URL("https://calculadorafacilonline.com"),
  title: {
    default: "CalculaFácil - Calculadoras Online Gratuitas | 11 Herramientas Precisas",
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
    canonical: "https://calculadorafacilonline.com",
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://calculadorafacilonline.com",
    siteName: "CalculaFácil",
    title: "CalculaFácil - Calculadoras Online Gratuitas | 11 Herramientas Precisas",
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
    google: process.env.GOOGLE_SITE_VERIFICATION, // Replace with actual verification code
  },
  other: {
    "google-site-verification": "process.env.GOOGLE_SITE_VERIFICATION", // Replace with actual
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        {/* Google Analytics */}
        <GoogleAnalytics />
      </head>
      <body className={`${inter.className} antialiased`}>
        {/* ThemeProvider para modo claro/oscuro */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
          <Analytics />
        </ThemeProvider>
        {/* Google AdSense Script - Only in production */}
        {process.env.NODE_ENV === 'production' && (
          <>
            <Script
              id="adsbygoogle-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.adsbygoogle = window.adsbygoogle || [];
                  (adsbygoogle = window.adsbygoogle || []).push({
                    google_ad_client: "${process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID ? 'ca-pub-' + process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID : ''}",
                    enable_page_level_ads: true
                  });
                `,
              }}
            />
            <Script
              id="adsbygoogle-js"
              async
              src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"
              crossOrigin="anonymous"
              strategy="afterInteractive"
            />
          </>
        )}
      </body>
    </html>
  )
}
