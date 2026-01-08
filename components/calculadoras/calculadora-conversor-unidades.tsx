"use client"

/**
 * Calculadora Conversor de Unidades
 * Convierte entre diferentes unidades de medida
 */

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Dictionary } from "@/types/dictionary"

interface Props {
  dictionary?: Dictionary
}

// Definición de factores de conversión (sin nombres, que vendrán de las traducciones)
const conversionesBase = {
  longitud: {
    metros: { factor: 1 },
    kilometros: { factor: 0.001 },
    centimetros: { factor: 100 },
    milimetros: { factor: 1000 },
    millas: { factor: 0.000621371 },
    pies: { factor: 3.28084 },
    pulgadas: { factor: 39.3701 },
  },
  peso: {
    kilogramos: { factor: 1 },
    gramos: { factor: 1000 },
    miligramos: { factor: 1000000 },
    toneladas: { factor: 0.001 },
    libras: { factor: 2.20462 },
    onzas: { factor: 35.274 },
  },
  temperatura: {
    celsius: {},
    fahrenheit: {},
    kelvin: {},
  },
  volumen: {
    litros: { factor: 1 },
    mililitros: { factor: 1000 },
    galones: { factor: 0.264172 },
    metros_cubicos: { factor: 0.001 },
    onzas_fluidas: { factor: 33.814 },
  },
}

export function CalculadoraConversorUnidades({ dictionary }: Props) {
  const [valor, setValor] = useState("")
  const [resultado, setResultado] = useState("")
  const [categoriaActual, setCategoriaActual] = useState<keyof typeof conversionesBase>("longitud")
  const [unidadOrigen, setUnidadOrigen] = useState("metros")
  const [unidadDestino, setUnidadDestino] = useState("kilometros")

  // Función para obtener el nombre de la unidad traducido
  const obtenerNombreUnidad = (categoria: string, unidad: string): string => {
    const mapeoUnidades: Record<string, Record<string, string>> = {
      longitud: {
        metros: 'meters',
        kilometros: 'kilometers',
        centimetros: 'centimeters',
        milimetros: 'millimeters',
        millas: 'miles',
        pies: 'feet',
        pulgadas: 'inches'
      },
      peso: {
        kilogramos: 'kilograms',
        gramos: 'grams',
        miligramos: 'milligrams',
        toneladas: 'tons',
        libras: 'pounds',
        onzas: 'ounces'
      },
      temperatura: {
        celsius: 'celsius',
        fahrenheit: 'fahrenheit',
        kelvin: 'kelvin'
      },
      volumen: {
        litros: 'liters',
        mililitros: 'milliliters',
        galones: 'gallons',
        metros_cubicos: 'cubicMeters',
        onzas_fluidas: 'fluidOunces'
      }
    }

    const categoriaKey = categoria === 'longitud' ? 'length' :
                        categoria === 'peso' ? 'weight' :
                        categoria === 'temperatura' ? 'temperature' : 'volume'

    const unidadKey = mapeoUnidades[categoria]?.[unidad] || unidad
    const unitsCategory = t.units[categoriaKey] as Record<string, string> | undefined
    return unitsCategory?.[unidadKey] || unidad
  }

  const t = dictionary?.unitConverter || {
    title: "Conversor de Unidades",
    description: "Convierte entre diferentes unidades de medida",
    tabs: {
      length: "Longitud",
      weight: "Peso",
      temperature: "Temp.",
      volume: "Volumen"
    },
    inputs: {
      value: "Valor",
      valuePlaceholder: "Ingresa el valor",
      from: "De",
      to: "A"
    },
    results: {
      result: "Resultado:"
    },
    units: {
      length: {
        meters: "Metros",
        kilometers: "Kilómetros",
        centimeters: "Centímetros",
        millimeters: "Milímetros",
        miles: "Millas",
        feet: "Pies",
        inches: "Pulgadas"
      },
      weight: {
        kilograms: "Kilogramos",
        grams: "Gramos",
        milligrams: "Miligramos",
        tons: "Toneladas",
        pounds: "Libras",
        ounces: "Onzas"
      },
      temperature: {
        celsius: "Celsius (°C)",
        fahrenheit: "Fahrenheit (°F)",
        kelvin: "Kelvin (K)"
      },
      volume: {
        liters: "Litros",
        milliliters: "Mililitros",
        gallons: "Galones",
        cubicMeters: "Metros cúbicos",
        fluidOunces: "Onzas fluidas"
      }
    }
  }

  // Convertir unidades generales (no temperatura)
  const convertirUnidad = () => {
    const valorNum = Number.parseFloat(valor)
    if (isNaN(valorNum)) {
      setResultado("Error")
      return
    }

    if (categoriaActual === "temperatura") {
      convertirTemperatura(valorNum)
    } else {
      const categoria = conversionesBase[categoriaActual] as Record<string, { factor: number }>
      const valorBase = valorNum / categoria[unidadOrigen].factor
      const valorConvertido = valorBase * categoria[unidadDestino].factor
      setResultado(valorConvertido.toFixed(4))
    }
  }

  // Convertir temperatura (fórmulas especiales)
  const convertirTemperatura = (valorNum: number) => {
    let celsius = 0

    // Convertir a Celsius primero
    switch (unidadOrigen) {
      case "celsius":
        celsius = valorNum
        break
      case "fahrenheit":
        celsius = ((valorNum - 32) * 5) / 9
        break
      case "kelvin":
        celsius = valorNum - 273.15
        break
    }

    // Convertir de Celsius a unidad destino
    let resultado = 0
    switch (unidadDestino) {
      case "celsius":
        resultado = celsius
        break
      case "fahrenheit":
        resultado = (celsius * 9) / 5 + 32
        break
      case "kelvin":
        resultado = celsius + 273.15
        break
    }

    setResultado(resultado.toFixed(2))
  }

  // Actualizar unidades al cambiar categoría
  const cambiarCategoria = (categoria: string) => {
    const cat = categoria as keyof typeof conversionesBase
    setCategoriaActual(cat)
    const unidades = Object.keys(conversionesBase[cat])
    setUnidadOrigen(unidades[0])
    setUnidadDestino(unidades[1] || unidades[0])
    setResultado("")
  }

  const unidadesDisponibles = Object.keys(conversionesBase[categoriaActual])

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.title}</CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={categoriaActual} onValueChange={cambiarCategoria} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="longitud">{t.tabs.length}</TabsTrigger>
            <TabsTrigger value="peso">{t.tabs.weight}</TabsTrigger>
            <TabsTrigger value="temperatura">{t.tabs.temperature}</TabsTrigger>
            <TabsTrigger value="volumen">{t.tabs.volume}</TabsTrigger>
          </TabsList>

          <TabsContent value={categoriaActual} className="space-y-4">
            {/* Valor a convertir */}
            <div className="space-y-2">
              <Label htmlFor="valor">{t.inputs.value}</Label>
              <Input
                id="valor"
                type="number"
                placeholder={t.inputs.valuePlaceholder}
                value={valor}
                onChange={(e) => setValor(e.target.value)}
                onBlur={convertirUnidad}
              />
            </div>

            {/* Unidad origen */}
            <div className="space-y-2">
              <Label htmlFor="origen">{t.inputs.from}</Label>
              <Select value={unidadOrigen} onValueChange={setUnidadOrigen}>
                <SelectTrigger id="origen">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {unidadesDisponibles.map((clave) => (
                    <SelectItem key={clave} value={clave}>
                      {obtenerNombreUnidad(categoriaActual, clave)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Unidad destino */}
            <div className="space-y-2">
              <Label htmlFor="destino">{t.inputs.to}</Label>
              <Select value={unidadDestino} onValueChange={setUnidadDestino}>
                <SelectTrigger id="destino">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {unidadesDisponibles.map((clave) => (
                    <SelectItem key={clave} value={clave}>
                      {obtenerNombreUnidad(categoriaActual, clave)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Resultado */}
            {resultado && (
              <div className="rounded-lg bg-primary/10 p-6 text-center animate-fade-in">
                <p className="text-sm text-muted-foreground">{t.results.result}</p>
                <p className="text-4xl font-bold text-primary">{resultado}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {obtenerNombreUnidad(categoriaActual, unidadDestino)}
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
