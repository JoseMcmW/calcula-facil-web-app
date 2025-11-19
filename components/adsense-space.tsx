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
  const [adDetected, setAdDetected] = useState(false)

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
    if (!isProduction || !publisherId || !(window as any).adsbygoogle) {
      return
    }

    try {
      // Push el ad a AdSense
      (window as any).adsbygoogle.push({})

      // Buscar el elemento ins con la clase adsbygoogle
      const insElement = document.querySelector('.adsbygoogle') as HTMLElement | null
      if (!insElement) {
        // Si no existe el elemento, marcar como cargado
        const timer = setTimeout(() => setAdLoaded(true), 500)
        return () => clearTimeout(timer)
      }

      // Usar MutationObserver para detectar cuando el ad realmente se ha renderizado
      let hasDetected = false
      const observer = new MutationObserver(() => {
        if (!hasDetected) {
          // Verificar si el ad se ha renderizado (tiene atributos de data-ad-status o children)
          const hasAdContent =
            insElement.hasAttribute('data-ad-status') ||
            insElement.children.length > 0 ||
            insElement.style.display !== 'none'

          if (hasAdContent) {
            hasDetected = true
            setAdDetected(true)
            setAdLoaded(true)
            observer.disconnect()
          }
        }
      })

      // Observar cambios en el elemento y sus atributos
      observer.observe(insElement, {
        childList: true,
        attributes: true,
        attributeFilter: ['data-ad-status', 'style', 'class'],
        subtree: true,
      })

      // Timeout de seguridad: si después de 5000ms no se detecta el ad, ocultamos todo
      const timeoutId = setTimeout(() => {
        if (!hasDetected) {
          // No se detectó ad real - no renderizar nada en producción
          setAdLoaded(true)
          observer.disconnect()
        }
      }, 5000)

      return () => {
        clearTimeout(timeoutId)
        observer.disconnect()
      }
    } catch (err) {
      console.error('AdSense error:', err)
      // Si hay error, igual marcamos como cargado para no quedar en skeleton
      setAdLoaded(true)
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

  // En producción: si se cargó el timeout sin detectar ads reales, no renderizar NADA
  // Esto evita que aparezcan iframes/cuadros blancos vacíos mientras esperas aprobación
  if (isProduction && adLoaded && !adDetected) {
    return null
  }

  // En producción, mostrar anuncio real con skeleton loading
  // SOLO renderiza el script e ins element si se detectó ad real O si aún estamos esperando
  return (
    <>
      {/* Script de AdSense - se carga solo una vez (solo en producción con ads detectados) */}
      {adDetected && (
        <Script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`}
          strategy="afterInteractive"
          crossOrigin="anonymous"
        />
      )}

      {/* Contenedor del anuncio - solo renderizar mientras estamos detectando o si ya hay ads */}
      {!adLoaded && (
        <div
          className={`relative w-full rounded-lg overflow-hidden bg-muted/40 ${className}`}
          style={{ minHeight: `${height}px` }}
        >
          {/* Skeleton loading - visible mientras detectamos el ad */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-muted via-muted/50 to-muted animate-pulse"
            aria-hidden="true"
          />
        </div>
      )}

      {/* Ad container - solo si se detectó ad real */}
      {adDetected && (
        <div
          className={`relative w-full rounded-lg overflow-hidden bg-muted/40 ${className}`}
          style={{ minHeight: `${height}px` }}
        >
          <div className="w-full h-full">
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
      )}
    </>
  )
}
