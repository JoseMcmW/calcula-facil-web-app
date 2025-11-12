import { NextResponse } from "next/server"

/**
 * API Route para conversión de divisas
 * POST /api/convert
 */

// Tasas de cambio base (USD = 1)
const exchangeRates: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  MXN: 17.5,
  ARS: 350,
  COP: 4000,
  CLP: 900,
  GBP: 0.79,
  JPY: 149,
  CAD: 1.36,
  BRL: 5.0,
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { amount, from, to } = body

    // Validación de entrada
    if (!amount || !from || !to) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields: amount, from, to",
        },
        { status: 400 },
      )
    }

    const amountNum = Number.parseFloat(amount)
    if (isNaN(amountNum) || amountNum < 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid amount",
        },
        { status: 400 },
      )
    }

    // Verificar que las divisas existan
    if (!exchangeRates[from] || !exchangeRates[to]) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid currency code",
        },
        { status: 400 },
      )
    }

    // Realizar conversión
    const amountInUSD = amountNum / exchangeRates[from]
    const result = amountInUSD * exchangeRates[to]
    const rate = exchangeRates[to] / exchangeRates[from]

    return NextResponse.json({
      success: true,
      from,
      to,
      amount: amountNum,
      result: Number.parseFloat(result.toFixed(2)),
      rate: Number.parseFloat(rate.toFixed(4)),
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
      },
      { status: 500 },
    )
  }
}
