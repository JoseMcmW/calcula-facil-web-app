/**
 * API Route: /api/mercados/divisas
 * Obtiene tasas de cambio actualizadas
 */

import { NextResponse } from "next/server"
import { fetchExchangeRates } from "@/lib/mercados/api-clients"

export const dynamic = "force-dynamic"
export const revalidate = 3600 // Revalidar cada 1 hora

export async function GET() {
  try {
    const data = await fetchExchangeRates()
    
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
      },
    })
  } catch (error) {
    console.error("Error in /api/mercados/divisas:", error)
    return NextResponse.json(
      { error: "Failed to fetch exchange rates" },
      { status: 500 }
    )
  }
}
