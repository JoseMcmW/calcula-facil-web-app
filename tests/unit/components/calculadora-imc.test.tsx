import { describe, it, expect } from "vitest"
import { render, screen, fireEvent } from "@/tests/utils/test-utils"
import { CalculadoraIMC } from "@/components/calculadoras/calculadora-imc"

describe("CalculadoraIMC Component", () => {
  it("debe renderizar correctamente", () => {
    render(<CalculadoraIMC />)
    expect(screen.getByText("Calculadora de IMC")).toBeInTheDocument()
    expect(screen.getByLabelText(/Peso \(kg\)/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Altura \(cm\)/i)).toBeInTheDocument()
  })

  it("debe tener inputs vacíos inicialmente", () => {
    render(<CalculadoraIMC />)
    const pesoInput = screen.getByLabelText(/Peso \(kg\)/i) as HTMLInputElement
    const alturaInput = screen.getByLabelText(/Altura \(cm\)/i) as HTMLInputElement

    expect(pesoInput.value).toBe("")
    expect(alturaInput.value).toBe("")
  })

  it("debe actualizar los inputs cuando el usuario escribe", () => {
    render(<CalculadoraIMC />)
    const pesoInput = screen.getByLabelText(/Peso \(kg\)/i) as HTMLInputElement
    const alturaInput = screen.getByLabelText(/Altura \(cm\)/i) as HTMLInputElement

    fireEvent.change(pesoInput, { target: { value: "70" } })
    fireEvent.change(alturaInput, { target: { value: "170" } })

    expect(pesoInput.value).toBe("70")
    expect(alturaInput.value).toBe("170")
  })

  it("debe mostrar resultado después de calcular", () => {
    render(<CalculadoraIMC />)
    const pesoInput = screen.getByLabelText(/Peso \(kg\)/i)
    const alturaInput = screen.getByLabelText(/Altura \(cm\)/i)
    const calcularButton = screen.getByRole("button", { name: /Calcular IMC/i })

    fireEvent.change(pesoInput, { target: { value: "70" } })
    fireEvent.change(alturaInput, { target: { value: "170" } })
    fireEvent.click(calcularButton)

    expect(screen.getByText(/Tu IMC es:/i)).toBeInTheDocument()
  })

  it("debe limpiar los campos al hacer clic en Limpiar", () => {
    render(<CalculadoraIMC />)
    const pesoInput = screen.getByLabelText(/Peso \(kg\)/i) as HTMLInputElement
    const alturaInput = screen.getByLabelText(/Altura \(cm\)/i) as HTMLInputElement
    const calcularButton = screen.getByRole("button", { name: /Calcular IMC/i })
    const limpiarButton = screen.getByRole("button", { name: /Limpiar/i })

    fireEvent.change(pesoInput, { target: { value: "70" } })
    fireEvent.change(alturaInput, { target: { value: "170" } })
    fireEvent.click(calcularButton)
    fireEvent.click(limpiarButton)

    expect(pesoInput.value).toBe("")
    expect(alturaInput.value).toBe("")
  })

  it("debe mostrar tabla de referencia después del cálculo", () => {
    render(<CalculadoraIMC />)
    const pesoInput = screen.getByLabelText(/Peso \(kg\)/i)
    const alturaInput = screen.getByLabelText(/Altura \(cm\)/i)
    const calcularButton = screen.getByRole("button", { name: /Calcular IMC/i })

    fireEvent.change(pesoInput, { target: { value: "70" } })
    fireEvent.change(alturaInput, { target: { value: "170" } })
    fireEvent.click(calcularButton)

    expect(screen.getByText(/Tabla de referencia:/i)).toBeInTheDocument()
    expect(screen.getAllByText(/Bajo peso/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Peso normal/i).length).toBeGreaterThan(0)
  })
})
