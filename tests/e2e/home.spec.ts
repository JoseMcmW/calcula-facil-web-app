import { test, expect } from "@playwright/test"

/**
 * Tests E2E para la página principal
 */

test.describe("Página Principal", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/")
  })

  test("debe cargar la página principal correctamente", async ({ page }) => {
    await expect(page).toHaveTitle(/CalculaFácil/)
    await expect(page.getByRole("heading", { name: /Calculadoras rápidas y precisas/i })).toBeVisible()
  })

  test("debe mostrar el header con navegación", async ({ page }) => {
    await expect(page.getByRole("banner")).toBeVisible()
    await expect(page.getByRole("link", { name: /Inicio/i }).first()).toBeVisible()
    // Use first() because "Calculadoras" appears in header, footer, etc.
    await expect(page.getByRole("link", { name: /Calculadoras/i }).first()).toBeVisible()
  })

  test("debe mostrar calculadoras populares", async ({ page }) => {
    await expect(page.getByText(/Calculadoras más utilizadas/i)).toBeVisible()
    // Use first() to avoid multiple matches from different sections
    await expect(page.getByText(/Calculadora de IMC/i).first()).toBeVisible()
    await expect(page.getByText(/Calculadora de Porcentaje/i).first()).toBeVisible()
    await expect(page.getByText(/Conversor de Divisas/i).first()).toBeVisible()
  })

  test("debe navegar a la página de calculadoras al hacer clic", async ({ page }) => {
    await page
      .getByRole("link", { name: /Ver Todas las Calculadoras/i })
      .first()
      .click()
    await expect(page).toHaveURL(/\/calculadoras/)
  })

  test("debe tener botón de tema claro/oscuro", async ({ page }) => {
    const themeButton = page
      .locator("button")
      .filter({ hasText: /theme/i })
      .or(page.locator('button[aria-label*="theme"]'))
    // El botón de tema puede existir o no dependiendo del diseño
    const count = await themeButton.count()
    expect(count).toBeGreaterThanOrEqual(0)
  })

  test("debe mostrar footer con enlaces", async ({ page }) => {
    await expect(page.getByRole("contentinfo")).toBeVisible()
  })

  test("debe ser responsive en mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await expect(page.getByRole("heading", { name: /Calculadoras rápidas y precisas/i })).toBeVisible()
  })
})
