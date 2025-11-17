import { http, HttpResponse } from "msw"

/**
 * Handlers de MSW para mockear APIs
 */
export const handlers = [
  // Mock del API de conversión de divisas
  http.get("/api/currencies", () => {
    return HttpResponse.json({
      currencies: [
        { code: "USD", name: "US Dollar" },
        { code: "EUR", name: "Euro" },
        { code: "GBP", name: "British Pound" },
      ],
    })
  }),

  http.post("/api/convert", async ({ request }) => {
    const body = (await request.json()) as { from: string; to: string; amount: number }
    return HttpResponse.json({
      from: body.from,
      to: body.to,
      amount: body.amount,
      result: body.amount * 1.1, // Mock conversion rate
      rate: 1.1,
    })
  }),
]
