/**
 * API Route: /api/mercados
 * Obtiene todos los datos de mercados financieros
 */

import { NextResponse } from "next/server"
import { fetchAllMarketData } from "@/lib/mercados/api-clients"

export const dynamic = "force-dynamic"
export const revalidate = 300 // Revalidar cada 5 minutos

export async function GET() {
  try {
    const data = await fetchAllMarketData()
    
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    })
  } catch (error) {
    console.error("Error in /api/mercados:", error)
    return NextResponse.json(
      { error: "Failed to fetch market data" },
      { status: 500 }
    )
  }
}
