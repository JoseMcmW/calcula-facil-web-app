"use client"

import { useCallback, useEffect, useState } from "react"
import type {
  DivisasResponse,
  CryptoResponse,
  IndicesResponse,
  IndicadoresResponse,
  CommoditiesResponse,
} from "@/lib/mercados/types"

export interface MarketData {
  divisas: DivisasResponse
  crypto: CryptoResponse
  indices: IndicesResponse
  indicadores: IndicadoresResponse
  commodities: CommoditiesResponse
}

const REFRESH_MS = 5 * 60 * 1000

async function fetchMarketData(): Promise<MarketData> {
  const response = await fetch("/api/mercados")
  if (!response.ok) throw new Error("Failed to fetch market data")
  return response.json()
}

/** Datos de mercado, con refresco automático cada 5 minutos */
export function useMarketData(initialData: MarketData) {
  const [data, setData] = useState<MarketData | null>(initialData)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)
  const [refreshing, setRefreshing] = useState(false)

  const load = useCallback(
    () =>
      fetchMarketData()
        .then((marketData) => {
          setData(marketData)
          setLastUpdate(new Date())
          setError(null)
        })
        .catch((err) => {
          console.error("Error fetching market data:", err)
          setError(err instanceof Error ? err.message : "Unknown error")
        })
        .finally(() => setLoading(false)),
    []
  )

  useEffect(() => {
    load()
    const interval = setInterval(load, REFRESH_MS)
    return () => clearInterval(interval)
  }, [load])

  const refresh = () => {
    setRefreshing(true)
    load().finally(() => setRefreshing(false))
  }

  return { data, loading, error, lastUpdate, refreshing, refresh }
}
