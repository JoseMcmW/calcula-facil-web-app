import { expect, test } from "@playwright/test"
import { rateLimit } from "../../lib/rate-limit"

const request = (ip: string) => new Request("http://local", { headers: { "x-forwarded-for": ip } })

test.afterEach(() => {
  delete process.env.UPSTASH_REDIS_REST_URL
  delete process.env.UPSTASH_REDIS_REST_TOKEN
})

test("corta al superar el límite y cada endpoint tiene su cupo", async () => {
  const receipts = { name: "a", limit: 2 }
  expect((await rateLimit(request("1.1.1.1"), receipts)).success).toBe(true)
  expect((await rateLimit(request("1.1.1.1"), receipts)).remaining).toBe(0)
  expect((await rateLimit(request("1.1.1.1"), receipts)).success).toBe(false)
  expect((await rateLimit(request("1.1.1.1"), { name: "b", limit: 2 })).success).toBe(true)
})

test("usa el almacén compartido y, si falla, cuenta en memoria", async () => {
  process.env.UPSTASH_REDIS_REST_URL = "https://redis.test"
  process.env.UPSTASH_REDIS_REST_TOKEN = "token-de-prueba"
  const realFetch = globalThis.fetch
  try {
    globalThis.fetch = async () => Response.json([{ result: null }, { result: 5 }, { result: 60000 }])
    expect((await rateLimit(request("2.2.2.2"), { name: "c", limit: 3 })).success).toBe(false)

    globalThis.fetch = async () => new Response("", { status: 500 })
    expect((await rateLimit(request("2.2.2.2"), { name: "c", limit: 3 })).success).toBe(true)
  } finally {
    globalThis.fetch = realFetch
  }
})
