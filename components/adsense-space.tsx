'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'

/**
 * AdSenseSpace Component
 * Componente reutilizable para espacios de Google AdSense
 * Muestra anuncios reales en producción con skeleton loading, y placeholder en desarrollo
 */

interface AdSenseSpaceProps {
  /** Tamaño del espacio publicitario */
  size?: "leaderboard" | "rectangle" | "sidebar" | "mobile-banner"
  /** Clase CSS adicional */
  className?: string
  /** Slot de AdSense */
  adSlot?: string
}

export function AdSenseSpace({ size = "rectangle", className = "", adSlot }: AdSenseSpaceProps) {
  const publisherId = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID
  const isProduction = process.env.NODE_ENV === 'production'
  const [adLoaded, setAdLoaded] = useState(false)

  // Dimensiones según el tipo de anuncio
  const dimensions = {
    leaderboard: { width: 728, height: 90, label: "728x90" },
    rectangle: { width: 300, height: 250, label: "300x250" },
    sidebar: { width: 160, height: 600, label: "160x600" },
    "mobile-banner": { width: 320, height: 50, label: "320x50" },
  }

  const { height, label } = dimensions[size]

  // Push ads cuando el componente se monta en producción
  useEffect(() => {
    if (isProduction && publisherId && (window as any).adsbygoogle) {
      try {
        (window as any).adsbygoogle.push({})
        // Marcar como cargado después de un delay mayor para que el anuncio tenga tiempo de renderizar
        const timer = setTimeout(() => setAdLoaded(true), 2000)
        return () => clearTimeout(timer)
      } catch (err) {
        console.error('AdSense error:', err)
        // Si hay error, igual marcamos como cargado para no quedar en skeleton
        setAdLoaded(true)
      }
    }
  }, [isProduction, publisherId])

  // En desarrollo, mostrar placeholder
  if (!isProduction || !publisherId) {
    return (
      <div
        className={`flex items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 w-full ${className}`}
        style={{ minHeight: `${height}px` }}
        role="complementary"
        aria-label="Espacio publicitario"
      >
        <p className="text-xs text-muted-foreground">Google AdSense ({label})</p>
      </div>
    )
  }

  // En producción, mostrar anuncio real con skeleton loading
  return (
    <>
      {/* Script de AdSense - se carga solo una vez */}
      <Script
        async
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`}
        strategy="afterInteractive"
        crossOrigin="anonymous"
      />

      {/* Contenedor del anuncio */}
      <div
        className={`relative w-full rounded-lg overflow-hidden bg-muted/40 ${className}`}
        style={{ minHeight: `${height}px` }}
      >
        {/* Skeleton loading - visible mientras no carga el ad */}
        {!adLoaded && (
          <div
            className="absolute inset-0 bg-gradient-to-r from-muted via-muted/50 to-muted animate-pulse"
            aria-hidden="true"
          />
        )}

        {/* Ad container - con background similar al skeleton para transición suave */}
        <div
          className="w-full h-full"
          style={{
            backgroundColor: !adLoaded ? 'transparent' : undefined,
          }}
        >
          <ins
            className="adsbygoogle"
            style={{
              display: 'block',
              width: '100%',
              minHeight: `${height}px`,
              backgroundColor: 'transparent',
            }}
            data-ad-client={publisherId}
            data-ad-slot={adSlot}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      </div>
    </>
  )
}
