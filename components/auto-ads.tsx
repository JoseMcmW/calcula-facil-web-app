'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    adsbygoogle: any[]
  }
}

export function AutoAds() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return

    // Evitar cargar el script más de una vez
    if (document.querySelector('script[src*="pagead2.googlesyndication.com"]')) {
      return
    }

    const script = document.createElement('script')
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-${process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID}`
    script.async = true
    script.crossOrigin = 'anonymous'

    script.onload = () => {
      window.adsbygoogle = window.adsbygoogle || []
      window.adsbygoogle.push({
        google_ad_client: `ca-pub-${process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID}`,
        enable_page_level_ads: true
      })
    }

    document.head.appendChild(script)
  }, [])

  return null
}
