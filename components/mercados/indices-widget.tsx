/**
 * Widget de Índices Bursátiles
 * Muestra los principales índices de bolsa
 */

"use client"

import { useMounted } from "@/hooks/use-mounted"

import { DATE_LOCALES } from "@/config/date-locales"
import type { Locale } from "@/config/i18n.config"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { StockIndex } from "@/lib/mercados/types"
import { formatCurrency, formatPercent } from "@/lib/mercados/types"
import type { DictionaryMercados } from "@/types/dictionary"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface IndicesWidgetProps {
  indices: StockIndex[]
  title: string
  loading?: boolean
  locale?: string
  translations?: DictionaryMercados
}

// Mapeo de países a banderas emoji
const countryFlags: Record<string, string> = {
  US: "🇺🇸",
  EU: "🇪🇺",
  ES: "🇪🇸",
  FR: "🇫🇷",
  IT: "🇮🇹",
  MX: "🇲🇽",
  AR: "🇦🇷",
  BR: "🇧🇷",
  GB: "🇬🇧",
}

export function IndicesWidget({ indices, title, loading, locale = "es", translations }: IndicesWidgetProps) {
  const mounted = useMounted()
  const jsLocale = DATE_LOCALES[locale as Locale] ?? DATE_LOCALES.es
  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-16 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  // Filtrar índices con valor 0 (datos no disponibles aún)
  const validIndices = indices.filter((index) => index.value > 0)

  if (validIndices.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">📈</span>
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-sm text-muted-foreground mb-2">
              Datos de índices bursátiles próximamente disponibles
            </p>
            <p className="text-xs text-muted-foreground">
              Integración con Alpha Vantage en progreso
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
          <span className="text-2xl">📈</span>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {validIndices.map((index) => {
            const isPositive = index.changePercent > 0
            const isNegative = index.changePercent < 0
            const isNeutral = index.changePercent === 0

            return (
              <div
                key={index.symbol}
                className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                {/* Name & Country */}
                <div className="flex items-center gap-2 flex-1">
                  <span className="text-xl">{countryFlags[index.country] || "🌍"}</span>
                  <div>
                    <div className="font-semibold text-sm">{index.name}</div>
                    <div className="text-xs text-muted-foreground">{index.symbol}</div>
                  </div>
                </div>

                {/* Value & Change */}
                <div className="text-right">
                  <div className="font-bold text-lg">
                    {formatCurrency(index.value, 2)}
                  </div>
                  <div
                    className={`flex items-center justify-end gap-1 text-xs ${
                      isPositive
                        ? "text-green-600 dark:text-green-400"
                        : isNegative
                          ? "text-red-600 dark:text-red-400"
                          : "text-muted-foreground"
                    }`}
                  >
                    {isPositive && <TrendingUp className="h-3 w-3" />}
                    {isNegative && <TrendingDown className="h-3 w-3" />}
                    {isNeutral && <Minus className="h-3 w-3" />}
                    <span>{formatPercent(index.changePercent)}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {validIndices.length > 0 && (
          <div className="mt-4 text-xs text-muted-foreground text-center">
            {mounted && validIndices[0]?.lastUpdate
              ? `${translations?.updated?.at || "Actualizado a las"} ${new Date(validIndices[0].lastUpdate).toLocaleTimeString(jsLocale, {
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
