import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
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
  title: {
    default: "CalculaFácil - Herramientas de Cálculo Gratuitas",
    template: "%s | CalculaFácil",
  },
  description: "Calculadoras online gratuitas para matemáticas, finanzas, conversiones y más. Rápido, fácil y preciso.",
  keywords: ["calculadora", "calculadora online", "herramientas de cálculo", "matemáticas", "finanzas", "conversiones"],
  authors: [{ name: "CalculaFácil" }],
  creator: "CalculaFácil",
  publisher: "CalculaFácil",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://calculafacil.com",
    siteName: "CalculaFácil",
    title: "CalculaFácil - Herramientas de Cálculo Gratuitas",
    description: "Calculadoras online gratuitas para matemáticas, finanzas, conversiones y más.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "CalculaFácil",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CalculaFácil - Herramientas de Cálculo Gratuitas",
    description: "Calculadoras online gratuitas para matemáticas, finanzas, conversiones y más.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
    generator: 'v0.app'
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
      <body className={`${inter.className} antialiased`}>
        {/* ThemeProvider para modo claro/oscuro */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
