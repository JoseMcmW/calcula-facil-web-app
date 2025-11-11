import { NextResponse } from "next/server"

const API_KEY = process.env.UNIRATE_API_KEY
const BASE_URL = "https://api.unirateapi.com"

export async function GET() {
  if (!API_KEY) {
    return NextResponse.json({ error: "API key no configurada" }, { status: 500 })
  }

  try {
    const response = await fetch(
      `${BASE_URL}/api/currencies?api_key=${API_KEY}&format=json`,
      { next: { revalidate: 86400 } }, // Cache for 24 hours
    )

    if (!response.ok) {
      throw new Error("Error al obtener divisas")
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Error fetching currencies:", error)
    return NextResponse.json({ error: "Error al obtener divisas" }, { status: 500 })
  }
}
