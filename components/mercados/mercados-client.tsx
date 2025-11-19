"use client"

/**
 * Dashboard de Mercados Financieros
 * Muestra datos en tiempo real de divisas, crypto, indicadores, etc.
 */

import { useEffect, useState } from "react"
import { DivisasWidget } from "@/components/mercados/divisas-widget"
import { CryptoWidget } from "@/components/mercados/crypto-widget"
import { IndicadoresWidget } from "@/components/mercados/indicadores-widget"
import { CommoditiesWidget } from "@/components/mercados/commodities-widget"
import { RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface MarketData {
  divisas: {
    success: boolean
    rates: any[]
    timestamp: number
  }
  crypto: {
    success: boolean
    assets: any[]
    timestamp: number
  }
  indicadores: {
    success: boolean
    indicators: any[]
    timestamp: number
  }
  commodities: {
    success: boolean
    commodities: any[]
    timestamp: number
  }
}

interface MercadosClientProps {
  translations: any
  locale: string
}

export function MercadosClient({ translations, locale }: MercadosClientProps) {
  const [data, setData] = useState<MarketData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date())
  const [isRefreshing, setIsRefreshing] = useState(false)

  const fetchData = async () => {
    try {
      setIsRefreshing(true)
      const response = await fetch("/api/mercados")
      if (response.ok) {
        const marketData = await response.json()
        setData(marketData)
        setLastUpdate(new Date())
      }
    } catch (error) {
      console.error("Error fetching market data:", error)
    } finally {
      setIsLoading(false)
      setIsRefreshing(false)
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
    fetchData()
  }

  return (
    <div className="space-y-8">
      {/* Header con botón de refresh */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">{translations.title}</h1>
          <p className="text-muted-foreground mt-2">
            {translations.description}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {translations.lastUpdate}: {lastUpdate.toLocaleString(locale)}
          </p>
        </div>
        <Button
          onClick={handleRefresh}
          disabled={isRefreshing}
          variant="outline"
          size="sm"
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
          {translations.refresh}
        </Button>
      </div>

      {/* Widget de Divisas */}
      <DivisasWidget
        rates={data?.divisas?.rates || []}
        lastUpdate={data?.divisas?.timestamp ? new Date(data.divisas.timestamp).toISOString() : undefined}
        isLoading={isLoading}
        locale={locale}
        translations={translations.mercados}
      />

      {/* Widget de Criptomonedas */}
      <CryptoWidget
        assets={data?.crypto?.assets || []}
        lastUpdate={data?.crypto?.timestamp ? new Date(data.crypto.timestamp).toISOString() : undefined}
        isLoading={isLoading}
        locale={locale}
        translations={translations.mercados}
      />

      {/* Widget de Indicadores Económicos */}
      <IndicadoresWidget
        indicators={data?.indicadores?.indicators || []}
        lastUpdate={data?.indicadores?.timestamp ? new Date(data.indicadores.timestamp).toISOString() : undefined}
        isLoading={isLoading}
        locale={locale}
        translations={translations.mercados}
      />

      {/* Widget de Commodities */}
      <CommoditiesWidget
        commodities={data?.commodities?.commodities || []}
        lastUpdate={data?.commodities?.timestamp ? new Date(data.commodities.timestamp).toISOString() : undefined}
        isLoading={isLoading}
        locale={locale}
        translations={translations.mercados}
      />

      {/* Footer info */}
      <div className="border-t pt-6 text-center text-sm text-muted-foreground">
        <p>{translations.footer.info}</p>
        <p className="mt-2">
          {translations.footer.sources}:
          <span className="font-medium ml-1">
            ExchangeRate-API, CoinGecko, FRED
          </span>
        </p>
      </div>
    </div>
  )
}
