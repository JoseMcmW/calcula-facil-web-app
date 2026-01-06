'use client'

import { useEffect } from 'react'

// Definir el tipo para la configuración de AdSense
interface AdSenseConfig {
  google_ad_client: string;
  enable_page_level_ads: boolean;
}

// Añadir declaración de tipo para adsbygoogle
declare global {
  interface Window {
    adsbygoogle: {
      push: (params: { google_ad_client: string; enable_page_level_ads: boolean }) => void
    }[];
  }
}

export function AutoAds() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return
    
    // Verificar si el script ya existe
    if (document.querySelector('script[src*="pagead2.googlesyndication.com"]')) {
      return
    }

    // Cargar el script de Auto Ads
    const script = document.createElement('script')
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-${process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID}`
    script.async = true
    script.crossOrigin = "anonymous"
    
    // Configuración de Auto Ads
    script.onload = () => {
      if (window.adsbygoogle) {
        window.adsbygoogle.push({ 
          google_ad_client: `ca-pub-${process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID}`,
          enable_page_level_ads: true
        } as const)
      }
    }

    document.head.appendChild(script)

    return () => {
      // Limpieza opcional si es necesario
    }
  }, [])

  return null // No renderiza nada en el DOM
}