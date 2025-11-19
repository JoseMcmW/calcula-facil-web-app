/**
 * API Route: /api/mercados/indicadores
 * Obtiene indicadores económicos de FRED
 */

import { NextResponse } from "next/server"
import { fetchEconomicIndicators } from "@/lib/mercados/api-clients"

export const dynamic = "force-dynamic"
export const revalidate = 86400 // Revalidar cada 24 horas

export async function GET() {
  try {
    const data = await fetchEconomicIndicators()
    
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=172800",
      },
    })
  } catch (error) {
    console.error("Error in /api/mercados/indicadores:", error)
    return NextResponse.json(
      { error: "Failed to fetch economic indicators" },
      { status: 500 }
    )
  }
}
