/**
 * AdSenseSpace Component
 * Componente reutilizable para espacios de Google AdSense
 * Muestra placeholder en desarrollo y AdSense en producción
 */

interface AdSenseSpaceProps {
  /** Tamaño del espacio publicitario */
  size?: "leaderboard" | "rectangle" | "sidebar" | "mobile-banner"
  /** Clase CSS adicional */
  className?: string
}

export function AdSenseSpace({ size = "rectangle", className = "" }: AdSenseSpaceProps) {
  // Dimensiones según el tipo de anuncio
  const dimensions = {
    leaderboard: { width: 728, height: 90, label: "728x90" },
    rectangle: { width: 300, height: 250, label: "300x250" },
    sidebar: { width: 160, height: 600, label: "160x600" },
    "mobile-banner": { width: 320, height: 50, label: "320x50" },
  }

  const { height, label } = dimensions[size]

  return (
    <div
      className={`flex items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 ${className}`}
      style={{ minHeight: `${height}px` }}
      role="complementary"
      aria-label="Espacio publicitario"
    >
      <p className="text-xs text-muted-foreground">Google AdSense ({label})</p>
      {/* TODO: Reemplazar con código de AdSense en producción */}
      {/* <ins className="adsbygoogle" ... /> */}
    </div>
  )
}
