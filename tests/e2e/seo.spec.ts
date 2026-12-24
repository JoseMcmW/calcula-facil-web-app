import { test, expect } from "@playwright/test"

const PAGES = ["/es", "/es/calculadoras/imc", "/es/privacidad", "/en/mercados"]

test.describe("SEO", () => {
  for (const path of PAGES) {
    test(`la canónica de ${path} es la propia página`, async ({ page }) => {
      await page.goto(path)
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href")
      expect(new URL(canonical!).pathname).toBe(path)
    })
  }
})
