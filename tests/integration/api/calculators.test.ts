import { describe, it, expect } from "vitest"

/**
 * Integration tests for calculator-related API endpoints
 * 
 * NOTE: These tests are skipped because they require a running development server.
 * To run these tests:
 * 1. Start the dev server: npm run dev
 * 2. In another terminal, run: npm test tests/integration/
 * 
 * These tests verify the actual API endpoints work correctly.
 */

describe.skip("Calculator APIs - Integration Tests", () => {
  describe("Health Check", () => {
    it("should return 200 status", async () => {
      const response = await fetch("http://localhost:3000/api/health")
      expect(response.status).toBe(200)
    })

    it("should return JSON response", async () => {
      const response = await fetch("http://localhost:3000/api/health")
      const data = await response.json()
      expect(data).toBeDefined()
      expect(data.status).toBe("ok")
    })
  })

  describe("Convert API - Error Handling", () => {
    it("should handle missing parameters", async () => {
      const response = await fetch("http://localhost:3000/api/convert")
      expect(response.status).toBe(400)
    })

    it("should handle invalid from unit", async () => {
      const response = await fetch("http://localhost:3000/api/convert?value=100&from=invalid&to=meters&category=length")
      expect(response.status).toBe(400)
    })

    it("should handle invalid category", async () => {
      const response = await fetch("http://localhost:3000/api/convert?value=100&from=meters&to=feet&category=invalid")
      expect(response.status).toBe(400)
    })

    it("should handle negative values appropriately", async () => {
      const response = await fetch("http://localhost:3000/api/convert?value=-100&from=meters&to=feet&category=length")
      const data = await response.json()
      expect(data.result).toBeDefined()
      expect(typeof data.result).toBe("number")
    })

    it("should handle zero value", async () => {
      const response = await fetch("http://localhost:3000/api/convert?value=0&from=meters&to=feet&category=length")
      expect(response.status).toBe(200)
      const data = await response.json()
      expect(data.result).toBe(0)
    })
  })

  describe("Currencies API - Validation", () => {
    it("should return array of currencies", async () => {
      const response = await fetch("http://localhost:3000/api/currencies")
      const data = await response.json()
      expect(Array.isArray(data.currencies)).toBe(true)
    })

    it("should include major currencies", async () => {
      const response = await fetch("http://localhost:3000/api/currencies")
      const data = await response.json()
      const currencyCodes = data.currencies.map((c: any) => c.code)
      expect(currencyCodes).toContain("USD")
      expect(currencyCodes).toContain("EUR")
      expect(currencyCodes).toContain("GBP")
    })

    it("should return currencies with required fields", async () => {
      const response = await fetch("http://localhost:3000/api/currencies")
      const data = await response.json()
      const firstCurrency = data.currencies[0]
      expect(firstCurrency).toHaveProperty("code")
      expect(firstCurrency).toHaveProperty("name")
      expect(firstCurrency).toHaveProperty("symbol")
    })
  })
})

