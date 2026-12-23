/** Cálculos puros de las calculadoras, sin dependencias de React */

export type BmiCategory = "underweight" | "normal" | "overweight" | "obese"

export function bmi(weightKg: number, heightCm: number): number {
  const meters = heightCm / 100
  return weightKg / (meters * meters)
}

export function bmiCategory(value: number): BmiCategory {
  if (value < 18.5) return "underweight"
  if (value < 25) return "normal"
  if (value < 30) return "overweight"
  return "obese"
}

/** M = C * (1 + r)^t, con el desglose año a año */
export function compoundInterest(capital: number, ratePercent: number, years: number) {
  const breakdown = Array.from({ length: years + 1 }, (_, year) => ({
    year,
    amount: capital * Math.pow(1 + ratePercent / 100, year),
  }))
  const total = breakdown[breakdown.length - 1].amount
  return { total, gain: total - capital, breakdown }
}

/** Préstamo de cuota fija y su tabla de amortización */
export function loan(amount: number, annualRatePercent: number, months: number) {
  const rate = annualRatePercent / 100 / 12
  // Sin intereses la fórmula general divide por cero
  const payment =
    rate === 0 ? amount / months : (amount * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1)

  let balance = amount
  const schedule = Array.from({ length: months }, (_, index) => {
    const interest = balance * rate
    const principal = payment - interest
    balance -= principal
    return { month: index + 1, payment, interest, principal, balance: Math.max(0, balance) }
  })

  const totalPaid = payment * months
  return { payment, totalPaid, totalInterest: totalPaid - amount, schedule }
}

export function tip(bill: number, tipPercent: number, people: number) {
  const amount = (bill * tipPercent) / 100
  const total = bill + amount
  return { tip: amount, total, perPerson: total / people, tipPerPerson: amount / people }
}

export const ACTIVITY_FACTORS = {
  sedentario: 1.2,
  ligero: 1.375,
  moderado: 1.55,
  activo: 1.725,
  extremo: 1.9,
} as const

const GOAL_ADJUSTMENT = { mantener: 0, perder: -500, ganar: 500 } as const

/** Calorías diarias según Mifflin-St Jeor */
export function dailyCalories(input: {
  sex: "hombre" | "mujer"
  age: number
  weightKg: number
  heightCm: number
  activity: keyof typeof ACTIVITY_FACTORS
  goal: keyof typeof GOAL_ADJUSTMENT
}) {
  const bmr = 10 * input.weightKg + 6.25 * input.heightCm - 5 * input.age + (input.sex === "hombre" ? 5 : -161)
  const calories = bmr * ACTIVITY_FACTORS[input.activity] + GOAL_ADJUSTMENT[input.goal]

  const protein = Math.round(input.weightKg * 2) // 2 g por kg
  const fat = Math.round((calories * 0.25) / 9) // 25 % de las calorías
  const carbs = Math.round((calories - protein * 4 - fat * 9) / 4)

  return { bmr: Math.round(bmr), calories: Math.round(calories), protein, fat, carbs }
}

export const percentOf = (part: number, whole: number) => (part / whole) * 100
export const percentageOfValue = (percent: number, value: number) => (percent / 100) * value
export const increaseBy = (value: number, percent: number) => value * (1 + percent / 100)
export const decreaseBy = (value: number, percent: number) => value * (1 - percent / 100)

/** Convierte entre unidades cuyo factor indica cuántas equivalen a la unidad base */
export const convertByFactor = (value: number, fromFactor: number, toFactor: number) =>
  (value / fromFactor) * toFactor

export type TemperatureUnit = "celsius" | "fahrenheit" | "kelvin"

export function convertTemperature(value: number, from: TemperatureUnit, to: TemperatureUnit): number {
  const celsius = from === "celsius" ? value : from === "fahrenheit" ? ((value - 32) * 5) / 9 : value - 273.15
  if (to === "celsius") return celsius
  return to === "fahrenheit" ? (celsius * 9) / 5 + 32 : celsius + 273.15
}

/** Metros por segundo que equivalen a una unidad de cada tipo */
export const SPEED_IN_MS = {
  "m/s": 1,
  "km/h": 0.277778,
  mph: 0.44704,
  "ft/s": 0.3048,
  nudos: 0.514444,
  mach: 343,
} as const

export type SpeedUnit = keyof typeof SPEED_IN_MS

export const convertSpeed = (value: number, from: SpeedUnit, to: SpeedUnit) =>
  (value * SPEED_IN_MS[from]) / SPEED_IN_MS[to]

const DAY_MS = 24 * 60 * 60 * 1000

/** Edad a partir de una fecha "AAAA-MM-DD", interpretada en hora local */
export function age(birthDate: string, now: Date = new Date()) {
  const [year, month, day] = birthDate.split("-").map(Number)
  const birth = new Date(year, month - 1, day)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

  // Cumplemés: si el mes no tiene ese día (31, 29 feb) se usa el último
  const monthsAfterBirth = (months: number) => {
    const lastDay = new Date(year, month - 1 + months + 1, 0).getDate()
    return new Date(year, month - 1 + months, Math.min(day, lastDay))
  }
  let totalMonths = (today.getFullYear() - year) * 12 + today.getMonth() - (month - 1)
  if (monthsAfterBirth(totalMonths) > today) totalMonths--

  let nextBirthday = new Date(today.getFullYear(), month - 1, day)
  if (nextBirthday < today) nextBirthday = new Date(today.getFullYear() + 1, month - 1, day)

  const elapsed = now.getTime() - birth.getTime()
  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
    days: Math.round((today.getTime() - monthsAfterBirth(totalMonths).getTime()) / DAY_MS),
    totalDays: Math.floor(elapsed / DAY_MS),
    totalHours: Math.floor(elapsed / (60 * 60 * 1000)),
    totalMinutes: Math.floor(elapsed / (60 * 1000)),
    daysToBirthday: Math.round((nextBirthday.getTime() - today.getTime()) / DAY_MS),
  }
}
