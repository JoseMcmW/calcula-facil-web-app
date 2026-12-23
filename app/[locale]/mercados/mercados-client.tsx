/**
 * Client Component para Dashboard de Mercados
 * Maneja el fetching de datos y el estado de los widgets
 */

"use client"

import { useEffect, useState } from "react"
import type { Locale } from "@/config/i18n.config"
import { DivisasWidget } from "@/components/mercados/divisas-widget"
import { CryptoWidget } from "@/components/mercados/crypto-widget"
import { IndicesWidget } from "@/components/mercados/indices-widget"
import { IndicadoresWidget } from "@/components/mercados/indicadores-widget"
import { CommoditiesWidget } from "@/components/mercados/commodities-widget"
import type {
  DivisasResponse,
  CryptoResponse,
  IndicesResponse,
  IndicadoresResponse,
  CommoditiesResponse,
} from "@/lib/mercados/types"
import type { Dictionary } from "@/types/dictionary"
import { RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface MercadosClientProps {
  locale: Locale
  translations: Dictionary
}

interface MarketData {
  divisas: DivisasResponse
  crypto: CryptoResponse
  indices: IndicesResponse
  indicadores: IndicadoresResponse
  commodities: CommoditiesResponse
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">
      {children}
    </a>
  )
}

export function MercadosClient({ locale, translations }: MercadosClientProps) {
  const [data, setData] = useState<MarketData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)
  const [refreshing, setRefreshing] = useState(false)

  const fetchData = async (showRefreshing = false) => {
    if (showRefreshing) setRefreshing(true)
    try {
      const response = await fetch("/api/mercados")
      if (!response.ok) throw new Error("Failed to fetch market data")

      const marketData = await response.json()
      setData(marketData)
      setLastUpdate(new Date())
      setError(null)
    } catch (err) {
      console.error("Error fetching market data:", err)
      setError(err instanceof Error ? err.message : "Unknown error")
    } finally {
      setLoading(false)
      if (showRefreshing) setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchData()

    // Auto-refresh cada 5 minutos
    const interval = setInterval(() => {
      fetchData()
    }, 5 * 60 * 1000)

    return () => clearInterval(interval)
  }, [])

  const handleRefresh = () => {
    fetchData(true)
  }

  // Títulos por idioma
  const titles = {
    es: {
      main: "Mercados Financieros en Tiempo Real",
      subtitle: "Datos actualizados automáticamente cada 5 minutos",
      divisas: "Tasas de Cambio",
      crypto: "Top 10 Criptomonedas",
      indices: "Índices Bursátiles",
      indicadores: "Indicadores Económicos",
      commodities: "Materias Primas",
      lastUpdate: "Última actualización",
      refresh: "Actualizar",
      error: "Error al cargar los datos. Por favor, intenta de nuevo.",
    },
    en: {
      main: "Live Financial Markets",
      subtitle: "Data automatically updated every 5 minutes",
      divisas: "Exchange Rates",
      crypto: "Top 10 Cryptocurrencies",
      indices: "Stock Indices",
      indicadores: "Economic Indicators",
      commodities: "Commodities",
      lastUpdate: "Last updated",
      refresh: "Refresh",
      error: "Error loading data. Please try again.",
    },
    pt: {
      main: "Mercados Financeiros ao Vivo",
      subtitle: "Dados atualizados automaticamente a cada 5 minutos",
      divisas: "Taxas de Câmbio",
      crypto: "Top 10 Criptomoedas",
      indices: "Índices de Ações",
      indicadores: "Indicadores Econômicos",
      commodities: "Matérias Primas",
      lastUpdate: "Última atualização",
      refresh: "Atualizar",
      error: "Erro ao carregar dados. Por favor, tente novamente.",
    },
    fr: {
      main: "Marchés Financiers en Direct",
      subtitle: "Données mises à jour automatiquement toutes les 5 minutes",
      divisas: "Taux de Change",
      crypto: "Top 10 Cryptomonnaies",
      indices: "Indices Boursiers",
      indicadores: "Indicateurs Économiques",
      commodities: "Matières Premières",
      lastUpdate: "Dernière mise à jour",
      refresh: "Actualiser",
      error: "Erreur lors du chargement des données. Veuillez réessayer.",
    },
    it: {
      main: "Mercati Finanziari Live",
      subtitle: "Dati aggiornati automaticamente ogni 5 minuti",
      divisas: "Tassi di Cambio",
      crypto: "Top 10 Criptovalute",
      indices: "Indici Azionari",
      indicadores: "Indicatori Economici",
      commodities: "Materie Prime",
      lastUpdate: "Ultimo aggiornamento",
      refresh: "Aggiorna",
      error: "Errore nel caricamento dei dati. Riprova.",
    },
  }

  const t = titles[locale] || titles.es
  const { sources } = translations.mercados

  if (error && !data) {
    return (
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <p className="text-destructive mb-4">{t.error}</p>
            <Button onClick={handleRefresh}>
              <RefreshCw className="mr-2 h-4 w-4" />
              {t.refresh}
            </Button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="flex-1">
      {/* Modern Minimalist Header */}
      <section className="relative overflow-hidden bg-background py-8">
        {/* Gradient from primary color to transparent */}
        <div className="absolute inset-0 bg-linear-to-b from-primary/20 via-primary/5 to-transparent" />

        {/* Dot Pattern - Primary Color */}
        <div className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, var(--primary) 1px, transparent 0)`,
            backgroundSize: '24px 24px'
          }}
        />

        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            {/* Badge */}
            <div className="mb-3 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary backdrop-blur-sm">
              <span className="mr-2 flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-1.5 w-1.5 animate-ping rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary"></span>
              </span>
              CalculaFácil Markets
            </div>

            {/* Title */}
            <h1 className="mb-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {t.main}
            </h1>

            {/* Subtitle with update info and refresh button */}
            <p className="mx-auto max-w-2xl text-base text-muted-foreground mb-4">
              {t.subtitle}
            </p>

            {/* Update info and refresh button centered */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              {lastUpdate && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full border border-border/50">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  {t.lastUpdate}: {lastUpdate.toLocaleTimeString(locale, {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={refreshing}
                className="hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <RefreshCw className={`mr-2 h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
                {t.refresh}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Widgets Grid */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid gap-6">
          {/* Row 1: Divisas + Crypto */}
          <div className="grid lg:grid-cols-2 gap-6">
            <DivisasWidget
              rates={data?.divisas.rates || []}
              title={t.divisas}
              loading={loading}
              locale={locale}
              translations={translations.mercados}
            />
            <CryptoWidget
              assets={data?.crypto.assets || []}
              title={t.crypto}
              loading={loading}
              locale={locale}
              translations={translations.mercados}
            />
          </div>

          {/* Row 2: Indicadores Económicos (Full Width) */}
          <IndicadoresWidget
            indicators={data?.indicadores.indicators || []}
            title={t.indicadores}
            loading={loading}
            locale={locale}
            translations={translations.mercados}
          />

          {/* Row 3: Índices + Commodities */}
          <div className="grid lg:grid-cols-2 gap-6">
            <IndicesWidget
              indices={data?.indices.indices || []}
              title={t.indices}
              loading={loading}
              locale={locale}
              translations={translations.mercados}
            />
            <CommoditiesWidget
              commodities={data?.commodities.commodities || []}
              title={t.commodities}
              loading={loading}
              locale={locale}
              translations={translations.mercados}
            />
          </div>
        </div>

        {/* Info Notice */}
        <div className="mt-8 p-4 bg-muted rounded-lg text-sm text-muted-foreground text-center">
          ✅ {translations.mercados.autoUpdate}
        </div>

        {/* Data Sources & Credits (Required by API Terms of Use) */}
        <div className="mt-4 p-4 border border-border rounded-lg text-xs text-muted-foreground space-y-2">
          <p className="font-semibold">{sources.title}</p>
          <ul className="space-y-1 list-disc list-inside">
            <li>
              {sources.economic}{" "}
              <ExternalLink href="https://fred.stlouisfed.org">FRED (Federal Reserve Economic Data)</ExternalLink>. {sources.accept}{" "}
              <ExternalLink href="https://fred.stlouisfed.org/docs/api/terms_of_use.html">{sources.fredTerms}</ExternalLink>.
            </li>
            <li>{sources.crypto}</li>
            <li>{sources.currencies}</li>
            <li>
              {sources.indices}{" "}
              <ExternalLink href="https://www.alphavantage.co">Alpha Vantage API</ExternalLink>
            </li>
          </ul>
        </div>
      </section>
    </main>
  )
}
