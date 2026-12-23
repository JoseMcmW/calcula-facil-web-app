import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { z } from "zod"
import { rateLimit } from "@/lib/rate-limit"

const API_KEY = process.env.UNIRATE_API_KEY
const BASE_URL = "https://api.unirateapi.com/api/convert"

// Rate limit: 30 requests per hour per IP
const RATE_LIMIT_CONFIG = {
  name: "convert",
  limit: 30,
  window: 3600000, // 1 hour in milliseconds
}

// Validación de parámetros con Zod
const ConvertParamsSchema = z.object({
  amount: z
    .string()
    .refine((val) => !isNaN(parseFloat(val)), "amount debe ser un número")
    .transform((val) => parseFloat(val))
    .refine((val) => val > 0, "amount debe ser positivo")
    .refine((val) => val <= 1000000000, "amount no puede exceder 1,000,000,000"),
  from: z
    .string()
    .length(3, "Código de moneda debe tener 3 caracteres")
    .toUpperCase()
    .regex(/^[A-Z]{3}$/, "Código de moneda debe contener solo letras"),
  to: z
    .string()
    .length(3, "Código de moneda debe tener 3 caracteres")
    .toUpperCase()
    .regex(/^[A-Z]{3}$/, "Código de moneda debe contener solo letras"),
})

export async function GET(request: NextRequest) {
  // Check rate limit
  const rateLimitResult = await rateLimit(request, RATE_LIMIT_CONFIG)
  if (!rateLimitResult.success) {
    return NextResponse.json(
      {
        error: "Límite de solicitudes excedido",
        remaining: 0,
        retryAfter: Math.ceil((rateLimitResult.resetTime - Date.now()) / 1000),
      },
      {
        status: 429,
        headers: {
          "Retry-After": Math.ceil(
            (rateLimitResult.resetTime - Date.now()) / 1000
          ).toString(),
        },
      }
    )
  }

  const { searchParams } = new URL(request.url)

  if (!API_KEY) {
    return NextResponse.json({ error: "API key no configurada" }, { status: 500 })
  }

  // Validar parámetros con Zod
  const validationResult = ConvertParamsSchema.safeParse({
    amount: searchParams.get("amount"),
    from: searchParams.get("from"),
    to: searchParams.get("to"),
  })

  if (!validationResult.success) {
    return NextResponse.json(
      {
        error: "Parámetros inválidos",
        details: validationResult.error.issues.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        })),
      },
      { status: 400 }
    )
  }

  const { amount, from, to } = validationResult.data

  try {
    const url = new URL(BASE_URL)
    url.searchParams.append("api_key", API_KEY)
    url.searchParams.append("amount", amount.toString())
    url.searchParams.append("from", from)
    url.searchParams.append("to", to)
    url.searchParams.append("format", "json")

    const response = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "Accept": "application/json",
      },
      next: { revalidate: 60 },
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("API Error:", response.status, errorText)
      throw new Error(`Error al convertir divisa: ${response.status}`)
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Error converting currency:", error)
    return NextResponse.json({ error: "Error al convertir divisa" }, { status: 500 })
  }
}
