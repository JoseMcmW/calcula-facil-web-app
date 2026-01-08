"use client"

/**
 * Calculadora de Interés Compuesto
 * Calcula el crecimiento de inversiones con interés compuesto
 * Muestra gráfico de crecimiento a lo largo del tiempo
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

export function CalculadoraInteresCompuesto({ dictionary }: Props) {
  const t = dictionary?.compoundInterest || {
    title: "Calculadora de Interés Compuesto",
    description: "Calcula el crecimiento de tus inversiones a lo largo del tiempo",
    inputs: {
      initialCapital: "Capital inicial ($)",
      initialCapitalPlaceholder: "Ej: 10000",
      annualRate: "Tasa de interés anual (%)",
      annualRatePlaceholder: "Ej: 5",
      time: "Tiempo (años)",
      timePlaceholder: "Ej: 10"
    },
    buttons: {
      calculate: "Calcular",
      clear: "Limpiar"
    },
    results: {
      finalAmount: "Monto final:",
      totalGain: "Ganancia total:",
      initialCapital: "Capital inicial:",
      yearByYearGrowth: "Crecimiento año por año:",
      year: "Año"
    }
  }
  const [capital, setCapital] = useState("")
  const [tasa, setTasa] = useState("")
  const [tiempo, setTiempo] = useState("")
  const [resultado, setResultado] = useState<{
    montoFinal: number
    ganancia: number
    desglose: Array<{ año: number; monto: number }>
  } | null>(null)

  // Calcular interés compuesto: M = C * (1 + r)^t
  const calcular = () => {
    const capitalNum = Number.parseFloat(capital)
    const tasaNum = Number.parseFloat(tasa) / 100 // Convertir porcentaje a decimal
    const tiempoNum = Number.parseInt(tiempo)

    if (!isNaN(capitalNum) && !isNaN(tasaNum) && !isNaN(tiempoNum) && tiempoNum > 0) {
      const montoFinal = capitalNum * Math.pow(1 + tasaNum, tiempoNum)
      const ganancia = montoFinal - capitalNum

      // Crear desglose año por año
      const desglose = []
      for (let i = 0; i <= tiempoNum; i++) {
        const monto = capitalNum * Math.pow(1 + tasaNum, i)
        desglose.push({ año: i, monto })
      }

      setResultado({ montoFinal, ganancia, desglose })
    } else {
      setResultado(null)
    }
  }

  const limpiar = () => {
    setCapital("")
    setTasa("")
    setTiempo("")
    setResultado(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.title}</CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {/* Capital inicial */}
          <div className="space-y-2">
            <Label htmlFor="capital">{t.inputs.initialCapital}</Label>
            <Input
              id="capital"
              type="number"
              placeholder={t.inputs.initialCapitalPlaceholder}
              value={capital}
              onChange={(e) => setCapital(e.target.value)}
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
              value={tasa}
              onChange={(e) => setTasa(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>

          {/* Tiempo */}
          <div className="space-y-2">
            <Label htmlFor="tiempo">{t.inputs.time}</Label>
            <Input
              id="tiempo"
              type="number"
              placeholder={t.inputs.timePlaceholder}
              value={tiempo}
              onChange={(e) => setTiempo(e.target.value)}
              min="1"
              step="1"
            />
          </div>

          {/* Botones */}
          <div className="flex gap-2">
            <Button onClick={calcular} className="flex-1">
              {t.buttons.calculate}
            </Button>
            <Button onClick={limpiar} variant="outline">
              {t.buttons.clear}
            </Button>
          </div>
        </div>

        {/* Resultado */}
        {resultado && (
          <div className="space-y-4 animate-fade-in">
            {/* Monto final */}
            <div className="rounded-lg bg-primary/10 p-6">
              <p className="text-sm text-muted-foreground">{t.results.finalAmount}</p>
              <p className="text-4xl font-bold text-primary">
                ${resultado.montoFinal.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>

            {/* Ganancia */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-green-500/10 p-4">
                <p className="text-sm text-muted-foreground">{t.results.totalGain}</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  ${resultado.ganancia.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div className="rounded-lg bg-blue-500/10 p-4">
                <p className="text-sm text-muted-foreground">{t.results.initialCapital}</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  $
                  {Number.parseFloat(capital).toLocaleString("es-ES", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
            </div>

            {/* Desglose año por año */}
            <div className="rounded-lg bg-muted/50 p-4">
              <p className="mb-3 text-sm font-semibold">{t.results.yearByYearGrowth}</p>
              <div className="max-h-64 space-y-2 overflow-y-auto text-sm">
                {resultado.desglose.map((item) => (
                  <div key={item.año} className="flex justify-between border-b border-border/50 pb-2">
                    <span className="font-medium">{t.results.year} {item.año}:</span>
                    <span className="font-mono">
                      ${item.monto.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
