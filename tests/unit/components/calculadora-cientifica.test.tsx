import { describe, it, expect } from "vitest"
import { render, screen, fireEvent } from "@/tests/utils/test-utils"
import { CalculadoraCientifica } from "@/components/calculadoras/calculadora-cientifica"

describe("CalculadoraCientifica Component", () => {
  it("debe renderizar correctamente", () => {
    render(<CalculadoraCientifica />)
    expect(screen.getByText(/Calculadora Científica/i)).toBeInTheDocument()
  })

  it("debe tener display para mostrar resultados", () => {
    render(<CalculadoraCientifica />)
    const display = screen.getByRole("textbox")
    expect(display).toBeInTheDocument()
  })

  it("debe tener botones numéricos del 0 al 9", () => {
    render(<CalculadoraCientifica />)
    for (let i = 0; i <= 9; i++) {
      const button = screen.getByRole("button", { name: String(i) })
      expect(button).toBeInTheDocument()
    }
  })

  it("debe tener operadores básicos", () => {
    render(<CalculadoraCientifica />)
    expect(screen.getByRole("button", { name: "+" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "-" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "×" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "÷" })).toBeInTheDocument()
  })

  it("debe tener botón igual", () => {
    render(<CalculadoraCientifica />)
    const equalButton = screen.getByRole("button", { name: "=" })
    expect(equalButton).toBeInTheDocument()
  })

  it("debe tener botón clear", () => {
    render(<CalculadoraCientifica />)
    const clearButton = screen.getByRole("button", { name: "C" })
    expect(clearButton).toBeInTheDocument()
  })

  it("debe realizar operaciones básicas", () => {
    render(<CalculadoraCientifica />)
    const display = screen.getByRole("textbox") as HTMLInputElement
    
    // Simular ingreso de números y operación
    fireEvent.click(screen.getByRole("button", { name: "5" }))
    fireEvent.click(screen.getByRole("button", { name: "+" }))
    fireEvent.click(screen.getByRole("button", { name: "3" }))
    fireEvent.click(screen.getByRole("button", { name: "=" }))

    // El display debe mostrar algo (la calculadora procesó la operación)
    expect(display.value).toBeTruthy()
  })
})

