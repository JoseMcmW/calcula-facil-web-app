"use client"

/**
 * Calculadora Conversor de Divisas
 * Convierte entre diferentes monedas usando tasas de cambio reales de UniRateAPI
 */

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"

import type { Dictionary } from "@/types/dictionary"

// Popular currencies for better UX
const POPULAR_CURRENCIES = ["ARS", "AUD", "BRL", "CAD", "CHF", "CLP", "CNY", "COP", "EUR", "GBP",  "JPY", "MXN", "NZD", "PEN", "UYU", "USD"];

interface CalculadoraConversorDivisasProps {
  dictionary?: Dictionary
}

const CURRENCY_NAMES: Record<string, string> = {
  ARS: "Peso Argentino",
  AUD: "Dólar Australiano",
  BRL: "Real Brasileño",
  CAD: "Dólar Canadiense",
  CHF: "Franco Suizo",
  CLP: "Peso Chileno",
  CNY: "Yuan Chino",
  COP: "Peso Colombiano",
  EUR: "Euro",
  GBP: "Libra Esterlina",
  JPY: "Yen Japonés",
  MXN: "Peso Mexicano",
  NZD: "Dólar Neozelandés",
  PEN: "Sol Peruano",
  UYU: "Peso Uruguayo",
  USD: "Dólar Estadounidense",
}

export function CalculadoraConversorDivisas({ dictionary }: CalculadoraConversorDivisasProps) {
  // Usar el diccionario si está disponible, sino usar español por defecto
  const t = dictionary?.conversorDivisas || {
    title: "Conversor de Divisas",
    description: "Convierte entre diferentes monedas con tasas de cambio en tiempo real",
    amount: "Cantidad",
    from: "De",
    to: "A",
    convert: "Convertir",
    converting: "Convirtiendo...",
    validAmount: "Por favor ingresa una cantidad válida",
    conversionError: "Error al convertir la divisa",
    exchangeRate: "Tasa de cambio:",
    enterAmount: "Ingresa la cantidad",
    disclaimer: "* Las tasas de cambio son proporcionadas por UniRateAPI en tiempo real. Los valores pueden variar según las condiciones del mercado."
  }

  const [cantidad, setCantidad] = useState("")
  const [monedaOrigen, setMonedaOrigen] = useState("USD")
  const [monedaDestino, setMonedaDestino] = useState("EUR")
  const [resultado, setResultado] = useState<number | null>(null)
  const [currencies, setCurrencies] = useState<string[]>(POPULAR_CURRENCIES)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [exchangeRate, setExchangeRate] = useState<number | null>(null)

  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        console.log("Fetching currencies from /api/currencies...")
        const response = await fetch("/api/currencies")

        console.log("Currencies response status:", response.status)

        if (!response.ok) {
          const errorText = await response.text()
          console.error("Currencies API error:", response.status, errorText)
          throw new Error(`Error al cargar las divisas: ${response.status}`)
        }

        const data = await response.json()
        console.log("Currencies data:", data)

        if (data.currencies && Array.isArray(data.currencies)) {
          // Filter to show only popular currencies for better UX
          const popularCurrencies = data.currencies.filter((currency: string) => POPULAR_CURRENCIES.includes(currency))
          setCurrencies(popularCurrencies.length > 0 ? popularCurrencies : POPULAR_CURRENCIES)
        }
      } catch (err) {
        console.error("Error fetching currencies:", err)
        // Keep popular currencies as fallback
        setCurrencies(POPULAR_CURRENCIES)
      }
    }

    fetchCurrencies()
  }, [])

  const convertir = async () => {
    const cantidadNum = Number.parseFloat(cantidad)

    if (isNaN(cantidadNum) || cantidadNum <= 0) {
      setError("Por favor ingresa una cantidad válida")
      setResultado(null)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/convert?amount=${cantidadNum}&from=${monedaOrigen}&to=${monedaDestino}`)

      if (!response.ok) {
        throw new Error("Error al convertir la divisa")
      }

      const data = await response.json()

      if (data.result !== undefined) {
        setResultado(data.result)
        // Calculate exchange rate: result / amount
        setExchangeRate(data.result / cantidadNum)
      } else {
        throw new Error("Respuesta inválida del servidor")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al realizar la conversión")
      setResultado(null)
      setExchangeRate(null)
    } finally {
      setLoading(false)
    }
  }

  const intercambiar = () => {
    const temp = monedaOrigen
    setMonedaOrigen(monedaDestino)
    setMonedaDestino(temp)
    // Clear result when swapping
    setResultado(null)
    setExchangeRate(null)
  }

  const getCurrencyName = (code: string) => {
    return CURRENCY_NAMES[code] || code
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.title}</CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {/* Cantidad */}
          <div className="space-y-2">
            <Label htmlFor="cantidad">{t.amount}</Label>
            <Input
              id="cantidad"
              type="number"
              placeholder={t.enterAmount}
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
              min="0"
              step="0.01"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  convertir()
                }
              }}
            />
          </div>

          {/* Moneda origen */}
          <div className="space-y-2">
            <Label htmlFor="origen">{t.from}</Label>
            <Select value={monedaOrigen} onValueChange={setMonedaOrigen}>
              <SelectTrigger id="origen">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {currencies.map((codigo) => (
                  <SelectItem key={codigo} value={codigo}>
                    {codigo} - {getCurrencyName(codigo)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Botón intercambiar */}
          <div className="flex justify-center">
            <Button onClick={intercambiar} variant="outline" size="icon">
              ↕
            </Button>
          </div>

          {/* Moneda destino */}
          <div className="space-y-2">
            <Label htmlFor="destino">{t.to}</Label>
            <Select value={monedaDestino} onValueChange={setMonedaDestino}>
              <SelectTrigger id="destino">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {currencies.map((codigo) => (
                  <SelectItem key={codigo} value={codigo}>
                    {codigo} - {getCurrencyName(codigo)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button onClick={convertir} className="w-full" disabled={loading}>
            {loading ? t.converting : t.convert}
          </Button>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Resultado */}
        {resultado !== null && exchangeRate !== null && (
          <div className="space-y-4 animate-fade-in">
            <div className="rounded-lg bg-primary/10 p-6 text-center">
              <p className="text-sm text-muted-foreground">Resultado:</p>
              <p className="text-4xl font-bold text-primary">
                {resultado.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 6 })}{" "}
                {monedaDestino}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{getCurrencyName(monedaDestino)}</p>
            </div>

            {/* Información adicional */}
            <div className="rounded-lg bg-muted/50 p-4 text-sm">
              <p className="mb-2 font-semibold">{t.exchangeRate}</p>
              <p className="text-muted-foreground">
                1 {monedaOrigen} ={" "}
                {exchangeRate.toLocaleString("es-ES", { minimumFractionDigits: 4, maximumFractionDigits: 6 })}{" "}
                {monedaDestino}
              </p>
            </div>
          </div>
        )}

        <p className="text-xs text-muted-foreground">
          {t.disclaimer}
        </p>
      </CardContent>
    </Card>
  )
}
