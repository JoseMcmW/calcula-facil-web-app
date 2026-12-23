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

test("cabecera, pie y botón de tema salen en el idioma de la página", async ({ page }) => {
  await page.goto("/fr/faq")
  await expect(page.getByRole("heading", { level: 1, name: "Questions Fréquemment Posées" })).toBeVisible()
  await expect(page.getByRole("banner").getByRole("link", { name: "Actualités" })).toBeVisible()
  await expect(page.getByRole("button", { name: "Changer de thème" })).toBeVisible()
  await expect(page.getByRole("contentinfo").getByRole("link", { name: "Calculatrice IMC" })).toBeVisible()
})

test("la política de privacidad sale traducida y describe los servicios de terceros", async ({ page }) => {
  await page.goto("/fr/privacidad")
  await expect(page.getByRole("heading", { level: 1, name: "Politique de Confidentialité" })).toBeVisible()
  await expect(page.getByRole("main").or(page.locator("body")).first()).toContainText("Google AdSense")
  await expect(page.getByRole("link", { name: "Conditions de l'API Gemini" })).toBeVisible()
})
