import { test, expect } from "@playwright/test"

/**
 * Tests E2E para la Calculadora de IMC
 */

test.describe("Calculadora de IMC", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/calculadoras/imc")
  })

  test("debe cargar la calculadora de IMC", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /Calculadora de IMC/i, level: 1 })).toBeVisible()
    await expect(page.getByLabel(/Peso \(kg\)/i)).toBeVisible()
    await expect(page.getByLabel(/Altura \(cm\)/i)).toBeVisible()
  })

  test("debe calcular IMC correctamente", async ({ page }) => {
    await page.getByLabel(/Peso \(kg\)/i).fill("70")
    await page.getByLabel(/Altura \(cm\)/i).fill("170")
    await page.getByRole("button", { name: /Calcular IMC/i }).click()

    // Esperar a que aparezca el resultado
    await expect(page.getByText(/Tu IMC es:/i)).toBeVisible()

    // Verificar que se muestra un número
    const imcValue = await page.locator("text=/\\d+\\.\\d+/").first().textContent()
    expect(imcValue).toBeTruthy()
  })

  test("debe mostrar categoría después del cálculo", async ({ page }) => {
    await page.getByLabel(/Peso \(kg\)/i).fill("70")
    await page.getByLabel(/Altura \(cm\)/i).fill("170")
    await page.getByRole("button", { name: /Calcular IMC/i }).click()

    // Verificar que se muestra una categoría (usar first() para evitar strict mode)
    await expect(page.getByText(/Peso normal|Sobrepeso|Bajo peso|Obesidad/i).first()).toBeVisible()
  })

  test("debe mostrar tabla de referencia", async ({ page }) => {
    await page.getByLabel(/Peso \(kg\)/i).fill("80")
    await page.getByLabel(/Altura \(cm\)/i).fill("180")
    await page.getByRole("button", { name: /Calcular IMC/i }).click()

    await expect(page.getByText(/Tabla de referencia:/i)).toBeVisible()
    await expect(page.getByRole("cell", { name: "Bajo peso" })).toBeVisible()
  })

  test("debe limpiar los campos correctamente", async ({ page }) => {
    await page.getByLabel(/Peso \(kg\)/i).fill("70")
    await page.getByLabel(/Altura \(cm\)/i).fill("170")
    await page.getByRole("button", { name: /Calcular IMC/i }).click()
    await page.getByRole("button", { name: /Limpiar/i }).click()

    // Verificar que los campos están vacíos
    await expect(page.getByLabel(/Peso \(kg\)/i)).toHaveValue("")
    await expect(page.getByLabel(/Altura \(cm\)/i)).toHaveValue("")
  })

  test("debe validar inputs numéricos", async ({ page }) => {
    const pesoInput = page.getByLabel(/Peso \(kg\)/i)
    await expect(pesoInput).toHaveAttribute("type", "number")
    await expect(pesoInput).toHaveAttribute("min", "0")
  })

  test("debe funcionar en mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })

    await page.getByLabel(/Peso \(kg\)/i).fill("65")
    await page.getByLabel(/Altura \(cm\)/i).fill("165")
    await page.getByRole("button", { name: /Calcular IMC/i }).click()

    await expect(page.getByText(/Tu IMC es:/i)).toBeVisible()
  })
})
