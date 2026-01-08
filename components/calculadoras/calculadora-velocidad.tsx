"use client"

/**
 * Calculadora de Velocidad
 * Convierte entre diferentes unidades de velocidad
 */

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Dictionary } from "@/types/dictionary"

interface Props {
  dictionary?: Dictionary
}

// Conversiones a m/s (metros por segundo) como base
const unidadesVelocidadBase: Record<string, { factor: number }> = {
  "m/s": { factor: 1 },
  "km/h": { factor: 0.277778 },
  mph: { factor: 0.44704 },
  "ft/s": { factor: 0.3048 },
  nudos: { factor: 0.514444 },
  mach: { factor: 343 },
}

export function CalculadoraVelocidad({ dictionary }: Props) {
  const [valor, setValor] = useState("")
  const [unidadOrigen, setUnidadOrigen] = useState("km/h")
  const [conversiones, setConversiones] = useState<Record<string, string>>({})

  const t = dictionary?.speedConverter || {
    title: "Conversor de Velocidad",
    description: "Convierte entre diferentes unidades de velocidad",
    inputs: {
      speed: "Velocidad",
      speedPlaceholder: "Ingresa la velocidad",
      unit: "Unidad"
    },
    units: {
      metersPerSecond: "Metros por segundo (m/s)",
      kilometersPerHour: "Kilómetros por hora (km/h)",
      milesPerHour: "Millas por hora (mph)",
      feetPerSecond: "Pies por segundo (ft/s)",
      knots: "Nudos (kt)",
      mach: "Mach (velocidad del sonido)"
    },
    results: {
      conversions: "Conversiones:",
      context: "Contexto:",
      soundVelocity: "Velocidad del sonido: ~343 m/s (1 Mach)",
      highwayLimit: "Límite autopista: ~100-120 km/h",
      walkingSpeed: "Velocidad típica caminando: ~5 km/h",
      runningSpeed: "Velocidad típica corriendo: ~12-15 km/h"
    }
  }

  const obtenerNombreUnidad = (unidad: string): string => {
    const mapeo: Record<string, string> = {
      "m/s": "metersPerSecond",
      "km/h": "kilometersPerHour",
      "mph": "milesPerHour",
      "ft/s": "feetPerSecond",
      "nudos": "knots",
      "mach": "mach"
    }
    const key = mapeo[unidad] || unidad
    const units = t.units as Record<string, string>
    return units[key] || unidad
  }

  const convertir = () => {
    const valorNum = Number.parseFloat(valor)
    if (isNaN(valorNum)) {
      setConversiones({})
      return
    }

    // Convertir a m/s primero
    const valorEnMS = valorNum * unidadesVelocidadBase[unidadOrigen].factor

    // Convertir a todas las unidades
    const resultados: Record<string, string> = {}
    Object.entries(unidadesVelocidadBase).forEach(([unidad, info]) => {
      if (unidad !== unidadOrigen) {
        const valorConvertido = valorEnMS / info.factor
        resultados[unidad] = valorConvertido.toFixed(2)
      }
    })

    setConversiones(resultados)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.title}</CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {/* Valor */}
          <div className="space-y-2">
            <Label htmlFor="valor">{t.inputs.speed}</Label>
            <Input
              id="valor"
              type="number"
              placeholder={t.inputs.speedPlaceholder}
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              onBlur={convertir}
              step="0.01"
            />
          </div>

          {/* Unidad */}
          <div className="space-y-2">
            <Label htmlFor="unidad">{t.inputs.unit}</Label>
            <Select
              value={unidadOrigen}
              onValueChange={(v) => {
                setUnidadOrigen(v)
                if (valor) convertir()
              }}
            >
              <SelectTrigger id="unidad">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.keys(unidadesVelocidadBase).map((unidad) => (
                  <SelectItem key={unidad} value={unidad}>
                    {obtenerNombreUnidad(unidad)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Conversiones */}
        {Object.keys(conversiones).length > 0 && (
          <div className="space-y-3 animate-fade-in">
            <p className="text-sm font-semibold">{t.results.conversions}</p>
            {Object.entries(conversiones).map(([unidad, valorConvertido]) => (
              <div key={unidad} className="rounded-lg bg-muted/50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{obtenerNombreUnidad(unidad)}</span>
                  <span className="text-2xl font-bold text-primary">{valorConvertido}</span>
                </div>
              </div>
            ))}

            {/* Contexto útil */}
            <div className="rounded-lg bg-blue-500/10 p-4 text-sm">
              <p className="font-semibold text-blue-600 dark:text-blue-400 mb-2">{t.results.context}</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• {t.results.soundVelocity}</li>
                <li>• {t.results.highwayLimit}</li>
                <li>• {t.results.walkingSpeed}</li>
                <li>• {t.results.runningSpeed}</li>
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
