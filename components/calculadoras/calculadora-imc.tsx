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

import type { Dictionary } from "@/types/dictionary"

interface Props {
  dictionary?: Dictionary
}

export function CalculadoraIMC({ dictionary }: Props) {
  const t = dictionary?.imc || {
    title: "Calculadora de IMC",
    description: "Calcula tu Índice de Masa Corporal y conoce tu estado de salud",
    inputs: {
      weight: "Peso (kg)",
      weightPlaceholder: "Ej: 70",
      height: "Altura (cm)",
      heightPlaceholder: "Ej: 170"
    },
    buttons: {
      calculate: "Calcular IMC",
      clear: "Limpiar"
    },
    results: {
      yourImc: "Tu IMC es:",
      referenceTable: "Tabla de referencia:"
    },
    categories: {
      underweight: "Bajo peso",
      underweightDesc: "Tu IMC indica que tienes un peso inferior al normal",
      normal: "Peso normal",
      normalDesc: "Tu IMC indica que tienes un peso saludable",
      overweight: "Sobrepeso",
      overweightDesc: "Tu IMC indica que tienes sobrepeso",
      obese: "Obesidad",
      obeseDesc: "Tu IMC indica obesidad. Consulta con un profesional"
    },
    ranges: {
      underweight: "< 18.5",
      normal: "18.5 - 24.9",
      overweight: "25 - 29.9",
      obese: "≥ 30"
    }
  }

  const [peso, setPeso] = useState("")
  const [altura, setAltura] = useState("")
  const [imc, setImc] = useState<number | null>(null)
  const [categoria, setCategoria] = useState<IMCCategoria | null>(null)

  // Función para determinar la categoría según el IMC
  const obtenerCategoria = (imcValor: number): IMCCategoria => {
    if (imcValor < 18.5) {
      return {
        categoria: t.categories.underweight,
        color: "text-blue-600 dark:text-blue-400",
        descripcion: t.categories.underweightDesc,
      }
    } else if (imcValor >= 18.5 && imcValor < 25) {
      return {
        categoria: t.categories.normal,
        color: "text-green-600 dark:text-green-400",
        descripcion: t.categories.normalDesc,
      }
    } else if (imcValor >= 25 && imcValor < 30) {
      return {
        categoria: t.categories.overweight,
        color: "text-yellow-600 dark:text-yellow-400",
        descripcion: t.categories.overweightDesc,
      }
    } else {
      return {
        categoria: t.categories.obese,
        color: "text-red-600 dark:text-red-400",
        descripcion: t.categories.obeseDesc,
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
        <CardTitle>{t.title}</CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {/* Input de peso */}
          <div className="space-y-2">
            <Label htmlFor="peso">{t.inputs.weight}</Label>
            <Input
              id="peso"
              type="number"
              placeholder={t.inputs.weightPlaceholder}
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>

          {/* Input de altura */}
          <div className="space-y-2">
            <Label htmlFor="altura">{t.inputs.height}</Label>
            <Input
              id="altura"
              type="number"
              placeholder={t.inputs.heightPlaceholder}
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>

          {/* Botones */}
          <div className="flex gap-2">
            <Button onClick={calcularIMC} className="flex-1">
              {t.buttons.calculate}
            </Button>
            <Button onClick={limpiar} variant="outline">
              {t.buttons.clear}
            </Button>
          </div>
        </div>

        {/* Resultado */}
        {imc !== null && categoria && (
          <div className="space-y-4 animate-fade-in">
            <div className="rounded-lg bg-primary/10 p-6 text-center">
              <p className="text-sm text-muted-foreground">{t.results.yourImc}</p>
              <p className="text-5xl font-bold text-primary">{imc.toFixed(1)}</p>
            </div>

            <div className={`rounded-lg border-2 p-4 ${categoria.color}`}>
              <p className="text-lg font-semibold">{categoria.categoria}</p>
              <p className="mt-1 text-sm opacity-90">{categoria.descripcion}</p>
            </div>

            {/* Tabla de referencia */}
            <div className="rounded-lg bg-muted/50 p-4">
              <p className="mb-3 text-sm font-semibold">{t.results.referenceTable}</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>{t.categories.underweight}</span>
                  <span className="font-mono">{t.ranges.underweight}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.categories.normal}</span>
                  <span className="font-mono">{t.ranges.normal}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.categories.overweight}</span>
                  <span className="font-mono">{t.ranges.overweight}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.categories.obese}</span>
                  <span className="font-mono">{t.ranges.obese}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
