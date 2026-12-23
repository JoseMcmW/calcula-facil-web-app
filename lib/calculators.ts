import {
  Calculator,
  Clock,
  DollarSign,
  Heart,
  Percent,
  PieChart,
  Scale,
  Thermometer,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react"
import type { Dictionary } from "@/types/dictionary"

/** Clave de un texto dentro de dictionary.calculators */
type CalculatorTextKey = keyof Dictionary["calculators"]

interface CalculatorDefinition {
  slug: string
  titleKey: CalculatorTextKey
  descriptionKey: CalculatorTextKey
  icon: LucideIcon
  category: "mathematics" | "health" | "finance" | "conversions" | "utilities"
  isAIPowered?: boolean
}

/**
 * Registro único de calculadoras: lo usan la portada, el listado,
 * la página de cada calculadora y el sitemap.
 */
export const CALCULATORS = [
  {
    slug: "porcentaje",
    titleKey: "percentage",
    descriptionKey: "percentageDescription",
    icon: Percent,
    category: "mathematics",
  },
  {
    slug: "imc",
    titleKey: "bmi",
    descriptionKey: "bmiDescription",
    icon: Heart,
    category: "health",
  },
  {
    slug: "interes-compuesto",
    titleKey: "compoundInterest",
    descriptionKey: "compoundInterestDescription",
    icon: TrendingUp,
    category: "finance",
  },
  {
    slug: "conversor-divisas",
    titleKey: "currencyConverter",
    descriptionKey: "currencyConverterDescription",
    icon: DollarSign,
    category: "finance",
  },
  {
    slug: "cientifica",
    titleKey: "scientific",
    descriptionKey: "scientificDescription",
    icon: Calculator,
    category: "mathematics",
  },
  {
    slug: "conversor-unidades",
    titleKey: "unitConverter",
    descriptionKey: "unitConverterDescription",
    icon: Scale,
    category: "conversions",
  },
  {
    slug: "edad",
    titleKey: "age",
    descriptionKey: "ageDescription",
    icon: Clock,
    category: "utilities",
  },
  {
    slug: "calorias",
    titleKey: "calories",
    descriptionKey: "caloriesDescription",
    icon: Thermometer,
    category: "health",
  },
  {
    slug: "propina",
    titleKey: "tip",
    descriptionKey: "tipDescription",
    icon: DollarSign,
    category: "utilities",
  },
  {
    slug: "velocidad",
    titleKey: "speed",
    descriptionKey: "speedDescription",
    icon: Zap,
    category: "conversions",
  },
  {
    slug: "prestamo",
    titleKey: "loan",
    descriptionKey: "loanDescription",
    icon: PieChart,
    category: "finance",
  },
  {
    slug: "divisor-de-cuenta",
    titleKey: "billSplitter",
    descriptionKey: "billSplitterDescription",
    icon: DollarSign,
    category: "utilities",
    isAIPowered: true,
  },
] as const satisfies readonly CalculatorDefinition[]

export type CalculatorSlug = (typeof CALCULATORS)[number]["slug"]

export function findCalculator(slug: string) {
  return CALCULATORS.find((calculator) => calculator.slug === slug)
}

/** Enlace a una calculadora con su nombre ya traducido */
export interface CalculatorLink {
  slug: CalculatorSlug
  name: string
}

export function calculatorLinks(names: Dictionary["calculators"]): CalculatorLink[] {
  return CALCULATORS.map(({ slug, titleKey }) => ({ slug, name: names[titleKey] }))
}
