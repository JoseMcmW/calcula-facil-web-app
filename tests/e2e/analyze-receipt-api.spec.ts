import { test, expect } from "@playwright/test"

/**
 * Validaciones de /api/analyze-receipt. Ninguna petición llega a Gemini.
 * Cada test usa su propia IP para no compartir el contador de rate limit.
 */

const url = "/api/analyze-receipt"
const from = (ip: string) => ({ "x-forwarded-for": ip })
const jpegHeader = Buffer.from([0xff, 0xd8, 0xff, 0xe0])

test.describe("API analyze-receipt", () => {
  test("rechaza una petición sin imagen", async ({ request }) => {
    const res = await request.post(url, { headers: from("10.0.0.1"), data: {} })
    expect(res.status()).toBe(400)
  })

  test("rechaza tipos no admitidos", async ({ request }) => {
    const res = await request.post(url, {
      headers: from("10.0.0.2"),
      data: { imageBase64: jpegHeader.toString("base64"), mimeType: "image/svg+xml" },
    })
    expect(res.status()).toBe(415)
  })

  test("rechaza contenido que no coincide con el tipo declarado", async ({ request }) => {
    const res = await request.post(url, {
      headers: from("10.0.0.3"),
      data: { imageBase64: Buffer.from("esto no es un png").toString("base64"), mimeType: "image/png" },
    })
    expect(res.status()).toBe(415)
  })

  test("rechaza imágenes de más de 3 MB", async ({ request }) => {
    const big = Buffer.concat([jpegHeader, Buffer.alloc(3 * 1024 * 1024)])
    const res = await request.post(url, {
      headers: from("10.0.0.4"),
      data: { imageBase64: big.toString("base64"), mimeType: "image/jpeg" },
    })
    expect(res.status()).toBe(413)
  })

  test("limita a 10 peticiones por hora por IP", async ({ request }) => {
    for (let i = 0; i < 10; i++) {
      const res = await request.post(url, { headers: from("10.0.0.5"), data: {} })
      expect(res.status()).toBe(400)
    }
    const blocked = await request.post(url, { headers: from("10.0.0.5"), data: {} })
    expect(blocked.status()).toBe(429)
    expect(Number(blocked.headers()["retry-after"])).toBeGreaterThan(0)
  })
})
