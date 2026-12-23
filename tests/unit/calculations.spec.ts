import { test, expect } from "@playwright/test"
import * as calc from "../../lib/calculations"
import { encodeShareData, decodeShareData } from "../../lib/bill-splitter/share"
import { getAvailableItems, getItemsForPerson, sumPrices } from "../../lib/bill-splitter/selectors"

test.describe("cálculos", () => {
  test("IMC y categorías en los límites", () => {
    expect(calc.bmi(70, 175)).toBeCloseTo(22.86, 2)
    expect([18.4, 18.5, 25, 30].map(calc.bmiCategory)).toEqual(["underweight", "normal", "overweight", "obese"])
  })

  test("interés compuesto", () => {
    const result = calc.compoundInterest(1000, 10, 2)
    expect(result.total).toBeCloseTo(1210)
    expect(result.gain).toBeCloseTo(210)
    expect(result.breakdown).toHaveLength(3)
  })

  test("préstamo: la tabla termina en cero", () => {
    const result = calc.loan(10000, 12, 36)
    expect(result.payment).toBeCloseTo(332.14, 2)
    expect(result.schedule.at(-1)!.balance).toBeCloseTo(0)
  })

  test("préstamo sin intereses", () => {
    const result = calc.loan(1200, 0, 12)
    expect(result.payment).toBe(100)
    expect(result.totalInterest).toBe(0)
  })

  test("propina y calorías", () => {
    expect(calc.tip(100, 15, 4)).toEqual({ tip: 15, total: 115, perPerson: 28.75, tipPerPerson: 3.75 })
    const result = calc.dailyCalories({
      sex: "hombre", age: 30, weightKg: 70, heightCm: 175, activity: "sedentario", goal: "mantener",
    })
    expect(result).toEqual({ bmr: 1649, calories: 1979, protein: 140, fat: 55, carbs: 231 })
  })

  test("porcentajes y conversiones", () => {
    expect(calc.percentOf(25, 200)).toBe(12.5)
    expect(calc.percentageOfValue(20, 50)).toBe(10)
    expect(calc.convertByFactor(1, 0.001, 1)).toBe(1000)
    expect(calc.convertTemperature(100, "celsius", "fahrenheit")).toBe(212)
    expect(calc.convertTemperature(273.15, "kelvin", "celsius")).toBe(0)
    expect(calc.convertSpeed(36, "km/h", "m/s")).toBeCloseTo(10, 3)
  })

  test("edad exacta, también el día del cumpleaños", () => {
    const now = new Date(2026, 4, 10, 12)
    expect(calc.age("2000-05-10", now)).toMatchObject({ years: 26, months: 0, days: 0, daysToBirthday: 0 })
    expect(calc.age("2000-05-11", now)).toMatchObject({ years: 25, months: 11, days: 29, daysToBirthday: 1 })
  })

  test("edad con nacimiento a fin de mes no da días negativos", () => {
    expect(calc.age("2000-01-31", new Date(2026, 2, 1))).toMatchObject({ years: 26, months: 1, days: 1 })
  })
})

test.describe("divisor de cuenta", () => {
  const items = [
    { id: "a", name: "Café ☕", price: 3, quantity: 1, isEdited: false },
    { id: "b", name: "Pan", price: 2, quantity: 1, isEdited: false },
  ]
  const assignments = [{ itemId: "a", personId: "p", assignedAt: "2026-01-01" as unknown as Date }]
  const people = [{ id: "p", name: "Iñaki", color: "#000", total: 0 }]

  test("items disponibles, por persona y suma", () => {
    expect(getAvailableItems({ items, assignments }).map((i) => i.id)).toEqual(["b"])
    expect(getItemsForPerson({ items, assignments }, "p").map((i) => i.id)).toEqual(["a"])
    expect(sumPrices(items)).toBe(5)
  })

  test("el enlace compartido admite cualquier carácter", () => {
    const data = { items, people, assignments }
    expect(decodeShareData(encodeShareData(data))).toEqual(data)
  })

  test("los enlaces antiguos en Latin-1 siguen abriendo", () => {
    const old = encodeURIComponent(btoa(JSON.stringify({ items: [], people, assignments: [] })))
    expect(decodeShareData(old).people[0].name).toBe("Iñaki")
  })
})
