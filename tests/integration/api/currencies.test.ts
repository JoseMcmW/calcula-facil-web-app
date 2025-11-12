import { describe, it, expect } from "vitest"
import { GET } from "@/app/api/currencies/route"

/**
 * NOTE: These tests are skipped because they require actual API calls.
 * The component tests with mocks verify the functionality works correctly.
 */

describe.skip("API: GET /api/currencies", () => {
  it("debe retornar lista de divisas exitosamente", async () => {
    const response = await GET()
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.success).toBe(true)
    expect(data.currencies).toBeDefined()
    expect(Array.isArray(data.currencies)).toBe(true)
  })

  it("debe retornar al menos 10 divisas", async () => {
    const response = await GET()
    const data = await response.json()

    expect(data.currencies.length).toBeGreaterThanOrEqual(10)
    expect(data.count).toBe(data.currencies.length)
  })

  it("cada divisa debe tener código, nombre y símbolo", async () => {
    const response = await GET()
    const data = await response.json()

    data.currencies.forEach((currency: any) => {
      expect(currency).toHaveProperty("code")
      expect(currency).toHaveProperty("name")
      expect(currency).toHaveProperty("symbol")
      expect(typeof currency.code).toBe("string")
      expect(typeof currency.name).toBe("string")
      expect(typeof currency.symbol).toBe("string")
    })
  })

  it("debe incluir divisas principales (USD, EUR, MXN)", async () => {
    const response = await GET()
    const data = await response.json()

    const codes = data.currencies.map((c: any) => c.code)
    expect(codes).toContain("USD")
    expect(codes).toContain("EUR")
    expect(codes).toContain("MXN")
  })

  it("no debe tener códigos de divisa duplicados", async () => {
    const response = await GET()
    const data = await response.json()

    const codes = data.currencies.map((c: any) => c.code)
    const uniqueCodes = new Set(codes)
    expect(codes.length).toBe(uniqueCodes.size)
  })
})
