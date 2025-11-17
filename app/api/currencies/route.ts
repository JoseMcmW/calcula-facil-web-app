import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const API_KEY = process.env.UNIRATE_API_KEY
const BASE_URL = "https://api.unirateapi.com/api/currencies"

export async function GET(request: NextRequest) {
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
