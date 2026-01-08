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
import type { 
  ExchangeRate, 
  CryptoAsset, 
  EconomicIndicator, 
  Commodity 
} from "@/lib/mercados/types"
import type { Dictionary } from "@/types/dictionary"

interface MarketData {
  divisas: {
    success: boolean
    rates: ExchangeRate[]
    timestamp: number
  }
  crypto: {
    success: boolean
    assets: CryptoAsset[]
    timestamp: number
  }
  indicadores: {
    success: boolean
    indicators: EconomicIndicator[]
    timestamp: number
  }
  commodities: {
    success: boolean
    commodities: Commodity[]
    timestamp: number
  }
}

interface MercadosClientProps {
  translations: Dictionary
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

  const mercadosT = translations.mercados

  return (
    <div className="space-y-8">
      {/* Header con botón de refresh */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">{mercadosT.title}</h1>
          <p className="text-muted-foreground mt-2">
            {mercadosT.description}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {mercadosT.lastUpdate}: {lastUpdate.toLocaleString(locale)}
          </p>
        </div>
        <Button
          onClick={handleRefresh}
          disabled={isRefreshing}
          variant="outline"
          size="sm"
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
          {mercadosT.retry || "Actualizar"}
        </Button>
      </div>

      {/* Widget de Divisas */}
      <DivisasWidget
        rates={data?.divisas?.rates || []}
        lastUpdate={data?.divisas?.timestamp ? new Date(data.divisas.timestamp).toISOString() : undefined}
        isLoading={isLoading}
        locale={locale}
        translations={mercadosT}
      />

      {/* Widget de Criptomonedas */}
      <CryptoWidget
        assets={data?.crypto?.assets || []}
        lastUpdate={data?.crypto?.timestamp ? new Date(data.crypto.timestamp).toISOString() : undefined}
        isLoading={isLoading}
        locale={locale}
        translations={mercadosT}
      />

      {/* Widget de Indicadores Económicos */}
      <IndicadoresWidget
        indicators={data?.indicadores?.indicators || []}
        lastUpdate={data?.indicadores?.timestamp ? new Date(data.indicadores.timestamp).toISOString() : undefined}
        isLoading={isLoading}
        locale={locale}
        translations={mercadosT}
      />

      {/* Widget de Commodities */}
      <CommoditiesWidget
        commodities={data?.commodities?.commodities || []}
        lastUpdate={data?.commodities?.timestamp ? new Date(data.commodities.timestamp).toISOString() : undefined}
        isLoading={isLoading}
        locale={locale}
        translations={mercadosT}
      />

      {/* Footer info */}
      <div className="border-t pt-6 text-center text-sm text-muted-foreground">
        <p>{mercadosT.updated?.now || "Datos actualizados automáticamente"}</p>
        <p className="mt-2">
          Fuentes de datos:
          <span className="font-medium ml-1">
            ExchangeRate-API, CoinGecko, FRED
          </span>
        </p>
      </div>
    </div>
  )
}
