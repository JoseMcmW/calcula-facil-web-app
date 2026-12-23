/**
 * Widget de Divisas / Exchange Rates
 * Muestra las tasas de cambio principales
 */

"use client"

import { useMounted } from "@/hooks/use-mounted"

import { DATE_LOCALES } from "@/config/date-locales"
import type { Locale } from "@/config/i18n.config"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { ExchangeRate } from "@/lib/mercados/types"
import { formatCurrency, formatPercent } from "@/lib/mercados/types"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

import type { DictionaryMercados } from "@/types/dictionary"

interface DivisasWidgetProps {
  rates: ExchangeRate[]
  title?: string
  loading?: boolean
  lastUpdate?: string
  isLoading?: boolean
  locale?: string
  translations?: DictionaryMercados
}

export function DivisasWidget({ rates, title = "Tasas de Cambio", loading = false, isLoading, locale = "es", translations }: DivisasWidgetProps) {
  const mounted = useMounted()
  const jsLocale = DATE_LOCALES[locale as Locale] ?? DATE_LOCALES.es
  const displayLoading = loading || isLoading
  if (displayLoading) {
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

  if (!rates || rates.length === 0) {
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

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">💱</span>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {rates.slice(0, 15).map((rate) => {
            const isPositive = rate.changePercent24h > 0
            const isNegative = rate.changePercent24h < 0
            const isNeutral = rate.changePercent24h === 0

            return (
              <div
                key={rate.symbol}
                className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <div className="flex-1">
                  <div className="font-semibold text-sm">{rate.symbol}</div>
                  <div className="text-xs text-muted-foreground">
                    {rate.base} → {rate.target}
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-bold text-lg">
                    {formatCurrency(rate.rate, 4)}
                  </div>
                  <div
                    className={`flex items-center gap-1 text-xs ${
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
                    <span>{formatPercent(rate.changePercent24h)}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-4 text-xs text-muted-foreground text-center">
          {mounted && rates[0]?.lastUpdate
            ? `${translations?.updated?.at || "Actualizado a las"} ${new Date(rates[0].lastUpdate).toLocaleTimeString(jsLocale, {
                hour: "2-digit",
                minute: "2-digit",
              })}`
            : mounted ? "N/A" : "\u00a0"}
        </div>
      </CardContent>
    </Card>
  )
}
