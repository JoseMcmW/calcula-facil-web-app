import { test, expect, type Page } from "@playwright/test"

/** Flujo manual del divisor de cuenta (no usa Gemini) */

async function addItemAndPerson(page: Page) {
  await page.goto("/es/calculadoras/divisor-de-cuenta")
  await page.getByRole("button", { name: /^✏️ Manual/ }).click()
  await page.getByRole("button", { name: "Agregar Item Manualmente" }).click()
  await page.getByPlaceholder("Nombre del item").fill("Pizza")
  await page.getByPlaceholder("Precio").fill("12.5")
  await page.getByRole("button", { name: "Agregar", exact: true }).click()
  await page.getByRole("button", { name: "Agregar Persona" }).click()
  await page.getByPlaceholder("Nombre de la persona").fill("Ana")
  await page.getByRole("button", { name: "Agregar", exact: true }).click()
}

async function dragItemToPerson(page: Page) {
  const item = page.getByText("Pizza", { exact: true })
  const target = page.getByText("Arrastra items aquí")
  await item.scrollIntoViewIfNeeded()
  await page.waitForTimeout(400) // termina la animación de entrada
  const from = (await item.boundingBox())!
  await page.mouse.move(from.x + 5, from.y + 5)
  await page.mouse.down()
  await page.mouse.move(from.x + 30, from.y + 5, { steps: 5 })
  const to = (await target.boundingBox())!
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 15 })
  await page.waitForTimeout(200) // dnd-kit necesita un instante para detectar el destino
  await page.mouse.up()
}

test.describe("Divisor de cuenta", () => {
  test("asigna un item, muestra el resumen y recuerda la sesión", async ({ page }) => {
    await addItemAndPerson(page)
    await dragItemToPerson(page)

    await expect(page.getByText("¡División Completa!")).toBeVisible()
    await page.getByRole("button", { name: /Ver Resumen Final/ }).click()
    await expect(page.getByText("Tabla de Deudas")).toBeVisible()
    await expect(page.getByText("$12,50").or(page.getByText("$12.50")).first()).toBeVisible()

    await page.reload()
    await expect(page.getByRole("heading", { name: "Ana", exact: true })).toBeVisible()
  })

  test("el enlace compartido abre directamente el resumen", async ({ page }) => {
    const data = {
      items: [{ id: "i1", name: "Cafe", price: 3, quantity: 1 }],
      people: [{ id: "p1", name: "Luis", color: "#3b82f6", total: 0 }],
      assignments: [{ itemId: "i1", personId: "p1" }],
    }
    const share = encodeURIComponent(Buffer.from(JSON.stringify(data)).toString("base64"))
    await page.goto(`/es/calculadoras/divisor-de-cuenta?share=${share}`)
    await expect(page.getByText("Tabla de Deudas")).toBeVisible()
    await expect(page.getByRole("heading", { name: "Luis", exact: true })).toBeVisible()
  })

  test("limpiar todo vuelve a la pantalla inicial", async ({ page }) => {
    await addItemAndPerson(page)
    await page.getByRole("button", { name: /Limpiar Todo/ }).click()
    await expect(page.getByText("¿Cómo deseas comenzar?")).toBeVisible()
  })
})
