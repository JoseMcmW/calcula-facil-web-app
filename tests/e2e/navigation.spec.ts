import { test, expect } from "@playwright/test"

/**
 * Tests E2E para navegación general del sitio
 */

test.describe("Navegación del Sitio", () => {
  test("debe navegar entre páginas principales", async ({ page }) => {
    await page.goto("/")

    // Ir a calculadoras
    await page
      .getByRole("link", { name: /Calculadoras/i })
      .first()
      .click()
    await expect(page).toHaveURL(/\/calculadoras/)

    // Volver al inicio
    await page.getByRole("link", { name: /Inicio/i }).click()
    await expect(page).toHaveURL(/\/es$/)
  })

  test("debe navegar a calculadora específica desde home", async ({ page }) => {
    await page.goto("/")

    // Click en calculadora de IMC
    await page
      .getByRole("link", { name: /Calculadora de IMC/i })
      .first()
      .click()
    await expect(page).toHaveURL(/\/calculadoras\/imc/)
  })

  test("debe navegar desde lista de calculadoras", async ({ page }) => {
    await page.goto("/calculadoras")

    // Wait for page to load completely
    await page.waitForLoadState("networkidle")

    // Buscar y hacer click en una calculadora usando más específico selector
    await page.locator('a[href*="/calculadoras/conversor-divisas"]').first().click()

    await expect(page).toHaveURL(/\/calculadoras\/conversor-divisas/, { timeout: 10000 })
  })

  test("debe mantener la navegación en mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto("/")

    await page
      .getByRole("link", { name: /Calculadoras/i })
      .first()
      .click()
    await expect(page).toHaveURL(/\/calculadoras/)
  })

  test("debe tener breadcrumbs o navegación clara", async ({ page }) => {
    await page.goto("/calculadoras/imc")

    // Verificar que hay alguna forma de volver
    const backLinks = page.getByRole("link", { name: /Calculadoras|Inicio/i })
    await expect(backLinks.first()).toBeVisible()
  })

  test("debe cargar páginas sin errores de consola críticos", async ({ page }) => {
    const errors: string[] = []

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        errors.push(msg.text())
      }
    })

    await page.goto("/")
    await page.goto("/calculadoras")
    await page.goto("/calculadoras/imc")

    // Verificar que no hay errores críticos (filtrar advertencias comunes)
    const criticalErrors = errors.filter(
      (err) => !err.includes("404") && !err.includes("favicon") && !err.includes("extension"),
    )

    expect(criticalErrors.length).toBe(0)
  })
})
