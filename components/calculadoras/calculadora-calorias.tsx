"use client"

/**
 * Calculadora de Calorías
 * Calcula el requerimiento calórico diario según TMB y nivel de actividad
 */

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import type { Dictionary } from "@/types/dictionary"

interface Props {
  dictionary?: Dictionary
}

type Objetivo = "mantener" | "perder" | "ganar"

export function CalculadoraCalorias({ dictionary }: Props) {
  const [sexo, setSexo] = useState<"hombre" | "mujer">("hombre")
  const [edad, setEdad] = useState("")
  const [peso, setPeso] = useState("")
  const [altura, setAltura] = useState("")
  const [actividad, setActividad] = useState("sedentario")
  const [objetivo, setObjetivo] = useState<Objetivo>("mantener")
  const [resultado, setResultado] = useState<{
    tmb: number
    calorias: number
    proteinas: number
    carbohidratos: number
    grasas: number
  } | null>(null)

  const t = dictionary?.caloriesCalculator || {
    title: "Calculadora de Calorías",
    description: "Calcula tu requerimiento calórico diario y macronutrientes",
    inputs: {
      gender: "Sexo",
      male: "Hombre",
      female: "Mujer",
      age: "Edad (años)",
      agePlaceholder: "Ej: 30",
      weight: "Peso (kg)",
      weightPlaceholder: "Ej: 70",
      height: "Altura (cm)",
      heightPlaceholder: "Ej: 170",
      activityLevel: "Nivel de actividad",
      goal: "Objetivo"
    },
    activityLevels: {
      sedentary: "Sedentario (poco o ningún ejercicio)",
      light: "Actividad ligera (1-3 días/semana)",
      moderate: "Actividad moderada (3-5 días/semana)",
      active: "Muy activo (6-7 días/semana)",
      extreme: "Extremadamente activo (atleta)"
    },
    goals: {
      maintain: "Mantener peso",
      lose: "Perder peso (-0.5 kg/semana)",
      gain: "Ganar peso (+0.5 kg/semana)"
    },
    buttons: {
      calculate: "Calcular Calorías"
    },
    results: {
      dailyCalories: "Calorías diarias recomendadas:",
      kcalPerDay: "kcal/día",
      bmr: "Tu TMB (Tasa Metabólica Basal):",
      kcal: "kcal",
      macronutrients: "Distribución de macronutrientes:",
      proteins: "Proteínas:",
      carbs: "Carbohidratos:",
      fats: "Grasas:"
    },
    disclaimer: "* Estos valores son aproximados. Consulta con un nutricionista para un plan personalizado."
  }

  // Niveles de actividad
  const nivelesActividad: Record<string, { factor: number }> = {
    sedentario: { factor: 1.2 },
    ligero: { factor: 1.375 },
    moderado: { factor: 1.55 },
    activo: { factor: 1.725 },
    extremo: { factor: 1.9 },
  }

  const calcular = () => {
    const edadNum = Number.parseInt(edad)
    const pesoNum = Number.parseFloat(peso)
    const alturaNum = Number.parseFloat(altura)

    if (isNaN(edadNum) || isNaN(pesoNum) || isNaN(alturaNum)) return

    // Calcular TMB (Tasa Metabólica Basal) usando fórmula Mifflin-St Jeor
    let tmb = 0
    if (sexo === "hombre") {
      tmb = 10 * pesoNum + 6.25 * alturaNum - 5 * edadNum + 5
    } else {
      tmb = 10 * pesoNum + 6.25 * alturaNum - 5 * edadNum - 161
    }

    // Aplicar factor de actividad
    let calorias = tmb * nivelesActividad[actividad].factor

    // Ajustar según objetivo
    if (objetivo === "perder") {
      calorias -= 500 // Déficit de 500 calorías
    } else if (objetivo === "ganar") {
      calorias += 500 // Superávit de 500 calorías
    }

    // Calcular macronutrientes (aproximados)
    const proteinas = (pesoNum * 2).toFixed(0) // 2g por kg de peso
    const grasas = ((calorias * 0.25) / 9).toFixed(0) // 25% de calorías
    const carbohidratos = ((calorias - Number.parseFloat(proteinas) * 4 - Number.parseFloat(grasas) * 9) / 4).toFixed(0)

    setResultado({
      tmb: Math.round(tmb),
      calorias: Math.round(calorias),
      proteinas: Number.parseInt(proteinas),
      carbohidratos: Number.parseInt(carbohidratos),
      grasas: Number.parseInt(grasas),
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
          {/* Sexo */}
          <div className="space-y-2">
            <Label>{t.inputs.gender}</Label>
            <RadioGroup value={sexo} onValueChange={(v) => setSexo(v as "hombre" | "mujer")}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="hombre" id="hombre" />
                <Label htmlFor="hombre" className="font-normal cursor-pointer">
                  {t.inputs.male}
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="mujer" id="mujer" />
                <Label htmlFor="mujer" className="font-normal cursor-pointer">
                  {t.inputs.female}
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Edad */}
          <div className="space-y-2">
            <Label htmlFor="edad">{t.inputs.age}</Label>
            <Input
              id="edad"
              type="number"
              placeholder={t.inputs.agePlaceholder}
              value={edad}
              onChange={(e) => setEdad(e.target.value)}
            />
          </div>

          {/* Peso */}
          <div className="space-y-2">
            <Label htmlFor="peso">{t.inputs.weight}</Label>
            <Input
              id="peso"
              type="number"
              placeholder={t.inputs.weightPlaceholder}
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
            />
          </div>

          {/* Altura */}
          <div className="space-y-2">
            <Label htmlFor="altura">{t.inputs.height}</Label>
            <Input
              id="altura"
              type="number"
              placeholder={t.inputs.heightPlaceholder}
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
            />
          </div>

          {/* Nivel de actividad */}
          <div className="space-y-2">
            <Label htmlFor="actividad">{t.inputs.activityLevel}</Label>
            <Select value={actividad} onValueChange={setActividad}>
              <SelectTrigger id="actividad">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sedentario">{t.activityLevels.sedentary}</SelectItem>
                <SelectItem value="ligero">{t.activityLevels.light}</SelectItem>
                <SelectItem value="moderado">{t.activityLevels.moderate}</SelectItem>
                <SelectItem value="activo">{t.activityLevels.active}</SelectItem>
                <SelectItem value="extremo">{t.activityLevels.extreme}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Objetivo */}
          <div className="space-y-2">
            <Label htmlFor="objetivo">{t.inputs.goal}</Label>
            <Select value={objetivo} onValueChange={(v) => setObjetivo(v as Objetivo)}>
              <SelectTrigger id="objetivo">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mantener">{t.goals.maintain}</SelectItem>
                <SelectItem value="perder">{t.goals.lose}</SelectItem>
                <SelectItem value="ganar">{t.goals.gain}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={calcular} className="w-full">
            {t.buttons.calculate}
          </Button>
        </div>

        {/* Resultado */}
        {resultado && (
          <div className="space-y-4 animate-fade-in">
            {/* Calorías diarias */}
            <div className="rounded-lg bg-primary/10 p-6 text-center">
              <p className="text-sm text-muted-foreground">{t.results.dailyCalories}</p>
              <p className="text-5xl font-bold text-primary">{resultado.calorias}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t.results.kcalPerDay}</p>
            </div>

            {/* TMB */}
            <div className="rounded-lg bg-muted/50 p-4">
              <p className="text-sm text-muted-foreground">{t.results.bmr}</p>
              <p className="text-2xl font-bold">{resultado.tmb} {t.results.kcal}</p>
            </div>

            {/* Macronutrientes */}
            <div className="rounded-lg bg-muted/50 p-4">
              <p className="mb-3 text-sm font-semibold">{t.results.macronutrients}</p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">{t.results.proteins}</span>
                  <span className="font-semibold">{resultado.proteinas}g</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t.results.carbs}</span>
                  <span className="font-semibold">{resultado.carbohidratos}g</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{t.results.fats}</span>
                  <span className="font-semibold">{resultado.grasas}g</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Nota */}
        <p className="text-xs text-muted-foreground">
          {t.disclaimer}
        </p>
      </CardContent>
    </Card>
  )
}
