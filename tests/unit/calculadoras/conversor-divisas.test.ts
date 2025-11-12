import { describe, it, expect } from "vitest"

/**
 * Tests para la lógica de conversión de divisas
 */

// Tasas de prueba simplificadas
const tasasCambio: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  MXN: 17.5,
  GBP: 0.79,
}

function convertirDivisas(cantidad: number, monedaOrigen: string, monedaDestino: string): number {
  const enUSD = cantidad / tasasCambio[monedaOrigen]
  return enUSD * tasasCambio[monedaDestino]
}

function obtenerTasaCambio(monedaOrigen: string, monedaDestino: string): number {
  return tasasCambio[monedaDestino] / tasasCambio[monedaOrigen]
}

describe("Conversor de Divisas - Lógica de cálculo", () => {
  describe("convertirDivisas", () => {
    it("debe convertir de USD a EUR correctamente", () => {
      const resultado = convertirDivisas(100, "USD", "EUR")
      expect(resultado).toBeCloseTo(92, 0)
    })

    it("debe convertir de EUR a USD correctamente", () => {
      const resultado = convertirDivisas(92, "EUR", "USD")
      expect(resultado).toBeCloseTo(100, 0)
    })

    it("debe manejar conversión de misma moneda", () => {
      const resultado = convertirDivisas(100, "USD", "USD")
      expect(resultado).toBe(100)
    })

    it("debe convertir cantidades decimales", () => {
      const resultado = convertirDivisas(50.5, "USD", "EUR")
      expect(resultado).toBeCloseTo(46.46, 2)
    })

    it("debe manejar conversiones entre monedas no-USD", () => {
      const resultado = convertirDivisas(100, "EUR", "GBP")
      expect(resultado).toBeCloseTo(85.87, 2)
    })
  })

  describe("obtenerTasaCambio", () => {
    it("debe calcular tasa de cambio correctamente", () => {
      const tasa = obtenerTasaCambio("USD", "EUR")
      expect(tasa).toBeCloseTo(0.92, 2)
    })

    it("debe calcular tasa inversa", () => {
      const tasa = obtenerTasaCambio("EUR", "USD")
      expect(tasa).toBeCloseTo(1.087, 2)
    })

    it("debe retornar 1 para misma moneda", () => {
      const tasa = obtenerTasaCambio("USD", "USD")
      expect(tasa).toBe(1)
    })
  })
})
