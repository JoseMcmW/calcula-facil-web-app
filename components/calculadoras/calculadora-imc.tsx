"use client"

/**
 * Calculadora de IMC (Índice de Masa Corporal)
 * Calcula el IMC basado en peso y altura
 * Muestra categoría de salud según el resultado
 */

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

type IMCCategoria = {
  categoria: string
  color: string
  descripcion: string
}

export function CalculadoraIMC() {
  const [peso, setPeso] = useState("")
  const [altura, setAltura] = useState("")
  const [imc, setImc] = useState<number | null>(null)
  const [categoria, setCategoria] = useState<IMCCategoria | null>(null)

  // Función para determinar la categoría según el IMC
  const obtenerCategoria = (imcValor: number): IMCCategoria => {
    if (imcValor < 18.5) {
      return {
        categoria: "Bajo peso",
        color: "text-blue-600 dark:text-blue-400",
        descripcion: "Tu IMC indica que tienes un peso inferior al normal",
      }
    } else if (imcValor >= 18.5 && imcValor < 25) {
      return {
        categoria: "Peso normal",
        color: "text-green-600 dark:text-green-400",
        descripcion: "Tu IMC indica que tienes un peso saludable",
      }
    } else if (imcValor >= 25 && imcValor < 30) {
      return {
        categoria: "Sobrepeso",
        color: "text-yellow-600 dark:text-yellow-400",
        descripcion: "Tu IMC indica que tienes sobrepeso",
      }
    } else {
      return {
        categoria: "Obesidad",
        color: "text-red-600 dark:text-red-400",
        descripcion: "Tu IMC indica obesidad. Consulta con un profesional",
      }
    }
  }

  // Calcular IMC
  const calcularIMC = () => {
    const pesoNum = Number.parseFloat(peso)
    const alturaNum = Number.parseFloat(altura) / 100 // Convertir cm a metros

    if (!isNaN(pesoNum) && !isNaN(alturaNum) && alturaNum > 0) {
      const imcCalculado = pesoNum / (alturaNum * alturaNum)
      setImc(imcCalculado)
      setCategoria(obtenerCategoria(imcCalculado))
    } else {
      setImc(null)
      setCategoria(null)
    }
  }

  const limpiar = () => {
    setPeso("")
    setAltura("")
    setImc(null)
    setCategoria(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Calculadora de IMC</CardTitle>
        <CardDescription>Calcula tu Índice de Masa Corporal y conoce tu estado de salud</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {/* Input de peso */}
          <div className="space-y-2">
            <Label htmlFor="peso">Peso (kg)</Label>
            <Input
              id="peso"
              type="number"
              placeholder="Ej: 70"
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>

          {/* Input de altura */}
          <div className="space-y-2">
            <Label htmlFor="altura">Altura (cm)</Label>
            <Input
              id="altura"
              type="number"
              placeholder="Ej: 170"
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>

          {/* Botones */}
          <div className="flex gap-2">
            <Button onClick={calcularIMC} className="flex-1">
              Calcular IMC
            </Button>
            <Button onClick={limpiar} variant="outline">
              Limpiar
            </Button>
          </div>
        </div>

        {/* Resultado */}
        {imc !== null && categoria && (
          <div className="space-y-4 animate-fade-in">
            <div className="rounded-lg bg-primary/10 p-6 text-center">
              <p className="text-sm text-muted-foreground">Tu IMC es:</p>
              <p className="text-5xl font-bold text-primary">{imc.toFixed(1)}</p>
            </div>

            <div className={`rounded-lg border-2 p-4 ${categoria.color}`}>
              <p className="text-lg font-semibold">{categoria.categoria}</p>
              <p className="mt-1 text-sm opacity-90">{categoria.descripcion}</p>
            </div>

            {/* Tabla de referencia */}
            <div className="rounded-lg bg-muted/50 p-4">
              <p className="mb-3 text-sm font-semibold">Tabla de referencia:</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Bajo peso</span>
                  <span className="font-mono">&lt; 18.5</span>
                </div>
                <div className="flex justify-between">
                  <span>Peso normal</span>
                  <span className="font-mono">18.5 - 24.9</span>
                </div>
                <div className="flex justify-between">
                  <span>Sobrepeso</span>
                  <span className="font-mono">25 - 29.9</span>
                </div>
                <div className="flex justify-between">
                  <span>Obesidad</span>
                  <span className="font-mono">≥ 30</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
