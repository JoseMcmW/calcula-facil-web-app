/**
 * Widget de Criptomonedas
 * Muestra las top 10 criptomonedas
 */

"use client"

import { useNow } from "@/hooks/use-now"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { CryptoAsset } from "@/lib/mercados/types"
import { formatCurrency, formatPercent, formatLargeNumber } from "@/lib/mercados/types"
import type { DictionaryMercados } from "@/types/dictionary"
import { TrendingUp, TrendingDown } from "lucide-react"
import Image from "next/image"

interface CryptoWidgetProps {
  assets: CryptoAsset[]
  title?: string
  loading?: boolean
  lastUpdate?: string
  isLoading?: boolean
  locale?: string
  translations?: DictionaryMercados
}

export function CryptoWidget({ assets, title = "Criptomonedas", loading = false, isLoading, locale = "es", translations }: CryptoWidgetProps) {
  const now = useNow()
  const displayLoading = loading || isLoading
  if (displayLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-20 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!assets || assets.length === 0) {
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
          <span className="text-2xl">₿</span>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {assets.map((asset, index) => {
            const isPositive = asset.priceChangePercent24h > 0
            const isNegative = asset.priceChangePercent24h < 0

            return (
              <div
                key={asset.id}
                className="flex items-center gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                {/* Rank & Image */}
                <div className="flex items-center gap-2 w-12">
                  <span className="text-xs text-muted-foreground font-medium">
                    #{index + 1}
                  </span>
                  {asset.image && (
                    <div className="relative w-6 h-6 flex-shrink-0">
                      <Image
                        src={asset.image}
                        alt={asset.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                  )}
                </div>

                {/* Name & Symbol */}
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm truncate">{asset.name}</div>
                  <div className="text-xs text-muted-foreground">{asset.symbol}</div>
                </div>

                {/* Price & Change */}
                <div className="text-right">
                  <div className="font-bold">
                    ${formatCurrency(asset.currentPrice, asset.currentPrice < 1 ? 6 : 2)}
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
                    {isPositive ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    <span>{formatPercent(asset.priceChangePercent24h)}</span>
                  </div>
                </div>

                {/* Market Cap (solo visible en desktop) */}
                <div className="hidden lg:block text-right text-xs text-muted-foreground min-w-[80px]">
                  <div>MCap</div>
                  <div>${formatLargeNumber(asset.marketCap)}</div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-4 text-xs text-muted-foreground text-center">
          {assets[0]?.lastUpdate
            ? (() => {
                const minutes = Math.max(
                  0,
                  Math.floor((now - new Date(assets[0].lastUpdate).getTime()) / 60000)
                )
                if (minutes === 0) {
                  return translations?.updated?.now || "Actualizado ahora"
                }
                const template = translations?.updated?.minutesAgo || "Actualizado hace {minutes} minutos"
                return template.replace("{minutes}", minutes.toString())
              })()
            : "N/A"}
        </div>
      </CardContent>
    </Card>
  )
}
