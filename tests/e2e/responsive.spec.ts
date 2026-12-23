import { test, expect } from "@playwright/test"

/** Ninguna vista debe provocar desplazamiento horizontal */

const routes = [
  "",
  "/calculadoras",
  ...["porcentaje", "imc", "interes-compuesto", "conversor-divisas", "cientifica", "conversor-unidades", "edad",
    "calorias", "propina", "velocidad", "prestamo", "divisor-de-cuenta"].map((slug) => `/calculadoras/${slug}`),
  "/mercados",
  "/noticias",
  "/faq",
  "/terminos",
]

// El francés tiene los textos más largos
for (const width of [320, 768, 1024]) {
  test(`sin scroll horizontal a ${width}px`, async ({ page }) => {
    test.slow()
    await page.setViewportSize({ width, height: 800 })
    for (const route of routes) {
      await page.goto(`/fr${route}`)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      expect.soft(overflow, `/fr${route}`).toBeLessThanOrEqual(0)
    }
  })
}
