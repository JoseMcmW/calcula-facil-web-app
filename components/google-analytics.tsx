import Script from 'next/script'

/**
 * Google Analytics Component
 * Secure implementation of Google Analytics tracking
 * - Uses next/script with proper security practices
 * - Validates GA ID format before rendering
 * - Prevents XSS by using controlled script injection
 */
export function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID

  // Validate GA ID format (should be like G-XXXXXXXXXX)
  if (!gaId || !isValidGAId(gaId)) {
    if (gaId) {
      console.warn(`Invalid Google Analytics ID format: ${gaId}`)
    }
    return null
  }

  return (
    <>
      {/* Google Analytics - Global Site Tag (gtag.js) */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
        async
      />
      <Script
        id="google-analytics-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: getGAInitScript(gaId),
        }}
      />
    </>
  )
}

/**
 * Validates Google Analytics ID format
 * Valid formats: G-XXXXXXXXXX, UA-XXXXXXXXX-X
 */
function isValidGAId(id: string): boolean {
  const gaIdRegex = /^(G|UA)-[a-zA-Z0-9-]+$/
  return gaIdRegex.test(id) && id.length >= 10
}

/**
 * Generates the GA initialization script
 * Keeps HTML separate from logic for better security
 */
function getGAInitScript(gaId: string): string {
  // Escape the GA ID to prevent any injection (though it's already validated)
  const escapedGAId = gaId.replace(/['"]/g, '')

  return `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${escapedGAId}');
  `.trim()
}
