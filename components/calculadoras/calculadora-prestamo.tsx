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
import type { Dictionary } from "@/types/dictionary"

interface Props {
  dictionary?: Dictionary
}

type Cuota = {
  mes: number
  cuota: number
  interes: number
  capital: number
  saldo: number
}

export function CalculadoraPrestamo({ dictionary }: Props) {
  const [monto, setMonto] = useState("")
  const [tasaAnual, setTasaAnual] = useState("")
  const [plazoMeses, setPlazoMeses] = useState("")
  const [resultado, setResultado] = useState<{
    cuotaMensual: number
    totalPagado: number
    totalInteres: number
    tablaMortizacion: Cuota[]
  } | null>(null)

  const t = dictionary?.loanCalculator || {
    title: "Calculadora de Préstamo",
    description: "Calcula cuotas y tabla de amortización de tu préstamo",
    inputs: {
      loanAmount: "Monto del préstamo ($)",
      loanAmountPlaceholder: "Ej: 10000",
      annualRate: "Tasa de interés anual (%)",
      annualRatePlaceholder: "Ej: 12",
      term: "Plazo (meses)",
      termPlaceholder: "Ej: 36"
    },
    buttons: {
      calculate: "Calcular Préstamo"
    },
    results: {
      monthlyPayment: "Cuota mensual:",
      totalToPay: "Total a pagar:",
      totalInterest: "Total en intereses:",
      amortizationTable: "Tabla de amortización (primeros 12 meses):",
      showing: "Mostrando",
      months: "meses"
    },
    tableHeaders: {
      month: "Mes",
      payment: "Cuota",
      interest: "Interés",
      principal: "Capital",
      balance: "Saldo"
    },
    pagination: {
      showing: "Mostrando",
      of: "de",
      months: "meses"
    }
  }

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
        <CardTitle>{t.title}</CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {/* Monto del préstamo */}
          <div className="space-y-2">
            <Label htmlFor="monto">{t.inputs.loanAmount}</Label>
            <Input
              id="monto"
              type="number"
              placeholder={t.inputs.loanAmountPlaceholder}
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
              min="0"
              step="100"
            />
          </div>

          {/* Tasa de interés */}
          <div className="space-y-2">
            <Label htmlFor="tasa">{t.inputs.annualRate}</Label>
            <Input
              id="tasa"
              type="number"
              placeholder={t.inputs.annualRatePlaceholder}
              value={tasaAnual}
              onChange={(e) => setTasaAnual(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>

          {/* Plazo */}
          <div className="space-y-2">
            <Label htmlFor="plazo">{t.inputs.term}</Label>
            <Input
              id="plazo"
              type="number"
              placeholder={t.inputs.termPlaceholder}
              value={plazoMeses}
              onChange={(e) => setPlazoMeses(e.target.value)}
              min="1"
              step="1"
            />
          </div>

          <Button onClick={calcular} className="w-full">
            {t.buttons.calculate}
          </Button>
        </div>

        {/* Resultado */}
        {resultado && (
          <div className="space-y-4 animate-fade-in">
            {/* Cuota mensual */}
            <div className="rounded-lg bg-primary/10 p-6 text-center">
              <p className="text-sm text-muted-foreground">{t.results.monthlyPayment}</p>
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
                <p className="text-sm text-muted-foreground">{t.results.totalToPay}</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  $
                  {resultado.totalPagado.toLocaleString("es-ES", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
              <div className="rounded-lg bg-orange-500/10 p-4">
                <p className="text-sm text-muted-foreground">{t.results.totalInterest}</p>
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
              <p className="mb-3 text-sm font-semibold">{t.results.amortizationTable}</p>
              <div className="max-h-80 space-y-2 overflow-y-auto text-xs">
                <div className="grid grid-cols-5 gap-2 border-b pb-2 font-semibold">
                  <span>{t.tableHeaders.month}</span>
                  <span className="text-right">{t.tableHeaders.payment}</span>
                  <span className="text-right">{t.tableHeaders.interest}</span>
                  <span className="text-right">{t.tableHeaders.principal}</span>
                  <span className="text-right">{t.tableHeaders.balance}</span>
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
                  {t.results.showing} 12 {t.pagination.of} {resultado.tablaMortizacion.length} {t.results.months}
                </p>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
