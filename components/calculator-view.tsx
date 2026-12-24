"use client"

import dynamic from "next/dynamic"
import type { ComponentType } from "react"
import type { CalculatorSlug } from "@/lib/calculators"
import type { Dictionary } from "@/types/dictionary"

// Carga diferida: cada página descarga solo el código de su calculadora.
// Tiene que ser un componente de cliente para que Next divida los paquetes.
const COMPONENTS: Record<CalculatorSlug, ComponentType<{ dictionary: Dictionary }>> = {
  "porcentaje": dynamic(() => import("./calculadoras/calculadora-porcentaje").then((m) => m.CalculadoraPorcentaje)),
  "imc": dynamic(() => import("./calculadoras/calculadora-imc").then((m) => m.CalculadoraIMC)),
  "interes-compuesto": dynamic(() => import("./calculadoras/calculadora-interes-compuesto").then((m) => m.CalculadoraInteresCompuesto)),
  "conversor-divisas": dynamic(() => import("./calculadoras/calculadora-conversor-divisas").then((m) => m.CalculadoraConversorDivisas)),
  "cientifica": dynamic(() => import("./calculadoras/calculadora-cientifica").then((m) => m.CalculadoraCientifica)),
  "conversor-unidades": dynamic(() => import("./calculadoras/calculadora-conversor-unidades").then((m) => m.CalculadoraConversorUnidades)),
  "edad": dynamic(() => import("./calculadoras/calculadora-edad").then((m) => m.CalculadoraEdad)),
  "calorias": dynamic(() => import("./calculadoras/calculadora-calorias").then((m) => m.CalculadoraCalorias)),
  "propina": dynamic(() => import("./calculadoras/calculadora-propina").then((m) => m.CalculadoraPropina)),
  "velocidad": dynamic(() => import("./calculadoras/calculadora-velocidad").then((m) => m.CalculadoraVelocidad)),
  "prestamo": dynamic(() => import("./calculadoras/calculadora-prestamo").then((m) => m.CalculadoraPrestamo)),
  "divisor-de-cuenta": dynamic(() => import("./calculadoras/calculadora-divisor-cuenta").then((m) => m.CalculadoraDivisorCuenta)),
}

export function CalculatorView({ slug, dictionary }: { slug: CalculatorSlug; dictionary: Dictionary }) {
  const Calculator = COMPONENTS[slug]
  return <Calculator dictionary={dictionary} />
}
