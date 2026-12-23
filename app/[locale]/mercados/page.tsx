/**
 * Dashboard de Mercados Financieros
 * Página principal con datos en tiempo real
 *
 * Incluye:
 * - Divisas principales
 * - Top 10 Criptomonedas
 * - Índices bursátiles
 * - Indicadores económicos por país
 * - Commodities (oro, petróleo, etc.)
 */

import { localePrefix } from "@/lib/locale-path"
import type { Metadata } from "next"
import type { Locale } from "@/config/i18n.config"
import { getDictionary } from "@/lib/getDictionary"
import { fetchAllMarketData } from "@/lib/mercados/api-clients"
import { MercadosClient } from "./mercados-client"

// El HTML se regenera cada 5 minutos con los datos del momento
export const revalidate = 300


export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const baseUrl = localePrefix(locale)
  const { marketsPage } = await getDictionary(locale)
  const metadata = { title: marketsPage.metaTitle, description: marketsPage.metaDescription }

  return {
    title: metadata.title,
    description: metadata.description,
    alternates: {
      canonical: `https://calcula-facil-app.vercel.app${baseUrl}/mercados`,
      languages: {
        es: "https://calcula-facil-app.vercel.app/mercados",
        en: "https://calcula-facil-app.vercel.app/en/mercados",
        pt: "https://calcula-facil-app.vercel.app/pt/mercados",
        fr: "https://calcula-facil-app.vercel.app/fr/mercados",
        it: "https://calcula-facil-app.vercel.app/it/mercados",
      },
    },
    openGraph: {
      title: metadata.title,
      description: metadata.description,
      type: "website",
      locale: locale,
      url: `https://calcula-facil-app.vercel.app${baseUrl}/mercados`,
    },
    twitter: {
      card: "summary_large_image",
      title: metadata.title,
      description: metadata.description,
    },
  }
}

export default async function MercadosPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const dictionary = await getDictionary(locale)

  const initialData = await fetchAllMarketData()

  return <MercadosClient locale={locale} translations={dictionary} initialData={initialData} />
}
