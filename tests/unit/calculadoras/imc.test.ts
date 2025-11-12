import { describe, it, expect } from "vitest"

/**
 * Tests para la lógica de cálculo de IMC
 * Extrayendo la lógica pura de la calculadora
 */

// Función de cálculo pura extraída
function calcularIMC(peso: number, alturaCm: number): number {
  const alturaM = alturaCm / 100
  return peso / (alturaM * alturaM)
}

function obtenerCategoria(imc: number): string {
  if (imc < 18.5) return "Bajo peso"
  if (imc < 25) return "Peso normal"
  if (imc < 30) return "Sobrepeso"
  return "Obesidad"
}

describe("Calculadora de IMC - Lógica de cálculo", () => {
  describe("calcularIMC", () => {
    it("debe calcular el IMC correctamente", () => {
      const imc = calcularIMC(70, 170)
      expect(imc).toBeCloseTo(24.22, 2)
    })

    it("debe calcular IMC para peso bajo", () => {
      const imc = calcularIMC(50, 170)
      expect(imc).toBeCloseTo(17.3, 1)
    })

    it("debe calcular IMC para sobrepeso", () => {
      const imc = calcularIMC(90, 170)
      expect(imc).toBeCloseTo(31.14, 2)
    })

    it("debe manejar diferentes alturas", () => {
      const imc1 = calcularIMC(70, 180)
      const imc2 = calcularIMC(70, 160)
      expect(imc1).toBeLessThan(imc2)
    })

    it("debe retornar valores positivos", () => {
      const imc = calcularIMC(65, 165)
      expect(imc).toBeGreaterThan(0)
    })
  })

  describe("obtenerCategoria", () => {
    it("debe clasificar bajo peso correctamente", () => {
      expect(obtenerCategoria(17)).toBe("Bajo peso")
      expect(obtenerCategoria(18.4)).toBe("Bajo peso")
    })

    it("debe clasificar peso normal correctamente", () => {
      expect(obtenerCategoria(18.5)).toBe("Peso normal")
      expect(obtenerCategoria(22)).toBe("Peso normal")
      expect(obtenerCategoria(24.9)).toBe("Peso normal")
    })

    it("debe clasificar sobrepeso correctamente", () => {
      expect(obtenerCategoria(25)).toBe("Sobrepeso")
      expect(obtenerCategoria(27)).toBe("Sobrepeso")
      expect(obtenerCategoria(29.9)).toBe("Sobrepeso")
    })

    it("debe clasificar obesidad correctamente", () => {
      expect(obtenerCategoria(30)).toBe("Obesidad")
      expect(obtenerCategoria(35)).toBe("Obesidad")
      expect(obtenerCategoria(40)).toBe("Obesidad")
    })
  })
})
