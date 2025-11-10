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

// Conversiones a m/s (metros por segundo) como base
const unidadesVelocidad: Record<string, { factor: number; nombre: string }> = {
  "m/s": { factor: 1, nombre: "Metros por segundo (m/s)" },
  "km/h": { factor: 0.277778, nombre: "Kilómetros por hora (km/h)" },
  mph: { factor: 0.44704, nombre: "Millas por hora (mph)" },
  "ft/s": { factor: 0.3048, nombre: "Pies por segundo (ft/s)" },
  nudos: { factor: 0.514444, nombre: "Nudos (kt)" },
  mach: { factor: 343, nombre: "Mach (velocidad del sonido)" },
}

export function CalculadoraVelocidad() {
  const [valor, setValor] = useState("")
  const [unidadOrigen, setUnidadOrigen] = useState("km/h")
  const [conversiones, setConversiones] = useState<Record<string, string>>({})

  const convertir = () => {
    const valorNum = Number.parseFloat(valor)
    if (isNaN(valorNum)) {
      setConversiones({})
      return
    }

    // Convertir a m/s primero
    const valorEnMS = valorNum * unidadesVelocidad[unidadOrigen].factor

    // Convertir a todas las unidades
    const resultados: Record<string, string> = {}
    Object.entries(unidadesVelocidad).forEach(([unidad, info]) => {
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
        <CardTitle>Conversor de Velocidad</CardTitle>
        <CardDescription>Convierte entre diferentes unidades de velocidad</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {/* Valor */}
          <div className="space-y-2">
            <Label htmlFor="valor">Velocidad</Label>
            <Input
              id="valor"
              type="number"
              placeholder="Ingresa la velocidad"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              onBlur={convertir}
              step="0.01"
            />
          </div>

          {/* Unidad */}
          <div className="space-y-2">
            <Label htmlFor="unidad">Unidad</Label>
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
                {Object.entries(unidadesVelocidad).map(([unidad, info]) => (
                  <SelectItem key={unidad} value={unidad}>
                    {info.nombre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Conversiones */}
        {Object.keys(conversiones).length > 0 && (
          <div className="space-y-3 animate-fade-in">
            <p className="text-sm font-semibold">Conversiones:</p>
            {Object.entries(conversiones).map(([unidad, valorConvertido]) => (
              <div key={unidad} className="rounded-lg bg-muted/50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{unidadesVelocidad[unidad].nombre}</span>
                  <span className="text-2xl font-bold text-primary">{valorConvertido}</span>
                </div>
              </div>
            ))}

            {/* Contexto útil */}
            <div className="rounded-lg bg-blue-500/10 p-4 text-sm">
              <p className="font-semibold text-blue-600 dark:text-blue-400 mb-2">Contexto:</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Velocidad del sonido: ~343 m/s (1 Mach)</li>
                <li>• Límite autopista: ~100-120 km/h</li>
                <li>• Velocidad típica caminando: ~5 km/h</li>
                <li>• Velocidad típica corriendo: ~12-15 km/h</li>
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
