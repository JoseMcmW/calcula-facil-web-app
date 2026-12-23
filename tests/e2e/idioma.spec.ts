import { test, expect } from "@playwright/test"

test.describe("Idioma", () => {
  for (const locale of ["es", "en", "pt", "fr", "it"]) {
    test(`la página /${locale} declara lang="${locale}"`, async ({ page }) => {
      await page.goto(`/${locale}`)
      await expect(page.locator("html")).toHaveAttribute("lang", locale)
    })
  }

  test("el selector permite volver a español con el navegador en inglés", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, locale: "en-US" })
    const page = await context.newPage()
    await page.goto("/en/calculadoras")
    await page.getByRole("button", { name: /Idioma/ }).click()
    await page.getByRole("menuitem", { name: /Español/ }).click()
    await expect(page).toHaveURL(/\/es\/calculadoras$/)
    await expect(page.locator("html")).toHaveAttribute("lang", "es")
    await context.close()
  })
})
