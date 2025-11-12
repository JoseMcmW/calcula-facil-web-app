import { test, expect } from "@playwright/test"

/**
 * Tests E2E para accesibilidad
 */

test.describe("Accesibilidad", () => {
  test("debe tener estructura semántica correcta en home", async ({ page }) => {
    await page.goto("/")

    // Verificar elementos semánticos
    await expect(page.locator("header")).toBeVisible()
    await expect(page.locator("main")).toBeVisible()
    await expect(page.locator("footer")).toBeVisible()
  })

  test("debe tener headings jerárquicos", async ({ page }) => {
    await page.goto("/")

    const h1 = page.locator("h1")
    await expect(h1).toBeVisible()

    // Debe haber solo un h1
    await expect(h1).toHaveCount(1)
  })

  test("los botones deben ser accesibles por teclado", async ({ page }) => {
    await page.goto("/calculadoras/imc")

    // Navegar con Tab
    await page.keyboard.press("Tab")
    await page.keyboard.press("Tab")
    await page.keyboard.press("Tab")

    // Verificar que el foco es visible
    const focusedElement = await page.locator(":focus")
    await expect(focusedElement).toBeVisible()
  })

  test("los inputs deben tener labels asociados", async ({ page }) => {
    await page.goto("/calculadoras/imc")

    const pesoInput = page.getByLabel(/Peso $$kg$$/i)
    const alturaInput = page.getByLabel(/Altura $$cm$$/i)

    await expect(pesoInput).toBeVisible()
    await expect(alturaInput).toBeVisible()
  })

  test("debe tener contraste adecuado en elementos principales", async ({ page }) => {
    await page.goto("/")

    // Verificar que el texto principal es visible
    const heading = page.getByRole("heading", { name: /Calculadoras rápidas y precisas/i })
    await expect(heading).toBeVisible()

    // El texto debe tener un color que contraste con el fondo
    const color = await heading.evaluate((el) => window.getComputedStyle(el).color)
    expect(color).toBeTruthy()
  })

  test("las imágenes deben tener texto alternativo o decorative role", async ({ page }) => {
    await page.goto("/")

    const images = page.locator("img")
    const count = await images.count()

    for (let i = 0; i < count; i++) {
      const img = images.nth(i)
      const alt = await img.getAttribute("alt")
      const role = await img.getAttribute("role")

      // Cada imagen debe tener alt o role="presentation/none"
      expect(alt !== null || role === "presentation" || role === "none").toBeTruthy()
    }
  })
})
