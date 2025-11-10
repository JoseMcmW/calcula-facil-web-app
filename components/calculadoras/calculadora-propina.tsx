"use client"

/**
 * Calculadora de Propina
 * Calcula propina y división de cuenta entre personas
 */

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export function CalculadoraPropina() {
  const [cuenta, setCuenta] = useState("")
  const [porcentajePropina, setPorcentajePropina] = useState("15")
  const [numeroPersonas, setNumeroPersonas] = useState("1")
  const [resultado, setResultado] = useState<{
    propina: number
    total: number
    porPersona: number
    propinaPersona: number
  } | null>(null)

  const calcular = () => {
    const cuentaNum = Number.parseFloat(cuenta)
    const propinaNum = Number.parseFloat(porcentajePropina)
    const personasNum = Number.parseInt(numeroPersonas)

    if (isNaN(cuentaNum) || isNaN(propinaNum) || isNaN(personasNum) || personasNum <= 0) return

    const propina = (cuentaNum * propinaNum) / 100
    const total = cuentaNum + propina
    const porPersona = total / personasNum
    const propinaPersona = propina / personasNum

    setResultado({ propina, total, porPersona, propinaPersona })
  }

  // Propinas predefinidas
  const propinasRapidas = [10, 15, 18, 20, 25]

  const seleccionarPropina = (valor: number) => {
    setPorcentajePropina(String(valor))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Calculadora de Propina</CardTitle>
        <CardDescription>Calcula propina y divide la cuenta entre personas</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {/* Monto de la cuenta */}
          <div className="space-y-2">
            <Label htmlFor="cuenta">Monto de la cuenta ($)</Label>
            <Input
              id="cuenta"
              type="number"
              placeholder="Ej: 100"
              value={cuenta}
              onChange={(e) => setCuenta(e.target.value)}
              onBlur={calcular}
              min="0"
              step="0.01"
            />
          </div>

          {/* Propina */}
          <div className="space-y-2">
            <Label htmlFor="propina">Propina (%)</Label>
            <Input
              id="propina"
              type="number"
              placeholder="Ej: 15"
              value={porcentajePropina}
              onChange={(e) => setPorcentajePropina(e.target.value)}
              onBlur={calcular}
              min="0"
              step="1"
            />
            {/* Botones de propina rápida */}
            <div className="flex gap-2">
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
            <Label htmlFor="personas">Número de personas</Label>
            <Input
              id="personas"
              type="number"
              placeholder="Ej: 1"
              value={numeroPersonas}
              onChange={(e) => setNumeroPersonas(e.target.value)}
              onBlur={calcular}
              min="1"
              step="1"
            />
          </div>

          <Button onClick={calcular} className="w-full">
            Calcular
          </Button>
        </div>

        {/* Resultado */}
        {resultado && (
          <div className="space-y-4 animate-fade-in">
            {/* Total con propina */}
            <div className="rounded-lg bg-primary/10 p-6 text-center">
              <p className="text-sm text-muted-foreground">Total con propina:</p>
              <p className="text-5xl font-bold text-primary">
                ${resultado.total.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>

            {/* Desglose */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-green-500/10 p-4">
                <p className="text-sm text-muted-foreground">Propina:</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  ${resultado.propina.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div className="rounded-lg bg-blue-500/10 p-4">
                <p className="text-sm text-muted-foreground">Cuenta original:</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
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
                <p className="mb-3 text-sm font-semibold">Por persona:</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Total:</span>
                    <span className="font-bold">
                      $
                      {resultado.porPersona.toLocaleString("es-ES", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Propina:</span>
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
