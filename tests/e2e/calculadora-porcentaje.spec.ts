import { test, expect } from "@playwright/test"

/**
 * Tests E2E para la Calculadora de Porcentaje
 */

test.describe("Calculadora de Porcentaje", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/calculadoras/porcentaje")
  })

  test("debe cargar la calculadora de porcentaje", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /Calculadora de Porcentaje/i })).toBeVisible()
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

    // Verificar resultado
    await expect(page.getByText(/Resultado:/i)).toBeVisible()
    await expect(page.getByText(/25%/i)).toBeVisible()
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
    await page.getByLabel(/% de/i).fill("100")
    await page.getByLabel(/% de/i).blur()

    await expect(page.getByText(/Resultado:/i)).toBeVisible()
    await expect(page.getByText(/20/i)).toBeVisible()
  })

  test("debe calcular aumento y disminución en el tercer tab", async ({ page }) => {
    await page.getByRole("tab", { name: /Aumento/i }).click()

    await page.getByLabel(/Valor inicial/i).fill("100")
    await page.getByLabel(/Porcentaje/i).fill("10")
    await page.getByLabel(/Porcentaje/i).blur()

    await expect(page.getByText(/Aumento:/i)).toBeVisible()
    await expect(page.getByText(/110/i)).toBeVisible()
    await expect(page.getByText(/Disminución:/i)).toBeVisible()
    await expect(page.getByText(/90/i)).toBeVisible()
  })

  test("debe ser responsive en tablet", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 })
    await expect(page.getByRole("heading", { name: /Calculadora de Porcentaje/i })).toBeVisible()
    await expect(page.getByRole("tab", { name: /X de Y/i })).toBeVisible()
  })
})
