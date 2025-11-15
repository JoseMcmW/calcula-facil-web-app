import { NextResponse } from "next/server"

const API_KEY = process.env.UNIRATE_API_KEY
const BASE_URL = "https://api.unirateapi.com/api/convert"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const amount = searchParams.get("amount")
  const from = searchParams.get("from")
  const to = searchParams.get("to")

  if (!API_KEY) {
    return NextResponse.json({ error: "API key no configurada" }, { status: 500 })
  }

  if (!amount || !from || !to) {
    return NextResponse.json({ error: "Parámetros faltantes: amount, from, to son requeridos" }, { status: 400 })
  }

  try {
    const url = new URL(BASE_URL)
    url.searchParams.append("api_key", API_KEY)
    url.searchParams.append("amount", amount)
    url.searchParams.append("from", from)
    url.searchParams.append("to", to)
    url.searchParams.append("format", "json")

    console.log("Fetching from:", url.toString())

    const response = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "Accept": "application/json",
      },
      next: { revalidate: 60 },
    })

    console.log("Response status:", response.status)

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
