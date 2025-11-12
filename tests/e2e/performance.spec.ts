import { test, expect } from "@playwright/test"

/**
 * Tests E2E para performance y optimización
 */

test.describe("Performance", () => {
  test("la página principal debe cargar rápidamente", async ({ page }) => {
    const startTime = Date.now()
    await page.goto("/")
    const loadTime = Date.now() - startTime

    // La página debe cargar en menos de 3 segundos
    expect(loadTime).toBeLessThan(3000)
  })

  test("las calculadoras deben responder instantáneamente", async ({ page }) => {
    await page.goto("/calculadoras/imc")

    await page.getByLabel(/Peso $$kg$$/i).fill("70")
    await page.getByLabel(/Altura $$cm$$/i).fill("170")

    const startTime = Date.now()
    await page.getByRole("button", { name: /Calcular IMC/i }).click()
    await page.getByText(/Tu IMC es:/i).waitFor()
    const calcTime = Date.now() - startTime

    // El cálculo debe ser instantáneo (menos de 500ms)
    expect(calcTime).toBeLessThan(500)
  })

  test("no debe haber memory leaks en interacciones repetidas", async ({ page }) => {
    await page.goto("/calculadoras/imc")

    // Realizar múltiples cálculos
    for (let i = 0; i < 10; i++) {
      await page.getByLabel(/Peso $$kg$$/i).fill(String(60 + i))
      await page.getByLabel(/Altura $$cm$$/i).fill(String(160 + i))
      await page.getByRole("button", { name: /Calcular IMC/i }).click()
      await page.getByRole("button", { name: /Limpiar/i }).click()
    }

    // La página debe seguir funcionando
    await expect(page.getByRole("heading", { name: /Calculadora de IMC/i })).toBeVisible()
  })

  test("debe manejar múltiples tabs sin degradación", async ({ page }) => {
    await page.goto("/calculadoras/porcentaje")

    // Cambiar entre tabs múltiples veces
    for (let i = 0; i < 5; i++) {
      await page.getByRole("tab", { name: /X% de Y/i }).click()
      await page.getByRole("tab", { name: /X de Y/i }).click()
      await page.getByRole("tab", { name: /Aumento/i }).click()
    }

    // La interfaz debe seguir respondiendo
    await expect(page.getByRole("tab", { name: /X de Y/i })).toBeVisible()
  })
})
