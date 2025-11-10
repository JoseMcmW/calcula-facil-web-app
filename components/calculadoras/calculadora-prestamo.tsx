"use client"

/**
 * Calculadora de Préstamo
 * Calcula cuotas mensuales y tabla de amortización
 */

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

type Cuota = {
  mes: number
  cuota: number
  interes: number
  capital: number
  saldo: number
}

export function CalculadoraPrestamo() {
  const [monto, setMonto] = useState("")
  const [tasaAnual, setTasaAnual] = useState("")
  const [plazoMeses, setPlazoMeses] = useState("")
  const [resultado, setResultado] = useState<{
    cuotaMensual: number
    totalPagado: number
    totalInteres: number
    tablaMortizacion: Cuota[]
  } | null>(null)

  const calcular = () => {
    const montoNum = Number.parseFloat(monto)
    const tasaNum = Number.parseFloat(tasaAnual)
    const plazoNum = Number.parseInt(plazoMeses)

    if (isNaN(montoNum) || isNaN(tasaNum) || isNaN(plazoNum) || plazoNum <= 0) return

    // Tasa mensual
    const tasaMensual = tasaNum / 100 / 12

    // Cuota mensual usando fórmula de préstamo
    const cuotaMensual =
      (montoNum * (tasaMensual * Math.pow(1 + tasaMensual, plazoNum))) / (Math.pow(1 + tasaMensual, plazoNum) - 1)

    // Generar tabla de amortización
    const tabla: Cuota[] = []
    let saldoPendiente = montoNum

    for (let mes = 1; mes <= plazoNum; mes++) {
      const interesMes = saldoPendiente * tasaMensual
      const capitalMes = cuotaMensual - interesMes
      saldoPendiente -= capitalMes

      tabla.push({
        mes,
        cuota: cuotaMensual,
        interes: interesMes,
        capital: capitalMes,
        saldo: Math.max(0, saldoPendiente), // Evitar negativos por redondeo
      })
    }

    const totalPagado = cuotaMensual * plazoNum
    const totalInteres = totalPagado - montoNum

    setResultado({
      cuotaMensual,
      totalPagado,
      totalInteres,
      tablaMortizacion: tabla,
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Calculadora de Préstamo</CardTitle>
        <CardDescription>Calcula cuotas y tabla de amortización de tu préstamo</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {/* Monto del préstamo */}
          <div className="space-y-2">
            <Label htmlFor="monto">Monto del préstamo ($)</Label>
            <Input
              id="monto"
              type="number"
              placeholder="Ej: 10000"
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
              min="0"
              step="100"
            />
          </div>

          {/* Tasa de interés */}
          <div className="space-y-2">
            <Label htmlFor="tasa">Tasa de interés anual (%)</Label>
            <Input
              id="tasa"
              type="number"
              placeholder="Ej: 12"
              value={tasaAnual}
              onChange={(e) => setTasaAnual(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>

          {/* Plazo */}
          <div className="space-y-2">
            <Label htmlFor="plazo">Plazo (meses)</Label>
            <Input
              id="plazo"
              type="number"
              placeholder="Ej: 36"
              value={plazoMeses}
              onChange={(e) => setPlazoMeses(e.target.value)}
              min="1"
              step="1"
            />
          </div>

          <Button onClick={calcular} className="w-full">
            Calcular Préstamo
          </Button>
        </div>

        {/* Resultado */}
        {resultado && (
          <div className="space-y-4 animate-fade-in">
            {/* Cuota mensual */}
            <div className="rounded-lg bg-primary/10 p-6 text-center">
              <p className="text-sm text-muted-foreground">Cuota mensual:</p>
              <p className="text-5xl font-bold text-primary">
                $
                {resultado.cuotaMensual.toLocaleString("es-ES", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
            </div>

            {/* Resumen */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-blue-500/10 p-4">
                <p className="text-sm text-muted-foreground">Total a pagar:</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  $
                  {resultado.totalPagado.toLocaleString("es-ES", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
              <div className="rounded-lg bg-orange-500/10 p-4">
                <p className="text-sm text-muted-foreground">Total en intereses:</p>
                <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                  $
                  {resultado.totalInteres.toLocaleString("es-ES", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
            </div>

            {/* Tabla de amortización (primeros 12 meses) */}
            <div className="rounded-lg bg-muted/50 p-4">
              <p className="mb-3 text-sm font-semibold">Tabla de amortización (primeros 12 meses):</p>
              <div className="max-h-80 space-y-2 overflow-y-auto text-xs">
                <div className="grid grid-cols-5 gap-2 border-b pb-2 font-semibold">
                  <span>Mes</span>
                  <span className="text-right">Cuota</span>
                  <span className="text-right">Interés</span>
                  <span className="text-right">Capital</span>
                  <span className="text-right">Saldo</span>
                </div>
                {resultado.tablaMortizacion.slice(0, 12).map((cuota) => (
                  <div key={cuota.mes} className="grid grid-cols-5 gap-2 border-b border-border/30 pb-2">
                    <span>{cuota.mes}</span>
                    <span className="text-right font-mono">
                      ${cuota.cuota.toLocaleString("es-ES", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                    </span>
                    <span className="text-right font-mono text-orange-600 dark:text-orange-400">
                      ${cuota.interes.toLocaleString("es-ES", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                    </span>
                    <span className="text-right font-mono text-green-600 dark:text-green-400">
                      ${cuota.capital.toLocaleString("es-ES", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                    </span>
                    <span className="text-right font-mono">
                      ${cuota.saldo.toLocaleString("es-ES", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                    </span>
                  </div>
                ))}
              </div>
              {resultado.tablaMortizacion.length > 12 && (
                <p className="mt-2 text-xs text-muted-foreground">
                  Mostrando 12 de {resultado.tablaMortizacion.length} meses
                </p>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
