import { NextResponse } from "next/server"

const API_KEY = process.env.UNIRATE_API_KEY
const BASE_URL = "https://api.unirateapi.com/api/currencies"

export async function GET() {
  if (!API_KEY) {
    return NextResponse.json({ error: "API key no configurada" }, { status: 500 })
  }

  try {
    const url = new URL(BASE_URL)
    url.searchParams.append("api_key", API_KEY)
    url.searchParams.append("format", "json")

    console.log("Fetching currencies from:", url.toString())

    const response = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "Accept": "application/json",
      },
      next: { revalidate: 86400 }, // Cache for 24 hours
    })

    console.log("Currencies response status:", response.status)

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Currencies API Error:", response.status, errorText)
      throw new Error(`Error al obtener divisas: ${response.status}`)
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Error fetching currencies:", error)
    return NextResponse.json({ error: "Error al obtener divisas" }, { status: 500 })
  }
}
