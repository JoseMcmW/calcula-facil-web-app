/**
 * API Clients para consultar datos de mercados financieros
 * Todas las APIs son gratuitas (sin tarjeta de crédito)
 */

import type {
  DivisasResponse,
  CryptoResponse,
  IndicesResponse,
  IndicadoresResponse,
  CommoditiesResponse,
  ExchangeRate,
  CryptoAsset,
  StockIndex,
  EconomicIndicator,
  Commodity,
} from "./types"

// Tipo extendido para fetch con opciones de NextJS
type NextFetchInit = RequestInit & {
  next?: { revalidate?: number }
}

// Tipo para la respuesta de CoinGecko
interface CoinGeckoMarketData {
  id: string
  symbol: string
  name: string
  current_price: number
  price_change_24h: number | null
  price_change_percentage_24h: number | null
  market_cap: number | null
  total_volume: number | null
  circulating_supply: number | null
  image: string
}

import {
  CURRENCY_PAIRS,
  TOP_CRYPTO_IDS,
  STOCK_INDICES,
  ECONOMIC_INDICATORS_CONFIG,
  COMMODITIES_CONFIG,
} from "./types"

// ============================================
// CONFIGURACIÓN DE APIs
// ============================================

const API_KEYS = {
  // ExchangeRate-API - Gratuito: 1,500 requests/mes
  // Registrarse en: https://www.exchangerate-api.com/
  EXCHANGE_RATE_API: process.env.EXCHANGE_RATE_API_KEY || "demo", // Si no hay key, usar "demo" (limitado)

  // FRED (Federal Reserve Economic Data) - Gratuito ilimitado
  // Registrarse en: https://fred.stlouisfed.org/docs/api/api_key.html
  FRED_API: process.env.FRED_API_KEY || "",

  // Alpha Vantage - Gratuito: 25 requests/día
  // Registrarse en: https://www.alphavantage.co/support/#api-key
  ALPHA_VANTAGE_API: process.env.ALPHA_VANTAGE_API_KEY || "",
}

const API_ENDPOINTS = {
  EXCHANGE_RATE: "https://v6.exchangerate-api.com/v6",
  COINGECKO: "https://api.coingecko.com/api/v3",
  FRED: "https://api.stlouisfed.org/fred",
  ALPHA_VANTAGE: "https://www.alphavantage.co/query",
  FRANKFURTER: "https://api.frankfurter.app", // Backup gratuito sin API key
}

// ============================================
// DIVISAS (Exchange Rates)
// ============================================

export async function fetchExchangeRates(): Promise<DivisasResponse> {
  try {
    const rates: ExchangeRate[] = []

    // Opción 1: ExchangeRate-API (si tiene API key)
    if (API_KEYS.EXCHANGE_RATE_API && API_KEYS.EXCHANGE_RATE_API !== "demo") {
      const response = await fetch(
        `${API_ENDPOINTS.EXCHANGE_RATE}/latest/USD`,
        { next: { revalidate: 3600 } } as NextFetchInit // Cache 1 hora
      )

      if (!response.ok) throw new Error("Failed to fetch exchange rates")

      const data = await response.json()

      // Procesar los pares configurados
      for (const pair of CURRENCY_PAIRS) {
        const rate = data.conversion_rates[pair.target]
        if (rate) {
          rates.push({
            symbol: `${pair.base}/${pair.target}`,
            base: pair.base,
            target: pair.target,
            rate: rate,
            change24h: 0, // ExchangeRate-API no provee esto
            changePercent24h: 0,
            lastUpdate: new Date().toISOString(),
          })
        }
      }
    } 
    // Opción 2: Frankfurter API (backup gratuito sin API key)
    else {
      const response = await fetch(
        `${API_ENDPOINTS.FRANKFURTER}/latest?from=USD`,
        { next: { revalidate: 3600 } } as NextFetchInit
      )

      if (!response.ok) throw new Error("Failed to fetch exchange rates from backup")

      const data = await response.json()

      for (const pair of CURRENCY_PAIRS) {
        const rate = data.rates[pair.target]
        if (rate) {
          rates.push({
            symbol: `${pair.base}/${pair.target}`,
            base: pair.base,
            target: pair.target,
            rate: rate,
            change24h: 0,
            changePercent24h: 0,
            lastUpdate: data.date,
          })
        }
      }

      // Para EUR y GBP, hacer consulta adicional
      if (data.rates.EUR) {
        const eurResponse = await fetch(
          `${API_ENDPOINTS.FRANKFURTER}/latest?from=EUR`,
          { next: { revalidate: 3600 } } as NextFetchInit
        )
        const eurData = await eurResponse.json()

        rates.push({
          symbol: "EUR/USD",
          base: "EUR",
          target: "USD",
          rate: eurData.rates.USD,
          change24h: 0,
          changePercent24h: 0,
          lastUpdate: eurData.date,
        })
      }
    }

    return {
      success: true,
      timestamp: Date.now(),
      rates,
    }
  } catch (error) {
    console.error("Error fetching exchange rates:", error)
    return {
      success: false,
      timestamp: Date.now(),
      rates: [],
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

// ============================================
// CRIPTOMONEDAS (CoinGecko)
// ============================================

export async function fetchCryptoData(): Promise<CryptoResponse> {
  try {
    const ids = TOP_CRYPTO_IDS.join(",")
    const response = await fetch(
      `${API_ENDPOINTS.COINGECKO}/coins/markets?vs_currency=usd&ids=${ids}&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h`,
      { next: { revalidate: 300 } } as NextFetchInit // Cache 5 minutos
    )

    if (!response.ok) throw new Error("Failed to fetch crypto data")

    const data: CoinGeckoMarketData[] = await response.json()

    const assets: CryptoAsset[] = data.map((coin: CoinGeckoMarketData) => ({
      id: coin.id,
      symbol: coin.symbol.toUpperCase(),
      name: coin.name,
      currentPrice: coin.current_price,
      priceChange24h: coin.price_change_24h || 0,
      priceChangePercent24h: coin.price_change_percentage_24h || 0,
      marketCap: coin.market_cap || 0,
      volume24h: coin.total_volume || 0,
      circulatingSupply: coin.circulating_supply || 0,
      image: coin.image,
      lastUpdate: new Date().toISOString(),
    }))

    return {
      success: true,
      timestamp: Date.now(),
      assets,
    }
  } catch (error) {
    console.error("Error fetching crypto data:", error)
    return {
      success: false,
      timestamp: Date.now(),
      assets: [],
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

// ============================================
// ÍNDICES BURSÁTILES (Alpha Vantage)
// ============================================

export async function fetchStockIndices(): Promise<IndicesResponse> {
  try {
    if (!API_KEYS.ALPHA_VANTAGE_API) {
      console.error("Alpha Vantage API key not configured")
      return {
        success: false,
        timestamp: Date.now(),
        indices: [],
        error: "Alpha Vantage API key no configurada. Obtén tu key gratis en: https://www.alphavantage.co/support/#api-key",
      }
    }

    const indices: StockIndex[] = []

    // Nota: Alpha Vantage usa símbolos SIN el prefijo ^
    const symbolMap: Record<string, string> = {
      "^GSPC": "SPY",      // S&P 500 ETF (más confiable que SPX)
      "^DJI": "DIA",       // Dow Jones ETF
      "^IXIC": "QQQ",      // Nasdaq ETF
      "^FTSE": "ISF.L",    // FTSE 100
      "^GDAXI": "EXS1.DE", // DAX
      "^FCHI": "CAC",      // CAC 40
      "^N225": "NI225",    // Nikkei
      "^HSI": "HSI",       // Hang Seng
      "^BVSP": "EWZ",      // Bovespa ETF
      "^MXX": "EWW",       // IPC México ETF
    }

    // Procesar en lotes de 5 para respetar el límite de 5/minuto
    const batchSize = 5
    const batches = []

    for (let i = 0; i < STOCK_INDICES.length; i += batchSize) {
      batches.push(STOCK_INDICES.slice(i, i + batchSize))
    }

    for (const batch of batches) {
      // Hacer requests en paralelo dentro de cada lote
      const batchPromises = batch.map(async (config) => {
        try {
          const alphaSymbol = symbolMap[config.symbol] || config.symbol.replace("^", "")

          const response = await fetch(
            `${API_ENDPOINTS.ALPHA_VANTAGE}?function=GLOBAL_QUOTE&symbol=${alphaSymbol}&apikey=${API_KEYS.ALPHA_VANTAGE_API}`,
            { next: { revalidate: 86400 } } as NextFetchInit // Cache 24 horas
          )

          if (response.ok) {
            const data = await response.json()
            
            if (data["Global Quote"] && Object.keys(data["Global Quote"]).length > 0) {
              const quote = data["Global Quote"]
              const value = parseFloat(quote["05. price"] || "0")
              const change = parseFloat(quote["09. change"] || "0")
              const changePercent = parseFloat(quote["10. change percent"]?.replace("%", "") || "0")

              if (value > 0) {
                return {
                  symbol: config.symbol,
                  name: config.name,
                  country: config.country,
                  value: value,
                  change: change,
                  changePercent: changePercent,
                  lastUpdate: new Date().toISOString(),
                }
              }
            }
          }
        } catch (err) {
          console.error(`Error fetching index ${config.symbol}:`, err)
        }
        return null
      })

      const batchResults = await Promise.all(batchPromises)
      indices.push(...(batchResults.filter((idx) => idx !== null) as StockIndex[]))

      // Pausa de 15 segundos entre lotes para respetar rate limit (5 por minuto)
      if (batches.indexOf(batch) < batches.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 15000))
      }
    }

    // Si no se obtuvo ningún índice, retornar error
    if (indices.length === 0) {
      return {
        success: false,
        timestamp: Date.now(),
        indices: [],
        error: "No se pudieron obtener datos de índices bursátiles. Los datos se actualizarán en el próximo ciclo.",
      }
    }

    return {
      success: true,
      timestamp: Date.now(),
      indices,
    }
  } catch (error) {
    console.error("Error fetching stock indices:", error)
    return {
      success: false,
      timestamp: Date.now(),
      indices: [],
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

// ============================================
// INDICADORES ECONÓMICOS (FRED)
// ============================================

export async function fetchEconomicIndicators(): Promise<IndicadoresResponse> {
  try {
    if (!API_KEYS.FRED_API) {
      console.error("FRED API key not configured")
      
      return {
        success: false,
        timestamp: Date.now(),
        indicators: [],
        error: "FRED API key no configurada. Obtén tu key gratis en: https://fred.stlouisfed.org/docs/api/api_key.html",
      }
    }

    const indicators: EconomicIndicator[] = []

    // Consultar cada indicador
    for (const config of ECONOMIC_INDICATORS_CONFIG) {
      try {
        const response = await fetch(
          `${API_ENDPOINTS.FRED}/series/observations?series_id=${config.id}&api_key=${API_KEYS.FRED_API}&file_type=json&sort_order=desc&limit=2`,
          { next: { revalidate: 86400 } } as NextFetchInit // Cache 24 horas
        )

        if (response.ok) {
          const data = await response.json()
          if (data.observations && data.observations.length > 0) {
            const latest = data.observations[0]
            const previous = data.observations[1]

            const value = parseFloat(latest.value)
            const previousValue = previous ? parseFloat(previous.value) : null

            indicators.push({
              id: config.id,
              country: config.country,
              name: config.name,
              value: value,
              unit: config.unit,
              previousValue: previousValue || undefined,
              change: previousValue ? value - previousValue : undefined,
              changePercent: previousValue ? ((value - previousValue) / previousValue) * 100 : undefined,
              date: latest.date,
              frequency: "monthly",
              source: config.source,
            })
          }
        }
      } catch (err) {
        console.error(`Error fetching indicator ${config.id}:`, err)
      }
    }

    return {
      success: true,
      timestamp: Date.now(),
      indicators,
    }
  } catch (error) {
    console.error("Error fetching economic indicators:", error)
    return {
      success: false,
      timestamp: Date.now(),
      indicators: [],
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

// ============================================
// COMMODITIES (Alpha Vantage)
// ============================================

export async function fetchCommodities(): Promise<CommoditiesResponse> {
  try {
    if (!API_KEYS.ALPHA_VANTAGE_API) {
      console.error("Alpha Vantage API key not configured")
      return {
        success: false,
        timestamp: Date.now(),
        commodities: [],
        error: "Alpha Vantage API key no configurada. Obtén tu key gratis en: https://www.alphavantage.co/support/#api-key",
      }
    }

    // Mapeo de símbolos de commodities a ETFs/símbolos de Alpha Vantage
    const commoditySymbolMap: Record<string, string> = {
      // Metales preciosos - usar CURRENCY_EXCHANGE para oro y plata
      "GOLD": "XAU",
      "SILVER": "XAG",
      "PLATINUM": "PPLT",   // ETF de Platino
      "PALLADIUM": "PALL",  // ETF de Paladio
      "COPPER": "CPER",      // ETF de Cobre

      // Energía - ETFs
      "WTI": "USO",          // United States Oil Fund
      "BRENT": "BNO",        // United States Brent Oil Fund
      "NATGAS": "UNG",       // United States Natural Gas Fund

      // Agrícolas - ETFs
      "WHEAT": "WEAT",       // Teucrium Wheat Fund
      "CORN": "CORN",        // Teucrium Corn Fund
      "SOYBEAN": "SOYB",     // Teucrium Soybean Fund
      "SUGAR": "CANE",       // Teucrium Sugar Fund
      "COFFEE": "JO",        // iPath Series B Bloomberg Coffee
      "COTTON": "BAL",       // iPath Bloomberg Cotton
      "COCOA": "NIB",        // iPath Bloomberg Cocoa
    }

    // Procesar todas las commodities en paralelo
    const commodityPromises = COMMODITIES_CONFIG.map(async (config) => {
      try {
        let price = 0
        let previousPrice = 0
        const etfSymbol = commoditySymbolMap[config.symbol]

        if (!etfSymbol) {
          console.warn(`No ETF mapping found for ${config.symbol}`)
          return null
        }

        // Para metales preciosos específicos (ORO, PLATA), usar CURRENCY_EXCHANGE_RATE
        if (config.symbol === "GOLD" || config.symbol === "SILVER") {
          const response = await fetch(
            `${API_ENDPOINTS.ALPHA_VANTAGE}?function=CURRENCY_EXCHANGE_RATE&from_currency=USD&to_currency=${etfSymbol}&apikey=${API_KEYS.ALPHA_VANTAGE_API}`,
            { next: { revalidate: 86400 } } as NextFetchInit // Cache 24 horas
          )

          if (response.ok) {
            const data = await response.json()

            if (data["Realtime Currency Exchange Rate"]) {
              const rate = parseFloat(data["Realtime Currency Exchange Rate"]["5. Exchange Rate"] || "0")
              // El rate es USD por unidad de metal, necesitamos invertirlo
              price = rate > 0 ? 1 / rate : 0
              previousPrice = price * 0.995 // Estimación
            }
          }
        }
        // Para todas las demás commodities, usar ETFs con GLOBAL_QUOTE
        else {
          const response = await fetch(
            `${API_ENDPOINTS.ALPHA_VANTAGE}?function=GLOBAL_QUOTE&symbol=${etfSymbol}&apikey=${API_KEYS.ALPHA_VANTAGE_API}`,
            { next: { revalidate: 86400 } } as NextFetchInit
          )

          if (response.ok) {
            const data = await response.json()
            if (data["Global Quote"] && Object.keys(data["Global Quote"]).length > 0) {
              const quote = data["Global Quote"]
              price = parseFloat(quote["05. price"] || "0")
              const change = parseFloat(quote["09. change"] || "0")
              previousPrice = price - change
            }
          }
        }

        // Calcular cambio
        const change = price - previousPrice
        const changePercent = previousPrice > 0 ? (change / previousPrice) * 100 : 0

        if (price > 0) {
          return {
            symbol: config.symbol,
            name: config.name,
            price: price,
            unit: config.unit,
            change: change,
            changePercent: changePercent,
            lastUpdate: new Date().toISOString(),
          }
        }
      } catch (err) {
        console.error(`Error fetching commodity ${config.symbol}:`, err)
      }
      return null
    })

    const results = await Promise.all(commodityPromises)
    const commodities: Commodity[] = results.filter((c) => c !== null) as Commodity[]

    // Si no se obtuvo ninguna commodity, retornar error
    if (commodities.length === 0) {
      return {
        success: false,
        timestamp: Date.now(),
        commodities: [],
        error: "No se pudieron obtener datos de materias primas. Los datos se actualizarán en el próximo ciclo.",
      }
    }

    return {
      success: true,
      timestamp: Date.now(),
      commodities,
    }
  } catch (error) {
    console.error("Error fetching commodities:", error)
    return {
      success: false,
      timestamp: Date.now(),
      commodities: [],
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

// ============================================
// FUNCIÓN HELPER: Fetch All Data
// ============================================

export async function fetchAllMarketData() {
  const [divisas, crypto, indices, indicadores, commodities] = await Promise.allSettled([
    fetchExchangeRates(),
    fetchCryptoData(),
    fetchStockIndices(),
    fetchEconomicIndicators(),
    fetchCommodities(),
  ])

  return {
    divisas: divisas.status === "fulfilled" ? divisas.value : { success: false, timestamp: Date.now(), rates: [], error: "Failed" },
    crypto: crypto.status === "fulfilled" ? crypto.value : { success: false, timestamp: Date.now(), assets: [], error: "Failed" },
    indices: indices.status === "fulfilled" ? indices.value : { success: false, timestamp: Date.now(), indices: [], error: "Failed" },
    indicadores: indicadores.status === "fulfilled" ? indicadores.value : { success: false, timestamp: Date.now(), indicators: [], error: "Failed" },
    commodities: commodities.status === "fulfilled" ? commodities.value : { success: false, timestamp: Date.now(), commodities: [], error: "Failed" },
  }
}
