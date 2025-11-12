import { test, expect } from "@playwright/test"

/**
 * Visual Regression Tests
 * These tests capture screenshots for visual comparison
 */

test.describe("Visual Regression Tests", () => {
  test("homepage should match visual baseline", async ({ page }) => {
    await page.goto("/")
    await page.waitForLoadState("networkidle")
    await expect(page).toHaveScreenshot("homepage.png", {
      fullPage: true,
      animations: "disabled",
    })
  })

  test("calculadoras page should match visual baseline", async ({ page }) => {
    await page.goto("/calculadoras")
    await page.waitForLoadState("networkidle")
    await expect(page).toHaveScreenshot("calculadoras-page.png", {
      fullPage: true,
      animations: "disabled",
    })
  })

  test("IMC calculator should match visual baseline", async ({ page }) => {
    await page.goto("/calculadoras/imc")
    await page.waitForLoadState("networkidle")
    await expect(page).toHaveScreenshot("imc-calculator.png", {
      fullPage: true,
      animations: "disabled",
    })
  })

  test("IMC calculator with results should match visual baseline", async ({ page }) => {
    await page.goto("/calculadoras/imc")
    await page.getByLabel(/Peso \(kg\)/i).fill("70")
    await page.getByLabel(/Altura \(cm\)/i).fill("170")
    await page.getByRole("button", { name: /Calcular IMC/i }).click()
    await page.waitForTimeout(500) // Wait for animation
    await expect(page).toHaveScreenshot("imc-calculator-with-results.png", {
      fullPage: true,
      animations: "disabled",
    })
  })

  test("percentage calculator should match visual baseline", async ({ page }) => {
    await page.goto("/calculadoras/porcentaje")
    await page.waitForLoadState("networkidle")
    await expect(page).toHaveScreenshot("porcentaje-calculator.png", {
      fullPage: true,
      animations: "disabled",
    })
  })

  test("currency converter should match visual baseline", async ({ page }) => {
    await page.goto("/calculadoras/conversor-divisas")
    await page.waitForLoadState("networkidle")
    // Add tolerance for minor visual differences (loading states, etc.)
    await expect(page).toHaveScreenshot("currency-converter.png", {
      fullPage: true,
      animations: "disabled",
      maxDiffPixelRatio: 0.02, // Allow 2% pixel difference
    })
  })

  test("dark mode homepage should match visual baseline", async ({ page }) => {
    await page.goto("/")
    await page.waitForLoadState("networkidle")
    
    // Toggle to dark mode
    await page.getByRole("button", { name: /Cambiar tema/i }).click()
    await page.waitForTimeout(300) // Wait for theme transition
    
    await expect(page).toHaveScreenshot("homepage-dark.png", {
      fullPage: true,
      animations: "disabled",
    })
  })

  test("mobile viewport homepage should match visual baseline", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto("/")
    await page.waitForLoadState("networkidle")
    await expect(page).toHaveScreenshot("homepage-mobile.png", {
      fullPage: true,
      animations: "disabled",
    })
  })

  test("tablet viewport calculadoras should match visual baseline", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 })
    await page.goto("/calculadoras")
    await page.waitForLoadState("networkidle")
    await expect(page).toHaveScreenshot("calculadoras-tablet.png", {
      fullPage: true,
      animations: "disabled",
    })
  })

  test("error state should match visual baseline", async ({ page }) => {
    await page.goto("/calculadoras/imc")
    // Try to calculate without inputs
    await page.getByRole("button", { name: /Calcular IMC/i }).click()
    await page.waitForTimeout(200)
    await expect(page).toHaveScreenshot("imc-empty-state.png", {
      fullPage: true,
      animations: "disabled",
    })
  })
})

