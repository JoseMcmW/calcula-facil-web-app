"use client"

/**
 * Calculadora de Edad
 * Calcula la edad exacta en años, meses, días y más detalles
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

type ResultadoEdad = {
  años: number
  meses: number
  dias: number
  totalDias: number
  totalHoras: number
  totalMinutos: number
  proximoCumpleaños: number
}

export function CalculadoraEdad({ dictionary }: Props) {
  const [fechaNacimiento, setFechaNacimiento] = useState("")
  const [resultado, setResultado] = useState<ResultadoEdad | null>(null)

  const t = dictionary?.ageCalculator || {
    title: "Calculadora de Edad",
    description: "Calcula tu edad exacta y obtén estadísticas interesantes",
    inputs: {
      dateOfBirth: "Fecha de nacimiento"
    },
    buttons: {
      calculate: "Calcular Edad"
    },
    results: {
      yourAgeIs: "Tu edad es:",
      years: "años",
      monthsAnd: "meses y",
      days: "días",
      youHaveLived: "Has vivido",
      orAlso: "O también",
      hours: "horas",
      equivalentTo: "Equivale a",
      minutes: "minutos",
      nextBirthdayIn: "Próximo cumpleaños en"
    }
  }

  const calcularEdad = () => {
    if (!fechaNacimiento) return

    const nacimiento = new Date(fechaNacimiento)
    const hoy = new Date()

    // Calcular años
    let años = hoy.getFullYear() - nacimiento.getFullYear()
    let meses = hoy.getMonth() - nacimiento.getMonth()
    let dias = hoy.getDate() - nacimiento.getDate()

    // Ajustar si los días son negativos
    if (dias < 0) {
      meses--
      const ultimoDiaMesAnterior = new Date(hoy.getFullYear(), hoy.getMonth(), 0).getDate()
      dias += ultimoDiaMesAnterior
    }

    // Ajustar si los meses son negativos
    if (meses < 0) {
      años--
      meses += 12
    }

    // Calcular totales
    const diffTiempo = hoy.getTime() - nacimiento.getTime()
    const totalDias = Math.floor(diffTiempo / (1000 * 60 * 60 * 24))
    const totalHoras = Math.floor(diffTiempo / (1000 * 60 * 60))
    const totalMinutos = Math.floor(diffTiempo / (1000 * 60))

    // Calcular próximo cumpleaños
    let proximoCumple = new Date(hoy.getFullYear(), nacimiento.getMonth(), nacimiento.getDate())
    if (proximoCumple < hoy) {
      proximoCumple = new Date(hoy.getFullYear() + 1, nacimiento.getMonth(), nacimiento.getDate())
    }
    const proximoCumpleaños = Math.ceil((proximoCumple.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24))

    setResultado({
      años,
      meses,
      dias,
      totalDias,
      totalHoras,
      totalMinutos,
      proximoCumpleaños,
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
          {/* Input de fecha */}
          <div className="space-y-2">
            <Label htmlFor="fecha">{t.inputs.dateOfBirth}</Label>
            <Input
              id="fecha"
              type="date"
              value={fechaNacimiento}
              onChange={(e) => setFechaNacimiento(e.target.value)}
              max={new Date().toISOString().split("T")[0]}
            />
          </div>

          {/* Botón calcular */}
          <Button onClick={calcularEdad} className="w-full">
            {t.buttons.calculate}
          </Button>
        </div>

        {/* Resultado */}
        {resultado && (
          <div className="space-y-4 animate-fade-in">
            {/* Edad principal */}
            <div className="rounded-lg bg-primary/10 p-6 text-center">
              <p className="text-sm text-muted-foreground">{t.results.yourAgeIs}</p>
              <p className="text-5xl font-bold text-primary">
                {resultado.años} <span className="text-2xl">{t.results.years}</span>
              </p>
              <p className="mt-2 text-muted-foreground">
                {resultado.meses} {t.results.monthsAnd} {resultado.dias} {t.results.days}
              </p>
            </div>

            {/* Detalles adicionales */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-blue-500/10 p-4">
                <p className="text-sm text-muted-foreground">{t.results.youHaveLived}</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {resultado.totalDias.toLocaleString()} {t.results.days}
                </p>
              </div>
              <div className="rounded-lg bg-green-500/10 p-4">
                <p className="text-sm text-muted-foreground">{t.results.orAlso}</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {resultado.totalHoras.toLocaleString()} {t.results.hours}
                </p>
              </div>
              <div className="rounded-lg bg-purple-500/10 p-4">
                <p className="text-sm text-muted-foreground">{t.results.equivalentTo}</p>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {resultado.totalMinutos.toLocaleString()} {t.results.minutes}
                </p>
              </div>
              <div className="rounded-lg bg-orange-500/10 p-4">
                <p className="text-sm text-muted-foreground">{t.results.nextBirthdayIn}</p>
                <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                  {resultado.proximoCumpleaños} {t.results.days}
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
