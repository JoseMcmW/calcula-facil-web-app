/**
 * Widget de Indicadores Económicos
 * Muestra indicadores clave por país
 */

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { EconomicIndicator } from "@/lib/mercados/types"
import { formatCurrency, formatPercent } from "@/lib/mercados/types"
import type { DictionaryMercados } from "@/types/dictionary"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface IndicadoresWidgetProps {
  indicators: EconomicIndicator[]
  title?: string
  loading?: boolean
  lastUpdate?: string
  isLoading?: boolean
  locale?: string
  translations?: DictionaryMercados
}

// Mapeo de países a banderas emoji
const countryFlags: Record<string, string> = {
  MX: "🇲🇽",
  AR: "🇦🇷",
  BR: "🇧🇷",
  US: "🇺🇸",
  ES: "🇪🇸",
  FR: "🇫🇷",
  IT: "🇮🇹",
  GB: "🇬🇧",
  EU: "🇪🇺",
}

// Mapeo de colores por tipo de indicador
const getIndicatorColor = (name: string): string => {
  if (name.toLowerCase().includes("inflación") || name.toLowerCase().includes("inflation")) {
    return "border-l-red-500"
  }
  if (name.toLowerCase().includes("tasa") || name.toLowerCase().includes("rate")) {
    return "border-l-blue-500"
  }
  if (name.toLowerCase().includes("pib") || name.toLowerCase().includes("gdp")) {
    return "border-l-green-500"
  }
  return "border-l-purple-500"
}

export function IndicadoresWidget({ indicators, title = "Indicadores Económicos", loading = false, isLoading, locale = "es", translations }: IndicadoresWidgetProps) {
  // Map locale to JavaScript locale string format
  const localeMap: Record<string, string> = {
    es: "es-ES",
    en: "en-US",
    pt: "pt-BR",
    fr: "fr-FR",
    it: "it-IT",
  }
  const jsLocale = localeMap[locale] || "es-ES"

  // Helper function to get translated indicator name
  const getIndicatorName = (indicatorId: string): string => {
    const indicatorNames = translations?.indicatorNames as Record<string, string> | undefined
    return indicatorNames?.[indicatorId] || indicatorId
  }
  const displayLoading = loading || isLoading
  if (displayLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-20 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!indicators || indicators.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No hay datos disponibles</p>
        </CardContent>
      </Card>
    )
  }

  // Agrupar por país
  const groupedByCountry = indicators.reduce(
    (acc, indicator) => {
      if (!acc[indicator.country]) {
        acc[indicator.country] = []
      }
      acc[indicator.country].push(indicator)
      return acc
    },
    {} as Record<string, EconomicIndicator[]>
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">📊</span>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {indicators.map((indicator) => {
            const hasChange = indicator.change !== undefined && indicator.change !== null
            const isPositive = hasChange && indicator.change! > 0
            const isNegative = hasChange && indicator.change! < 0
            const isNeutral = hasChange && indicator.change === 0

            return (
              <div
                key={indicator.id}
                className={`border-l-4 ${getIndicatorColor(indicator.name)} bg-card p-4 rounded-lg hover:bg-accent/50 transition-colors`}
              >
                {/* Header: País + Nombre */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{countryFlags[indicator.country] || "🌍"}</span>
                    <div className="text-xs font-medium text-muted-foreground line-clamp-2">
                      {getIndicatorName(indicator.id)}
                    </div>
                  </div>
                </div>

                {/* Valor principal */}
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-2xl font-bold">
                      {formatCurrency(indicator.value, 2)}
                      <span className="text-sm text-muted-foreground ml-1">
                        {indicator.unit}
                      </span>
                    </div>
                    {hasChange && (
                      <div
                        className={`flex items-center gap-1 text-xs mt-1 ${
                          isPositive
                            ? "text-red-600 dark:text-red-400" // Inflación subiendo = malo (rojo)
                            : isNegative
                              ? "text-green-600 dark:text-green-400" // Inflación bajando = bueno (verde)
                              : "text-muted-foreground"
                        }`}
                      >
                        {isPositive && <TrendingUp className="h-3 w-3" />}
                        {isNegative && <TrendingDown className="h-3 w-3" />}
                        {isNeutral && <Minus className="h-3 w-3" />}
                        <span>
                          {isPositive ? "+" : ""}
                          {formatCurrency(indicator.change!, 2)} {indicator.unit}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Fecha */}
                  <div className="text-xs text-muted-foreground text-right">
                    {new Date(indicator.date).toLocaleDateString(jsLocale, {
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                </div>

              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
