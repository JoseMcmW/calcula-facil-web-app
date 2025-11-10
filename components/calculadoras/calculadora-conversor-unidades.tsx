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

// Definición de conversiones
const conversiones = {
  longitud: {
    metros: { factor: 1, nombre: "Metros" },
    kilometros: { factor: 0.001, nombre: "Kilómetros" },
    centimetros: { factor: 100, nombre: "Centímetros" },
    milimetros: { factor: 1000, nombre: "Milímetros" },
    millas: { factor: 0.000621371, nombre: "Millas" },
    pies: { factor: 3.28084, nombre: "Pies" },
    pulgadas: { factor: 39.3701, nombre: "Pulgadas" },
  },
  peso: {
    kilogramos: { factor: 1, nombre: "Kilogramos" },
    gramos: { factor: 1000, nombre: "Gramos" },
    miligramos: { factor: 1000000, nombre: "Miligramos" },
    toneladas: { factor: 0.001, nombre: "Toneladas" },
    libras: { factor: 2.20462, nombre: "Libras" },
    onzas: { factor: 35.274, nombre: "Onzas" },
  },
  temperatura: {
    celsius: { nombre: "Celsius (°C)" },
    fahrenheit: { nombre: "Fahrenheit (°F)" },
    kelvin: { nombre: "Kelvin (K)" },
  },
  volumen: {
    litros: { factor: 1, nombre: "Litros" },
    mililitros: { factor: 1000, nombre: "Mililitros" },
    galones: { factor: 0.264172, nombre: "Galones" },
    metros_cubicos: { factor: 0.001, nombre: "Metros cúbicos" },
    onzas_fluidas: { factor: 33.814, nombre: "Onzas fluidas" },
  },
}

export function CalculadoraConversorUnidades() {
  const [valor, setValor] = useState("")
  const [resultado, setResultado] = useState("")
  const [categoriaActual, setCategoriaActual] = useState<keyof typeof conversiones>("longitud")
  const [unidadOrigen, setUnidadOrigen] = useState("metros")
  const [unidadDestino, setUnidadDestino] = useState("kilometros")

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
      const categoria = conversiones[categoriaActual] as Record<string, { factor: number; nombre: string }>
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
    const cat = categoria as keyof typeof conversiones
    setCategoriaActual(cat)
    const unidades = Object.keys(conversiones[cat])
    setUnidadOrigen(unidades[0])
    setUnidadDestino(unidades[1] || unidades[0])
    setResultado("")
  }

  const unidadesDisponibles = Object.entries(conversiones[categoriaActual])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Conversor de Unidades</CardTitle>
        <CardDescription>Convierte entre diferentes unidades de medida</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={categoriaActual} onValueChange={cambiarCategoria} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="longitud">Longitud</TabsTrigger>
            <TabsTrigger value="peso">Peso</TabsTrigger>
            <TabsTrigger value="temperatura">Temp.</TabsTrigger>
            <TabsTrigger value="volumen">Volumen</TabsTrigger>
          </TabsList>

          <TabsContent value={categoriaActual} className="space-y-4">
            {/* Valor a convertir */}
            <div className="space-y-2">
              <Label htmlFor="valor">Valor</Label>
              <Input
                id="valor"
                type="number"
                placeholder="Ingresa el valor"
                value={valor}
                onChange={(e) => setValor(e.target.value)}
                onBlur={convertirUnidad}
              />
            </div>

            {/* Unidad origen */}
            <div className="space-y-2">
              <Label htmlFor="origen">De</Label>
              <Select value={unidadOrigen} onValueChange={setUnidadOrigen}>
                <SelectTrigger id="origen">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {unidadesDisponibles.map(([clave, info]) => (
                    <SelectItem key={clave} value={clave}>
                      {info.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Unidad destino */}
            <div className="space-y-2">
              <Label htmlFor="destino">A</Label>
              <Select value={unidadDestino} onValueChange={setUnidadDestino}>
                <SelectTrigger id="destino">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {unidadesDisponibles.map(([clave, info]) => (
                    <SelectItem key={clave} value={clave}>
                      {info.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Resultado */}
            {resultado && (
              <div className="rounded-lg bg-primary/10 p-6 text-center animate-fade-in">
                <p className="text-sm text-muted-foreground">Resultado:</p>
                <p className="text-4xl font-bold text-primary">{resultado}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {
                    conversiones[categoriaActual][unidadDestino as keyof (typeof conversiones)[typeof categoriaActual]]
                      .nombre
                  }
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
