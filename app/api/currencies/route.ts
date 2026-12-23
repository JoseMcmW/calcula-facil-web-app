import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { rateLimit } from "@/lib/rate-limit"

const API_KEY = process.env.UNIRATE_API_KEY
const BASE_URL = "https://api.unirateapi.com/api/currencies"

// Rate limit: 60 requests per hour per IP (less strict since this is cached)
const RATE_LIMIT_CONFIG = {
  name: "currencies",
  limit: 60,
  window: 3600000, // 1 hour in milliseconds
}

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

  if (!API_KEY) {
    return NextResponse.json({ error: "API key no configurada" }, { status: 500 })
  }

  try {
    const url = new URL(BASE_URL)
    url.searchParams.append("api_key", API_KEY)
    url.searchParams.append("format", "json")

    const response = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "Accept": "application/json",
        "User-Agent": "CalculaFacil-App/1.0",
      },
      next: { revalidate: 86400 }, // Cache for 24 hours
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Currencies API Error:", response.status, errorText)
      throw new Error(`Error al obtener divisas: ${response.status}`)
    }

    const data = await response.json()

    // Validar que la respuesta tiene la estructura esperada
    if (!data || typeof data !== "object") {
      throw new Error("Formato de respuesta inválido")
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("Error fetching currencies:", error)
    return NextResponse.json(
      { error: "Error al obtener divisas" },
      { status: 500 }
    )
  }
}
