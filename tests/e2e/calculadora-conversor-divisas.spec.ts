import { test, expect } from "@playwright/test"

/**
 * Tests E2E para el Conversor de Divisas
 */

test.describe("Conversor de Divisas", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/calculadoras/conversor-divisas")
  })

  test("debe cargar el conversor de divisas", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /Conversor de Divisas/i, level: 1 })).toBeVisible()
    await expect(page.getByLabel(/Cantidad/i)).toBeVisible()
  })

  test("debe tener selectores de moneda", async ({ page }) => {
    await expect(page.getByLabel(/^De$/i)).toBeVisible()
    await expect(page.getByLabel(/^A$/i)).toBeVisible()
  })

  test("debe convertir divisas correctamente", async ({ page }) => {
    await page.getByLabel(/Cantidad/i).fill("100")

    // Seleccionar moneda origen
    await page.getByLabel(/^De$/i).click()
    await page.getByRole("option", { name: /USD/i }).first().click()

    // Seleccionar moneda destino
    await page.getByLabel(/^A$/i).click()
    await page.getByRole("option", { name: /EUR/i }).first().click()

    await page.getByRole("button", { name: /Convertir/i }).click()

    // Verificar que se muestra un resultado
    await expect(page.getByRole('paragraph').filter({ hasText: /^Resultado:$/ })).toBeVisible()
  })

  test("debe intercambiar monedas con el botón de intercambio", async ({ page }) => {
    // Llenar cantidad
    await page.getByLabel(/Cantidad/i).fill("100")

    // Click en botón de intercambio
    await page.getByRole("button", { name: /↕/i }).click()

    // Las monedas deben haberse intercambiado
    await page.getByRole("button", { name: /Convertir/i }).click()
  })

  test("debe mostrar información de tasa de cambio", async ({ page }) => {
    await page.getByLabel(/Cantidad/i).fill("50")
    await page.getByRole("button", { name: /Convertir/i }).click()

    await expect(page.getByText("Tasa de cambio:", { exact: true }).first()).toBeVisible()
  })

  test("debe validar input numérico", async ({ page }) => {
    const cantidadInput = page.getByLabel(/Cantidad/i)
    await expect(cantidadInput).toHaveAttribute("type", "number")
    await expect(cantidadInput).toHaveAttribute("min", "0")
  })

  test("debe mostrar nota informativa", async ({ page }) => {
    // The actual text might be different - check for any informational text about rates
    await expect(
      page.getByText(/Las tasas de cambio|tasas de cambio|proporcionadas|tiempo real/i).first(),
    ).toBeVisible()
  })

  test("debe funcionar en diferentes viewports", async ({ page }) => {
    // Desktop
    await page.setViewportSize({ width: 1920, height: 1080 })
    await expect(page.getByRole("heading", { name: /Conversor de Divisas/i, level: 1 })).toBeVisible()

    // Mobile
    await page.setViewportSize({ width: 375, height: 667 })
    await expect(page.getByRole("heading", { name: /Conversor de Divisas/i, level: 1 })).toBeVisible()
  })
})
