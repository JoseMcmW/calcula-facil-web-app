/**
 * Types para el Dashboard de Mercados Financieros
 * Incluye: Divisas, Criptomonedas, Índices, Indicadores y Commodities
 */

// ============================================
// DIVISAS (Exchange Rates)
// ============================================

export interface ExchangeRate {
  symbol: string // Ej: "USD/MXN"
  base: string // Ej: "USD"
  target: string // Ej: "MXN"
  rate: number // Tasa actual
  previousRate?: number // Tasa anterior (para calcular cambio)
  change24h: number // Cambio en 24h
  changePercent24h: number // Cambio % en 24h
  lastUpdate: string // ISO timestamp
}

export interface DivisasResponse {
  success: boolean
  timestamp: number
  rates: ExchangeRate[]
  error?: string
}

// ============================================
// CRIPTOMONEDAS (Crypto)
// ============================================

export interface CryptoAsset {
  id: string // Ej: "bitcoin"
  symbol: string // Ej: "BTC"
  name: string // Ej: "Bitcoin"
  currentPrice: number // Precio en USD
  priceChange24h: number // Cambio en 24h
  priceChangePercent24h: number // Cambio % en 24h
  marketCap: number // Capitalización de mercado
  volume24h: number // Volumen en 24h
  circulatingSupply: number // Suministro circulante
  image?: string // URL de la imagen
  lastUpdate: string // ISO timestamp
}

export interface CryptoResponse {
  success: boolean
  timestamp: number
  assets: CryptoAsset[]
  error?: string
}

// ============================================
// ÍNDICES BURSÁTILES (Stock Indices)
// ============================================

export interface StockIndex {
  symbol: string // Ej: "^GSPC" (S&P 500)
  name: string // Ej: "S&P 500"
  country: string // Ej: "US"
  value: number // Valor actual
  change: number // Cambio en puntos
  changePercent: number // Cambio %
  open?: number
  high?: number
  low?: number
  close?: number
  lastUpdate: string // ISO timestamp
}

export interface IndicesResponse {
  success: boolean
  timestamp: number
  indices: StockIndex[]
  error?: string
}

// ============================================
// INDICADORES ECONÓMICOS (Economic Indicators)
// ============================================

export interface EconomicIndicator {
  id: string // Ej: "inflation_mx"
  country: string // Código de país: "MX", "AR", "BR", etc.
  name: string // Nombre del indicador
  value: number // Valor actual
  unit: string // Unidad: "%", "puntos", etc.
  previousValue?: number // Valor anterior
  change?: number // Cambio
  changePercent?: number // Cambio %
  date: string // Fecha del dato (puede no ser hoy)
  frequency: string // "monthly", "quarterly", "annual"
  source: string // "FRED", "Banco Central", etc.
}

export interface IndicadoresResponse {
  success: boolean
  timestamp: number
  indicators: EconomicIndicator[]
  error?: string
}

// ============================================
// COMMODITIES (Materias Primas)
// ============================================

export interface Commodity {
  symbol: string // Ej: "GOLD", "WTI"
  name: string // Ej: "Oro", "Petróleo WTI"
  price: number // Precio actual
  unit: string // Unidad: "USD/oz", "USD/barril"
  change: number // Cambio
  changePercent: number // Cambio %
  lastUpdate: string // ISO timestamp
}

export interface CommoditiesResponse {
  success: boolean
  timestamp: number
  commodities: Commodity[]
  error?: string
}

// ============================================
// CONFIGURACIÓN DE PARES A CONSULTAR
// ============================================

export const CURRENCY_PAIRS = [
  // Principales para Latinoamérica (6)
  { base: "USD", target: "MXN", name: "Dólar a Peso Mexicano" },
  { base: "USD", target: "ARS", name: "Dólar a Peso Argentino" },
  { base: "USD", target: "BRL", name: "Dólar a Real Brasileño" },
  { base: "USD", target: "COP", name: "Dólar a Peso Colombiano" },
  { base: "USD", target: "CLP", name: "Dólar a Peso Chileno" },
  { base: "USD", target: "PEN", name: "Dólar a Sol Peruano" },
  
  // Principales globales (5)
  { base: "EUR", target: "USD", name: "Euro a Dólar" },
  { base: "GBP", target: "USD", name: "Libra a Dólar" },
  { base: "USD", target: "JPY", name: "Dólar a Yen" },
  { base: "USD", target: "CNY", name: "Dólar a Yuan" },
  { base: "USD", target: "CHF", name: "Dólar a Franco Suizo" },
  
  // Adicionales importantes (4)
  { base: "USD", target: "CAD", name: "Dólar a Dólar Canadiense" },
  { base: "USD", target: "AUD", name: "Dólar a Dólar Australiano" },
  { base: "EUR", target: "GBP", name: "Euro a Libra" },
  { base: "EUR", target: "JPY", name: "Euro a Yen" },
] as const

export const TOP_CRYPTO_IDS = [
  "bitcoin",
  "ethereum",
  "tether",
  "binancecoin",
  "solana",
  "usd-coin",
  "ripple",
  "cardano",
  "dogecoin",
  "tron",
] as const

export const STOCK_INDICES = [
  // USA (3 principales)
  { symbol: "^GSPC", name: "S&P 500", country: "US" },
  { symbol: "^DJI", name: "Dow Jones", country: "US" },
  { symbol: "^IXIC", name: "Nasdaq", country: "US" },
  
  // Europa (3 principales)
  { symbol: "^FTSE", name: "FTSE 100", country: "GB" },
  { symbol: "^GDAXI", name: "DAX", country: "DE" },
  { symbol: "^FCHI", name: "CAC 40", country: "FR" },
  
  // Asia (2 principales)
  { symbol: "^N225", name: "Nikkei 225", country: "JP" },
  { symbol: "^HSI", name: "Hang Seng", country: "HK" },
  
  // Latinoamérica (2 principales)
  { symbol: "^BVSP", name: "Bovespa", country: "BR" },
  { symbol: "^MXX", name: "IPC México", country: "MX" },
] as const

export const ECONOMIC_INDICATORS_CONFIG = [
  // México
  { id: "FPCPITOTLZGMEX", country: "MX", name: "Inflación México", unit: "%", source: "FRED" },
  
  // Argentina
  { id: "FPCPITOTLZGARG", country: "AR", name: "Inflación Argentina", unit: "%", source: "FRED" },
  
  // Brasil
  { id: "FPCPITOTLZGBRA", country: "BR", name: "Inflação Brasil", unit: "%", source: "FRED" },
  
  // USA
  { id: "CPIAUCSL", country: "US", name: "US Inflation", unit: "%", source: "FRED" },
  { id: "FEDFUNDS", country: "US", name: "Fed Rate", unit: "%", source: "FRED" },
  
  // España
  { id: "FPCPITOTLZGESP", country: "ES", name: "Inflación España", unit: "%", source: "FRED" },
  
  // Francia
  { id: "FPCPITOTLZGFRA", country: "FR", name: "Inflation France", unit: "%", source: "FRED" },
  
  // Italia
  { id: "FPCPITOTLZGITA", country: "IT", name: "Inflazione Italia", unit: "%", source: "FRED" },
] as const

export const COMMODITIES_CONFIG = [
  // Metales preciosos (4)
  { symbol: "GOLD", name: "Oro", unit: "USD/oz" },
  { symbol: "SILVER", name: "Plata", unit: "USD/oz" },
  { symbol: "PLATINUM", name: "Platino", unit: "USD/oz" },
  { symbol: "COPPER", name: "Cobre", unit: "USD/lb" },
  
  // Energía (3)
  { symbol: "WTI", name: "Petróleo WTI", unit: "USD/barril" },
  { symbol: "BRENT", name: "Petróleo Brent", unit: "USD/barril" },
  { symbol: "NATGAS", name: "Gas Natural", unit: "USD/MMBtu" },
  
  // Agrícolas (5)
  { symbol: "WHEAT", name: "Trigo", unit: "USD/bushel" },
  { symbol: "CORN", name: "Maíz", unit: "USD/bushel" },
  { symbol: "COFFEE", name: "Café", unit: "USD/lb" },
  { symbol: "SUGAR", name: "Azúcar", unit: "USD/lb" },
  { symbol: "SOYBEAN", name: "Soja", unit: "USD/bushel" },
  
  // Adicionales (3)
  { symbol: "PALLADIUM", name: "Paladio", unit: "USD/oz" },
  { symbol: "COTTON", name: "Algodón", unit: "USD/lb" },
  { symbol: "COCOA", name: "Cacao", unit: "USD/ton" },
] as const

// ============================================
// HELPERS
// ============================================

export function formatCurrency(value: number, decimals = 2): string {
  return value.toFixed(decimals)
}

export function formatPercent(value: number, decimals = 2): string {
  const sign = value >= 0 ? "+" : ""
  return `${sign}${value.toFixed(decimals)}%`
}

export function formatLargeNumber(value: number): string {
  if (value >= 1_000_000_000_000) {
    return `${(value / 1_000_000_000_000).toFixed(2)}T`
  }
  if (value >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(2)}B`
  }
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(2)}M`
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(2)}K`
  }
  return value.toFixed(2)
}
