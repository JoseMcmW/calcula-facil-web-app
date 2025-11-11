/**
 * Legal Disclaimer Component
 * Mensaje de advertencia legal discreto para las calculadoras
 * Indica que los resultados son estimaciones y deben ser verificados
 */

import { AlertCircle } from "lucide-react"

export function LegalDisclaimer() {
  return (
    <div className="flex items-start gap-2 rounded-lg border border-muted bg-muted/30 p-3 text-sm text-muted-foreground">
      <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
      <p className="text-pretty leading-relaxed">
        Los resultados son estimaciones informativas y no sustituyen la evaluación de un profesional calificado.
      </p>
    </div>
  )
}
