"use client"

/**
 * Calculadora de Porcentaje
 * Permite calcular diferentes tipos de porcentajes:
 * - ¿Qué porcentaje es X de Y?
 * - ¿Cuánto es el X% de Y?
 * - Aumentar/disminuir Y en X%
 */

import { decreaseBy, increaseBy, percentageOfValue, percentOf } from "@/lib/calculations"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Dictionary } from "@/types/dictionary"

interface CalculadoraPorcentajeProps {
  dictionary?: Dictionary
}

export function CalculadoraPorcentaje({ dictionary }: CalculadoraPorcentajeProps) {
  // Usar el diccionario si está disponible, sino usar español por defecto
  const t = dictionary?.calculadoraPorcentaje || {
    title: "Calculadora de Porcentaje",
    description: "Realiza diferentes tipos de cálculos con porcentajes",
    tab1: "X de Y",
    tab2: "X% de Y",
    tab3: "Aumento/Desc.",
    whatPercentageIs: "¿Qué porcentaje es",
    of: "de",
    result: "Resultado:",
    howMuchIs: "¿Cuánto es el",
    percentOf: "% de",
    initialValue: "Valor inicial",
    percentage: "Porcentaje (%)",
    percentageChange: "Porcentaje de cambio",
    increase: "Aumento:",
    decrease: "Disminución:",
    enterNumber: "Ingresa un número",
    enterQuantity: "Ingresa la cantidad"
  }
  // Estado para cada tipo de cálculo
  const [calc1, setCalc1] = useState({ x: "", y: "", resultado: "" })
  const [calc2, setCalc2] = useState({ porcentaje: "", de: "", resultado: "" })
  const [calc3, setCalc3] = useState({ valor: "", porcentaje: "", aumento: "", disminucion: "" })

  // Cálculo 1: ¿Qué porcentaje es X de Y?
  const calcularPorcentajeDe = () => {
    const x = Number.parseFloat(calc1.x)
    const y = Number.parseFloat(calc1.y)

    // Solo mostrar error si hay valores pero son inválidos
    if (calc1.x && calc1.y) {
      if (!isNaN(x) && !isNaN(y) && y !== 0) {
        const resultado = percentOf(x, y).toFixed(2)
        setCalc1({ ...calc1, resultado: `${resultado}%` })
      } else {
        setCalc1({ ...calc1, resultado: "Error" })
      }
    } else {
      // Limpiar resultado si algún campo está vacío
      setCalc1({ ...calc1, resultado: "" })
    }
  }

  // Cálculo 2: ¿Cuánto es el X% de Y?
  const calcularXPorcentoDe = () => {
    const porcentaje = Number.parseFloat(calc2.porcentaje)
    const de = Number.parseFloat(calc2.de)

    // Solo mostrar error si hay valores pero son inválidos
    if (calc2.porcentaje && calc2.de) {
      if (!isNaN(porcentaje) && !isNaN(de)) {
        const resultado = percentageOfValue(porcentaje, de).toFixed(2)
        setCalc2({ ...calc2, resultado })
      } else {
        setCalc2({ ...calc2, resultado: "Error" })
      }
    } else {
      // Limpiar resultado si algún campo está vacío
      setCalc2({ ...calc2, resultado: "" })
    }
  }

  // Cálculo 3: Aumentar/Disminuir en X%
  const calcularAumentoDisminucion = () => {
    const valor = Number.parseFloat(calc3.valor)
    const porcentaje = Number.parseFloat(calc3.porcentaje)

    // Solo mostrar error si hay valores pero son inválidos
    if (calc3.valor && calc3.porcentaje) {
      if (!isNaN(valor) && !isNaN(porcentaje)) {
        const aumento = increaseBy(valor, porcentaje).toFixed(2)
        const disminucion = decreaseBy(valor, porcentaje).toFixed(2)
        setCalc3({ ...calc3, aumento, disminucion })
      } else {
        setCalc3({ ...calc3, aumento: "Error", disminucion: "Error" })
      }
    } else {
      // Limpiar resultado si algún campo está vacío
      setCalc3({ ...calc3, aumento: "", disminucion: "" })
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.title}</CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="tipo1" className="w-full">
          <TabsList className="grid h-auto w-full grid-cols-3">
            <TabsTrigger value="tipo1" className="min-w-0 whitespace-normal px-1 text-xs leading-tight wrap-anywhere sm:text-sm">{t.tab1}</TabsTrigger>
            <TabsTrigger value="tipo2" className="min-w-0 whitespace-normal px-1 text-xs leading-tight wrap-anywhere sm:text-sm">{t.tab2}</TabsTrigger>
            <TabsTrigger value="tipo3" className="min-w-0 whitespace-normal px-1 text-xs leading-tight wrap-anywhere sm:text-sm">{t.tab3}</TabsTrigger>
          </TabsList>

          {/* TAB 1: ¿Qué porcentaje es X de Y? */}
          <TabsContent value="tipo1" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="x">{t.whatPercentageIs}</Label>
              <Input
                id="x"
                type="number"
                placeholder={t.enterNumber}
                value={calc1.x}
                onChange={(e) => setCalc1({ ...calc1, x: e.target.value })}
                onBlur={calcularPorcentajeDe}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="y">{t.of}</Label>
              <Input
                id="y"
                type="number"
                placeholder={t.enterNumber}
                value={calc1.y}
                onChange={(e) => setCalc1({ ...calc1, y: e.target.value })}
                onBlur={calcularPorcentajeDe}
              />
            </div>
            {calc1.resultado && (
              <div className="rounded-lg bg-primary/10 p-4 text-center">
                <p className="text-sm text-muted-foreground">{t.result}</p>
                <p className="text-2xl sm:text-3xl break-all font-bold text-primary">{calc1.resultado}</p>
              </div>
            )}
          </TabsContent>

          {/* TAB 2: ¿Cuánto es el X% de Y? */}
          <TabsContent value="tipo2" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="porcentaje">{t.howMuchIs}</Label>
              <Input
                id="porcentaje"
                type="number"
                placeholder={t.enterNumber}
                value={calc2.porcentaje}
                onChange={(e) => setCalc2({ ...calc2, porcentaje: e.target.value })}
                onBlur={calcularXPorcentoDe}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="de">{t.percentOf}</Label>
              <Input
                id="de"
                type="number"
                placeholder={t.enterQuantity}
                value={calc2.de}
                onChange={(e) => setCalc2({ ...calc2, de: e.target.value })}
                onBlur={calcularXPorcentoDe}
              />
            </div>
            {calc2.resultado && (
              <div className="rounded-lg bg-primary/10 p-4 text-center">
                <p className="text-sm text-muted-foreground">{t.result}</p>
                <p className="text-2xl sm:text-3xl break-all font-bold text-primary">{calc2.resultado}</p>
              </div>
            )}
          </TabsContent>

          {/* TAB 3: Aumentar/Disminuir en X% */}
          <TabsContent value="tipo3" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="valor">{t.initialValue}</Label>
              <Input
                id="valor"
                type="number"
                placeholder={t.enterNumber}
                value={calc3.valor}
                onChange={(e) => setCalc3({ ...calc3, valor: e.target.value })}
                onBlur={calcularAumentoDisminucion}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="porcentaje3">{t.percentage}</Label>
              <Input
                id="porcentaje3"
                type="number"
                placeholder={t.percentageChange}
                value={calc3.porcentaje}
                onChange={(e) => setCalc3({ ...calc3, porcentaje: e.target.value })}
                onBlur={calcularAumentoDisminucion}
              />
            </div>
            {calc3.aumento && (
              <div className="space-y-3">
                <div className="rounded-lg bg-green-500/10 p-4">
                  <p className="text-sm text-muted-foreground">{t.increase}</p>
                  <p className="text-xl sm:text-2xl break-all font-bold text-green-600 dark:text-green-400">{calc3.aumento}</p>
                </div>
                <div className="rounded-lg bg-red-500/10 p-4">
                  <p className="text-sm text-muted-foreground">{t.decrease}</p>
                  <p className="text-xl sm:text-2xl break-all font-bold text-red-600 dark:text-red-400">{calc3.disminucion}</p>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
