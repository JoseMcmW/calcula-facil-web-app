/**
 * API Route: /api/mercados/crypto
 * Obtiene datos de las top 10 criptomonedas
 */

import { NextResponse } from "next/server"
import { fetchCryptoData } from "@/lib/mercados/api-clients"

export const dynamic = "force-dynamic"
export const revalidate = 300 // Revalidar cada 5 minutos

export async function GET() {
  try {
    const data = await fetchCryptoData()
    
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    })
  } catch (error) {
    console.error("Error in /api/mercados/crypto:", error)
    return NextResponse.json(
      { error: "Failed to fetch crypto data" },
      { status: 500 }
    )
  }
}
