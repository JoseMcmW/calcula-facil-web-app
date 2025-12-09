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
  /** Slot de AdSense (ID del bloque de anuncios) */
  adSlot?: string
}

export function AdSenseSpace({ size = "rectangle", className = "", adSlot }: AdSenseSpaceProps) {
  const publisherId = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID
  const isProduction = process.env.NODE_ENV === 'production'
  const [isMounted, setIsMounted] = useState(false)

  // Dimensiones según el tipo de anuncio
  const dimensions = {
    leaderboard: { width: 728, height: 90, label: "728x90" },
    rectangle: { width: 300, height: 250, label: "300x250" },
    sidebar: { width: 300, height: 600, label: "300x600" }, // Updated to standard sidebar size
    "mobile-banner": { width: 320, height: 50, label: "320x50" },
  }

  const { height, width, label } = dimensions[size]

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted || !isProduction || !publisherId || !adSlot) return

    try {
      // Push el ad a AdSense solo si no se ha hecho ya para este slot específico
      // Nota: AdSense maneja esto internamente, pero el try-catch protege contra errores
      if (typeof window !== 'undefined') {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({})
      }
    } catch (err) {
      console.error('AdSense error:', err)
    }
  }, [isMounted, isProduction, publisherId, adSlot])

  // Si no hay adSlot, mostramos un error en desarrollo o nada en producción
  if (!adSlot) {
    if (!isProduction) {
      return (
        <div className={`flex items-center justify-center rounded-lg border border-red-500 bg-red-50 p-4 text-red-500 ${className}`}>
          Error: Falta adSlot ID
        </div>
      )
    }
    return null
  }

  // En desarrollo, mostrar placeholder
  if (!isProduction || !publisherId) {
    return (
      <div
        className={`flex items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 w-full ${className}`}
        style={{ minHeight: `${height}px`, width: '100%', maxWidth: size === 'leaderboard' ? '100%' : `${width}px` }}
        role="complementary"
        aria-label="Espacio publicitario"
      >
        <div className="text-center p-4">
          <p className="font-mono text-sm font-bold">Google AdSense</p>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-[10px] text-muted-foreground mt-1 font-mono">{adSlot}</p>
        </div>
      </div>
    )
  }

  if (!isMounted) return null

  return (
    <div
      className={`relative w-full flex justify-center overflow-hidden bg-muted/5 ${className}`}
      style={{ minHeight: `${height}px` }}
    >
      {/* Script de AdSense - se carga una vez globalmente, pero Next.js lo maneja bien */}
      <Script
        async
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`}
        strategy="afterInteractive"
        crossOrigin="anonymous"
      />

      {/* Contenedor del anuncio */}
      <ins
        className="adsbygoogle"
        style={{
          display: 'block',
          width: '100%',
          minHeight: `${height}px`,
          textAlign: 'center',
        }}
        data-ad-client={publisherId}
        data-ad-slot={adSlot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  )
}
