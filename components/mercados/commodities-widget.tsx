/**
 * Widget de Commodities (Materias Primas)
 * Muestra oro, petróleo, soja, café, etc.
 */

"use client"

import { useMounted } from "@/hooks/use-mounted"

import { DATE_LOCALES } from "@/config/date-locales"
import type { Locale } from "@/config/i18n.config"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Commodity } from "@/lib/mercados/types"
import { formatCurrency, formatPercent } from "@/lib/mercados/types"
import type { DictionaryMercados } from "@/types/dictionary"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface CommoditiesWidgetProps {
  commodities: Commodity[]
  title?: string
  loading?: boolean
  lastUpdate?: string
  isLoading?: boolean
  locale?: string
  translations?: DictionaryMercados
}

// Mapeo de símbolos a emojis
const commodityEmojis: Record<string, string> = {
  "GC=F": "🥇", // Oro
  "CL=F": "🛢️", // Petróleo WTI
  "BZ=F": "🛢️", // Petróleo Brent
  "ZS=F": "🌾", // Soja
  "KC=F": "☕", // Café
}

// Mapeo de colores
const commodityColors: Record<string, string> = {
  "GC=F": "border-l-yellow-500",
  "CL=F": "border-l-blue-600",
  "BZ=F": "border-l-blue-500",
  "ZS=F": "border-l-green-600",
  "KC=F": "border-l-amber-700",
}

export function CommoditiesWidget({ commodities, title = "Materias Primas", loading = false, isLoading, locale = "es", translations }: CommoditiesWidgetProps) {
  const mounted = useMounted()
  const jsLocale = DATE_LOCALES[locale as Locale] ?? DATE_LOCALES.es

  // Helper function to get translated commodity name
  const getCommodityName = (symbol: string): string => {
    const commodityNames = translations?.commodityNames as Record<string, string> | undefined
    return commodityNames?.[symbol] || symbol
  }
  const displayLoading = loading || isLoading
  if (displayLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  // Filtrar commodities con precio 0 (datos no disponibles aún)
  const validCommodities = commodities.filter((commodity) => commodity.price > 0)

  if (validCommodities.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">📦</span>
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-sm text-muted-foreground mb-2">
              Datos de commodities próximamente disponibles
            </p>
            <p className="text-xs text-muted-foreground">
              Integración en progreso
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">📦</span>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {validCommodities.map((commodity) => {
            const isPositive = commodity.changePercent > 0
            const isNegative = commodity.changePercent < 0
            const isNeutral = commodity.changePercent === 0

            return (
              <div
                key={commodity.symbol}
                className={`border-l-4 ${
                  commodityColors[commodity.symbol] || "border-l-gray-500"
                } bg-card p-4 rounded-lg hover:bg-accent/50 transition-colors`}
              >
                {/* Header */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">
                    {commodityEmojis[commodity.symbol] || "📦"}
                  </span>
                  <div className="text-sm font-medium">{getCommodityName(commodity.symbol)}</div>
                </div>

                {/* Price */}
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-2xl font-bold">
                      ${formatCurrency(commodity.price, 2)}
                    </div>
                    <div className="text-xs text-muted-foreground">{commodity.unit}</div>
                  </div>

                  {/* Change */}
                  <div
                    className={`flex items-center gap-1 text-sm ${
                      isPositive
                        ? "text-green-600 dark:text-green-400"
                        : isNegative
                          ? "text-red-600 dark:text-red-400"
                          : "text-muted-foreground"
                    }`}
                  >
                    {isPositive && <TrendingUp className="h-4 w-4" />}
                    {isNegative && <TrendingDown className="h-4 w-4" />}
                    {isNeutral && <Minus className="h-4 w-4" />}
                    <span className="font-semibold">
                      {formatPercent(commodity.changePercent)}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {validCommodities.length > 0 && (
          <div className="mt-4 text-xs text-muted-foreground text-center">
            {mounted && validCommodities[0]?.lastUpdate
              ? `${translations?.updated?.at || "Actualizado a las"} ${new Date(validCommodities[0].lastUpdate).toLocaleTimeString(jsLocale, {
                  hour: "2-digit",
                  minute: "2-digit",
                })}`
              : mounted ? "N/A" : "\u00a0"}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
