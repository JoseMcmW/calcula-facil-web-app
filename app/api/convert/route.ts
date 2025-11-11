import { NextResponse } from "next/server"

const API_KEY = process.env.UNIRATE_API_KEY
const BASE_URL = "https://api.unirateapi.com"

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
    const response = await fetch(
      `${BASE_URL}/api/convert?api_key=${API_KEY}&amount=${amount}&from=${from}&to=${to}&format=json`,
      { next: { revalidate: 60 } }, // Cache for 1 minute
    )

    if (!response.ok) {
      throw new Error("Error al convertir divisa")
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Error converting currency:", error)
    return NextResponse.json({ error: "Error al convertir divisa" }, { status: 500 })
  }
}
