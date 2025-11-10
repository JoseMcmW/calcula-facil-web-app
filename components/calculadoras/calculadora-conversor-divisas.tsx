"use client"

/**
 * Calculadora Conversor de Divisas
 * Convierte entre diferentes monedas usando tasas de cambio actualizadas
 */

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Tasas de cambio base (USD = 1)
const tasasCambio: Record<string, { tasa: number; simbolo: string; nombre: string }> = {
  USD: { tasa: 1, simbolo: "$", nombre: "Dólar Estadounidense" },
  EUR: { tasa: 0.92, simbolo: "€", nombre: "Euro" },
  MXN: { tasa: 17.5, simbolo: "$", nombre: "Peso Mexicano" },
  ARS: { tasa: 350, simbolo: "$", nombre: "Peso Argentino" },
  COP: { tasa: 4000, simbolo: "$", nombre: "Peso Colombiano" },
  CLP: { tasa: 900, simbolo: "$", nombre: "Peso Chileno" },
  GBP: { tasa: 0.79, simbolo: "£", nombre: "Libra Esterlina" },
  JPY: { tasa: 149, simbolo: "¥", nombre: "Yen Japonés" },
  CAD: { tasa: 1.36, simbolo: "$", nombre: "Dólar Canadiense" },
  BRL: { tasa: 5.0, simbolo: "R$", nombre: "Real Brasileño" },
}

export function CalculadoraConversorDivisas() {
  const [cantidad, setCantidad] = useState("")
  const [monedaOrigen, setMonedaOrigen] = useState("USD")
  const [monedaDestino, setMonedaDestino] = useState("EUR")
  const [resultado, setResultado] = useState<number | null>(null)

  // Convertir divisas
  const convertir = () => {
    const cantidadNum = Number.parseFloat(cantidad)
    if (!isNaN(cantidadNum) && cantidadNum > 0) {
      // Convertir primero a USD como base, luego a la moneda destino
      const enUSD = cantidadNum / tasasCambio[monedaOrigen].tasa
      const convertido = enUSD * tasasCambio[monedaDestino].tasa
      setResultado(convertido)
    } else {
      setResultado(null)
    }
  }

  const intercambiar = () => {
    const temp = monedaOrigen
    setMonedaOrigen(monedaDestino)
    setMonedaDestino(temp)
    if (resultado !== null) {
      convertir()
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Conversor de Divisas</CardTitle>
        <CardDescription>Convierte entre diferentes monedas del mundo</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {/* Cantidad */}
          <div className="space-y-2">
            <Label htmlFor="cantidad">Cantidad</Label>
            <Input
              id="cantidad"
              type="number"
              placeholder="Ingresa la cantidad"
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
              min="0"
              step="0.01"
            />
          </div>

          {/* Moneda origen */}
          <div className="space-y-2">
            <Label htmlFor="origen">De</Label>
            <Select value={monedaOrigen} onValueChange={setMonedaOrigen}>
              <SelectTrigger id="origen">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(tasasCambio).map(([codigo, info]) => (
                  <SelectItem key={codigo} value={codigo}>
                    {info.simbolo} {codigo} - {info.nombre}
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
            <Label htmlFor="destino">A</Label>
            <Select value={monedaDestino} onValueChange={setMonedaDestino}>
              <SelectTrigger id="destino">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(tasasCambio).map(([codigo, info]) => (
                  <SelectItem key={codigo} value={codigo}>
                    {info.simbolo} {codigo} - {info.nombre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Botón convertir */}
          <Button onClick={convertir} className="w-full">
            Convertir
          </Button>
        </div>

        {/* Resultado */}
        {resultado !== null && (
          <div className="space-y-4 animate-fade-in">
            <div className="rounded-lg bg-primary/10 p-6 text-center">
              <p className="text-sm text-muted-foreground">Resultado:</p>
              <p className="text-4xl font-bold text-primary">
                {tasasCambio[monedaDestino].simbolo}
                {resultado.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{tasasCambio[monedaDestino].nombre}</p>
            </div>

            {/* Información adicional */}
            <div className="rounded-lg bg-muted/50 p-4 text-sm">
              <p className="mb-2 font-semibold">Tasa de cambio:</p>
              <p className="text-muted-foreground">
                1 {monedaOrigen} = {(tasasCambio[monedaDestino].tasa / tasasCambio[monedaOrigen].tasa).toFixed(4)}{" "}
                {monedaDestino}
              </p>
            </div>
          </div>
        )}

        {/* Nota informativa */}
        <p className="text-xs text-muted-foreground">
          * Las tasas de cambio son aproximadas y con fines ilustrativos. Para transacciones reales, consulta fuentes
          oficiales.
        </p>
      </CardContent>
    </Card>
  )
}
