import { describe, it, expect } from "vitest"

/**
 * Tests para la lógica de cálculo de porcentajes
 */

// Funciones de cálculo puras extraídas
function calcularPorcentajeDe(x: number, y: number): number {
  return (x / y) * 100
}

function calcularXPorcentoDe(porcentaje: number, de: number): number {
  return (porcentaje / 100) * de
}

function calcularAumento(valor: number, porcentaje: number): number {
  return valor * (1 + porcentaje / 100)
}

function calcularDisminucion(valor: number, porcentaje: number): number {
  return valor * (1 - porcentaje / 100)
}

describe("Calculadora de Porcentaje - Lógica de cálculo", () => {
  describe("calcularPorcentajeDe", () => {
    it("debe calcular qué porcentaje es X de Y", () => {
      expect(calcularPorcentajeDe(25, 100)).toBe(25)
      expect(calcularPorcentajeDe(50, 200)).toBe(25)
      expect(calcularPorcentajeDe(75, 150)).toBe(50)
    })

    it("debe manejar decimales correctamente", () => {
      expect(calcularPorcentajeDe(33.33, 100)).toBeCloseTo(33.33, 2)
    })

    it("debe manejar valores mayores al 100%", () => {
      expect(calcularPorcentajeDe(150, 100)).toBe(150)
    })
  })

  describe("calcularXPorcentoDe", () => {
    it("debe calcular el X% de Y correctamente", () => {
      expect(calcularXPorcentoDe(10, 100)).toBe(10)
      expect(calcularXPorcentoDe(25, 200)).toBe(50)
      expect(calcularXPorcentoDe(50, 80)).toBe(40)
    })

    it("debe manejar porcentajes decimales", () => {
      expect(calcularXPorcentoDe(12.5, 100)).toBe(12.5)
    })

    it("debe calcular 0% correctamente", () => {
      expect(calcularXPorcentoDe(0, 100)).toBe(0)
    })

    it("debe calcular 100% correctamente", () => {
      expect(calcularXPorcentoDe(100, 50)).toBe(50)
    })
  })

  describe("calcularAumento", () => {
    it("debe calcular aumento porcentual correctamente", () => {
      expect(calcularAumento(100, 10)).toBeCloseTo(110, 2)
      expect(calcularAumento(50, 20)).toBeCloseTo(60, 2)
    })

    it("debe manejar aumentos grandes", () => {
      expect(calcularAumento(100, 100)).toBeCloseTo(200, 2)
      expect(calcularAumento(100, 200)).toBeCloseTo(300, 2)
    })
  })

  describe("calcularDisminucion", () => {
    it("debe calcular disminución porcentual correctamente", () => {
      expect(calcularDisminucion(100, 10)).toBe(90)
      expect(calcularDisminucion(50, 20)).toBe(40)
    })

    it("debe manejar descuentos del 100%", () => {
      expect(calcularDisminucion(100, 100)).toBe(0)
    })

    it("debe manejar descuentos del 50%", () => {
      expect(calcularDisminucion(200, 50)).toBe(100)
    })
  })
})
