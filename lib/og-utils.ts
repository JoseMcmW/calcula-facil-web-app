/**
 * Utility functions for generating dynamic OG image URLs
 */

export interface OGImageParams {
  title?: string
  description?: string
  type?: "home" | "calculator"
  slug?: string
}

/**
 * Generate OG image URL with parameters
 */
export function generateOGImageUrl(
  baseUrl: string,
  params: OGImageParams
): string {
  const queryParams = new URLSearchParams()

  if (params.title) {
    queryParams.append("title", params.title)
  }
  if (params.description) {
    queryParams.append("description", params.description)
  }
  if (params.type) {
    queryParams.append("type", params.type)
  }
  if (params.slug) {
    queryParams.append("slug", params.slug)
  }

  const query = queryParams.toString()
  return `${baseUrl}/api/og${query ? `?${query}` : ""}`
}

/**
 * Calculator OG image metadata
 */
export const calculatorOGData = {
  porcentaje: {
    title: "Calculadora de Porcentaje",
    description: "Calcula porcentajes, aumentos y descuentos al instante",
  },
  imc: {
    title: "Calculadora de IMC",
    description: "Calcula tu Índice de Masa Corporal en segundos",
  },
  "interes-compuesto": {
    title: "Calculadora de Interés Compuesto",
    description: "Proyecta el crecimiento de tus inversiones",
  },
  "conversor-divisas": {
    title: "Conversor de Divisas",
    description: "Convierte monedas con tasas actualizadas en tiempo real",
  },
  cientifica: {
    title: "Calculadora Científica",
    description: "Operaciones matemáticas avanzadas: trigonometría, logaritmos y más",
  },
  "conversor-unidades": {
    title: "Conversor de Unidades",
    description: "Convierte longitud, peso, temperatura, volumen y más",
  },
  edad: {
    title: "Calculadora de Edad",
    description: "Calcula tu edad exacta en años, meses y días",
  },
  calorias: {
    title: "Calculadora de Calorías",
    description: "Estima tu consumo calórico diario personalizado",
  },
  propina: {
    title: "Calculadora de Propina",
    description: "Calcula propinas rápidamente sin esfuerzo",
  },
  velocidad: {
    title: "Calculadora de Velocidad",
    description: "Calcula velocidad, distancia y tiempo de viaje",
  },
  prestamo: {
    title: "Calculadora de Préstamo",
    description: "Planifica tus préstamos y calcula cuotas mensuales",
  },
} as const
