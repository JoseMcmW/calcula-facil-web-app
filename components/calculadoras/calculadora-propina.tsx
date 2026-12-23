"use client"

/**
 * Calculadora de Propina
 * Calcula propina y división de cuenta entre personas
 */

import { tip } from "@/lib/calculations"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import type { Dictionary } from "@/types/dictionary"

interface Props {
  dictionary?: Dictionary
}

export function CalculadoraPropina({ dictionary }: Props) {
  const [cuenta, setCuenta] = useState("")
  const [porcentajePropina, setPorcentajePropina] = useState("15")
  const [numeroPersonas, setNumeroPersonas] = useState("1")
  const [resultado, setResultado] = useState<{
    propina: number
    total: number
    porPersona: number
    propinaPersona: number
  } | null>(null)

  const t = dictionary?.tipCalculator || {
    title: "Calculadora de Propina",
    description: "Calcula propina y divide la cuenta entre personas",
    inputs: {
      billAmount: "Monto de la cuenta ($)",
      billAmountPlaceholder: "Ej: 100",
      tipPercentage: "Propina (%)",
      tipPercentagePlaceholder: "Ej: 15",
      numberOfPeople: "Número de personas",
      numberOfPeoplePlaceholder: "Ej: 1"
    },
    quickTips: {
      ten: "10%",
      fifteen: "15%",
      eighteen: "18%",
      twenty: "20%",
      twentyFive: "25%"
    },
    buttons: {
      calculate: "Calcular"
    },
    results: {
      totalWithTip: "Total con propina:",
      tip: "Propina:",
      originalBill: "Cuenta original:",
      perPerson: "Por persona:",
      total: "Total:",
      tipPerPerson: "Propina:"
    }
  }

  const calcular = () => {
    const cuentaNum = Number.parseFloat(cuenta)
    const propinaNum = Number.parseFloat(porcentajePropina)
    const personasNum = Number.parseInt(numeroPersonas)

    if (isNaN(cuentaNum) || isNaN(propinaNum) || isNaN(personasNum) || personasNum <= 0) return

    const result = tip(cuentaNum, propinaNum, personasNum)
    setResultado({
      propina: result.tip,
      total: result.total,
      porPersona: result.perPerson,
      propinaPersona: result.tipPerPerson,
    })
  }

  // Propinas predefinidas
  const propinasRapidas = [10, 15, 18, 20, 25]

  const seleccionarPropina = (valor: number) => {
    setPorcentajePropina(String(valor))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.title}</CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {/* Monto de la cuenta */}
          <div className="space-y-2">
            <Label htmlFor="cuenta">{t.inputs.billAmount}</Label>
            <Input
              id="cuenta"
              type="number"
              placeholder={t.inputs.billAmountPlaceholder}
              value={cuenta}
              onChange={(e) => setCuenta(e.target.value)}
              onBlur={calcular}
              min="0"
              step="0.01"
            />
          </div>

          {/* Propina */}
          <div className="space-y-2">
            <Label htmlFor="propina">{t.inputs.tipPercentage}</Label>
            <Input
              id="propina"
              type="number"
              placeholder={t.inputs.tipPercentagePlaceholder}
              value={porcentajePropina}
              onChange={(e) => setPorcentajePropina(e.target.value)}
              onBlur={calcular}
              min="0"
              step="1"
            />
            {/* Botones de propina rápida */}
            <div className="flex flex-wrap gap-2">
              {propinasRapidas.map((p) => (
                <Button
                  key={p}
                  variant={porcentajePropina === String(p) ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    seleccionarPropina(p)
                    calcular()
                  }}
                  className="flex-1"
                >
                  {p}%
                </Button>
              ))}
            </div>
          </div>

          {/* Número de personas */}
          <div className="space-y-2">
            <Label htmlFor="personas">{t.inputs.numberOfPeople}</Label>
            <Input
              id="personas"
              type="number"
              placeholder={t.inputs.numberOfPeoplePlaceholder}
              value={numeroPersonas}
              onChange={(e) => setNumeroPersonas(e.target.value)}
              onBlur={calcular}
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
            {/* Total con propina */}
            <div className="rounded-lg bg-primary/10 p-6 text-center">
              <p className="text-sm text-muted-foreground">{t.results.totalWithTip}</p>
              <p className="text-3xl sm:text-5xl break-all font-bold text-primary">
                ${resultado.total.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>

            {/* Desglose */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-green-500/10 p-4">
                <p className="text-sm text-muted-foreground">{t.results.tip}</p>
                <p className="text-xl sm:text-2xl break-all font-bold text-green-600 dark:text-green-400">
                  ${resultado.propina.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div className="rounded-lg bg-blue-500/10 p-4">
                <p className="text-sm text-muted-foreground">{t.results.originalBill}</p>
                <p className="text-xl sm:text-2xl break-all font-bold text-blue-600 dark:text-blue-400">
                  $
                  {Number.parseFloat(cuenta).toLocaleString("es-ES", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
            </div>

            {/* División por persona */}
            {Number.parseInt(numeroPersonas) > 1 && (
              <div className="rounded-lg bg-muted/50 p-4">
                <p className="mb-3 text-sm font-semibold">{t.results.perPerson}</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">{t.results.total}</span>
                    <span className="font-bold">
                      $
                      {resultado.porPersona.toLocaleString("es-ES", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">{t.results.tipPerPerson}</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">
                      $
                      {resultado.propinaPersona.toLocaleString("es-ES", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
