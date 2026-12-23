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
import { MercadosClient } from "./mercados-client"

// Metadata por idioma
const metadataByLocale: Record<Locale, { title: string; description: string }> = {
  es: {
    title: "Mercados Financieros en Tiempo Real | Dashboard de Divisas, Cripto e Índices",
    description:
      "Dashboard financiero actualizado en tiempo real. Consulta tasas de cambio, criptomonedas, índices bursátiles, indicadores económicos y precios de commodities. Datos gratuitos y actualizados.",
  },
  en: {
    title: "Live Financial Markets | Dashboard for Currencies, Crypto & Indices",
    description:
      "Real-time financial dashboard. Check exchange rates, cryptocurrencies, stock indices, economic indicators and commodity prices. Free and updated data.",
  },
  pt: {
    title: "Mercados Financeiros ao Vivo | Dashboard de Câmbio, Cripto e Índices",
    description:
      "Dashboard financeiro atualizado em tempo real. Consulte taxas de câmbio, criptomoedas, índices de ações, indicadores econômicos e preços de commodities.",
  },
  fr: {
    title: "Marchés Financiers en Direct | Tableau de Bord Devises, Crypto & Indices",
    description:
      "Tableau de bord financier mis à jour en temps réel. Consultez les taux de change, cryptomonnaies, indices boursiers, indicateurs économiques et prix des matières premières.",
  },
  it: {
    title: "Mercati Finanziari Live | Dashboard Valute, Crypto e Indici",
    description:
      "Dashboard finanziaria aggiornata in tempo reale. Controlla tassi di cambio, criptovalute, indici azionari, indicatori economici e prezzi delle materie prime.",
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const baseUrl = localePrefix(locale)
  const metadata = metadataByLocale[locale]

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

  return <MercadosClient locale={locale} translations={dictionary} />
}
