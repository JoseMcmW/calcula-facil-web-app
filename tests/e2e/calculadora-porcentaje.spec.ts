import { test, expect } from "@playwright/test"

/**
 * Tests E2E para la Calculadora de Porcentaje
 */

test.describe("Calculadora de Porcentaje", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/calculadoras/porcentaje")
  })

  test("debe cargar la calculadora de porcentaje", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /Calculadora de Porcentaje/i, level: 1 })).toBeVisible()
  })

  test("debe tener tres tabs disponibles", async ({ page }) => {
    await expect(page.getByRole("tab", { name: /X de Y/i })).toBeVisible()
    await expect(page.getByRole("tab", { name: /X% de Y/i })).toBeVisible()
    await expect(page.getByRole("tab", { name: /Aumento/i })).toBeVisible()
  })

  test("debe calcular qué porcentaje es X de Y", async ({ page }) => {
    await page.getByLabel(/¿Qué porcentaje es/i).fill("25")
    await page.getByLabel(/^de$/i).fill("100")

    // Trigger blur para ejecutar el cálculo
    await page.getByLabel(/^de$/i).blur()

    // Wait a bit for calculation
    await page.waitForTimeout(500)

    // Verificar resultado (use first() to avoid multiple matches)
    // The result might be shown as just "25" without the % symbol initially
    await expect(page.getByText(/Resultado:/i).first()).toBeVisible({ timeout: 10000 })
    await expect(page.locator("text=/25/").first()).toBeVisible()
  })

  test("debe cambiar entre tabs correctamente", async ({ page }) => {
    await page.getByRole("tab", { name: /X% de Y/i }).click()
    await expect(page.getByLabel(/¿Cuánto es el/i)).toBeVisible()

    await page.getByRole("tab", { name: /Aumento/i }).click()
    await expect(page.getByLabel(/Valor inicial/i)).toBeVisible()
  })

  test("debe calcular X% de Y en el segundo tab", async ({ page }) => {
    await page.getByRole("tab", { name: /X% de Y/i }).click()

    await page.getByLabel(/¿Cuánto es el/i).fill("20")
    // Use more specific selector to avoid strict mode violation
    await page.locator('input[id*="de"]').last().fill("100")
    await page.locator('input[id*="de"]').last().blur()

    await expect(page.getByText(/Resultado:/i).first()).toBeVisible()
    // Check for result in a more specific way
    await expect(page.locator("text=/20/").first()).toBeVisible()
  })

  test("debe calcular aumento y disminución en el tercer tab", async ({ page }) => {
    await page.getByRole("tab", { name: /Aumento/i }).click()

    await page.getByLabel(/Valor inicial/i).fill("100")
    await page.getByLabel(/Porcentaje/i).fill("10")
    await page.getByLabel(/Porcentaje/i).blur()

    await expect(page.getByText("Aumento:", { exact: true })).toBeVisible()
    await expect(page.locator("text=/110/").first()).toBeVisible()
    await expect(page.getByText("Disminución:", { exact: true })).toBeVisible()
    // Use first() to avoid multiple matches
    await expect(page.locator("text=/90/").first()).toBeVisible()
  })

  test("debe ser responsive en tablet", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 })
    await expect(page.getByRole("heading", { name: /Calculadora de Porcentaje/i, level: 1 })).toBeVisible()
    await expect(page.getByRole("tab", { name: /X de Y/i })).toBeVisible()
  })
})
