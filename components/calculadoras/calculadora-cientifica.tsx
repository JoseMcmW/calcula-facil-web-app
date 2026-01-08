"use client"

/**
 * Calculadora Científica
 * Operaciones matemáticas avanzadas: trigonometría, logaritmos, potencias
 */

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { Dictionary } from "@/types/dictionary"

interface Props {
  dictionary?: Dictionary
}

export function CalculadoraCientifica({ dictionary }: Props) {
  const t = dictionary?.scientific || {
    title: "Calculadora Científica",
    description: "Funciones trigonométricas, logarítmicas y más"
  }
  const [display, setDisplay] = useState("0")
  const [memoria, setMemoria] = useState<number | null>(null)
  const [operacionAnterior, setOperacionAnterior] = useState<string | null>(null)
  const [esperandoNuevoNumero, setEsperandoNuevoNumero] = useState(false)

  // Agregar dígito o punto decimal
  const agregarDigito = (digito: string) => {
    if (esperandoNuevoNumero) {
      setDisplay(digito)
      setEsperandoNuevoNumero(false)
    } else {
      setDisplay(display === "0" ? digito : display + digito)
    }
  }

  // Limpiar display
  const limpiar = () => {
    setDisplay("0")
    setMemoria(null)
    setOperacionAnterior(null)
    setEsperandoNuevoNumero(false)
  }

  // Operaciones básicas
  const ejecutarOperacion = (operacion: string) => {
    const valorActual = Number.parseFloat(display)

    if (memoria === null) {
      setMemoria(valorActual)
    } else if (operacionAnterior) {
      const resultado = calcularResultado(memoria, valorActual, operacionAnterior)
      setDisplay(String(resultado))
      setMemoria(resultado)
    }

    setOperacionAnterior(operacion)
    setEsperandoNuevoNumero(true)
  }

  // Calcular resultado de operación básica
  const calcularResultado = (num1: number, num2: number, op: string): number => {
    switch (op) {
      case "+":
        return num1 + num2
      case "-":
        return num1 - num2
      case "×":
        return num1 * num2
      case "÷":
        return num2 !== 0 ? num1 / num2 : 0
      default:
        return num2
    }
  }

  // Calcular igual
  const calcularIgual = () => {
    if (memoria !== null && operacionAnterior) {
      const valorActual = Number.parseFloat(display)
      const resultado = calcularResultado(memoria, valorActual, operacionAnterior)
      setDisplay(String(resultado))
      setMemoria(null)
      setOperacionAnterior(null)
      setEsperandoNuevoNumero(true)
    }
  }

  // Funciones científicas
  const funcionCientifica = (funcion: string) => {
    const valor = Number.parseFloat(display)
    let resultado = 0

    switch (funcion) {
      case "sin":
        resultado = Math.sin((valor * Math.PI) / 180)
        break
      case "cos":
        resultado = Math.cos((valor * Math.PI) / 180)
        break
      case "tan":
        resultado = Math.tan((valor * Math.PI) / 180)
        break
      case "log":
        resultado = Math.log10(valor)
        break
      case "ln":
        resultado = Math.log(valor)
        break
      case "√":
        resultado = Math.sqrt(valor)
        break
      case "x²":
        resultado = valor * valor
        break
      case "x³":
        resultado = valor ** 3
        break
      case "1/x":
        resultado = valor !== 0 ? 1 / valor : 0
        break
      case "π":
        resultado = Math.PI
        break
      case "e":
        resultado = Math.E
        break
      default:
        resultado = valor
    }

    setDisplay(String(resultado))
    setEsperandoNuevoNumero(true)
  }

  // Cambiar signo
  const cambiarSigno = () => {
    const valor = Number.parseFloat(display)
    setDisplay(String(-valor))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.title}</CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Display */}
        <div className="rounded-lg bg-muted p-4">
          <Input
            value={display}
            readOnly
            className="border-none text-right text-3xl font-mono bg-transparent focus-visible:ring-0"
          />
        </div>

        {/* Funciones científicas */}
        <div className="grid grid-cols-5 gap-2">
          <Button variant="secondary" onClick={() => funcionCientifica("sin")}>
            sin
          </Button>
          <Button variant="secondary" onClick={() => funcionCientifica("cos")}>
            cos
          </Button>
          <Button variant="secondary" onClick={() => funcionCientifica("tan")}>
            tan
          </Button>
          <Button variant="secondary" onClick={() => funcionCientifica("log")}>
            log
          </Button>
          <Button variant="secondary" onClick={() => funcionCientifica("ln")}>
            ln
          </Button>
          <Button variant="secondary" onClick={() => funcionCientifica("√")}>
            √
          </Button>
          <Button variant="secondary" onClick={() => funcionCientifica("x²")}>
            x²
          </Button>
          <Button variant="secondary" onClick={() => funcionCientifica("x³")}>
            x³
          </Button>
          <Button variant="secondary" onClick={() => funcionCientifica("1/x")}>
            1/x
          </Button>
          <Button variant="secondary" onClick={() => funcionCientifica("π")}>
            π
          </Button>
        </div>

        {/* Teclado numérico */}
        <div className="grid grid-cols-4 gap-2">
          <Button variant="outline" onClick={limpiar}>
            C
          </Button>
          <Button variant="outline" onClick={cambiarSigno}>
            +/-
          </Button>
          <Button variant="outline" onClick={() => agregarDigito(".")}>
            .
          </Button>
          <Button variant="default" onClick={() => ejecutarOperacion("÷")}>
            ÷
          </Button>

          <Button variant="outline" onClick={() => agregarDigito("7")}>
            7
          </Button>
          <Button variant="outline" onClick={() => agregarDigito("8")}>
            8
          </Button>
          <Button variant="outline" onClick={() => agregarDigito("9")}>
            9
          </Button>
          <Button variant="default" onClick={() => ejecutarOperacion("×")}>
            ×
          </Button>

          <Button variant="outline" onClick={() => agregarDigito("4")}>
            4
          </Button>
          <Button variant="outline" onClick={() => agregarDigito("5")}>
            5
          </Button>
          <Button variant="outline" onClick={() => agregarDigito("6")}>
            6
          </Button>
          <Button variant="default" onClick={() => ejecutarOperacion("-")}>
            -
          </Button>

          <Button variant="outline" onClick={() => agregarDigito("1")}>
            1
          </Button>
          <Button variant="outline" onClick={() => agregarDigito("2")}>
            2
          </Button>
          <Button variant="outline" onClick={() => agregarDigito("3")}>
            3
          </Button>
          <Button variant="default" onClick={() => ejecutarOperacion("+")}>
            +
          </Button>

          <Button variant="outline" onClick={() => agregarDigito("0")} className="col-span-2">
            0
          </Button>
          <Button variant="default" onClick={calcularIgual} className="col-span-2">
            =
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
