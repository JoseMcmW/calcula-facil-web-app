import { describe, it, expect } from "vitest"
import { render, screen, fireEvent } from "@/tests/utils/test-utils"
import { CalculadoraConversorDivisas } from "@/components/calculadoras/calculadora-conversor-divisas"

describe("CalculadoraConversorDivisas Component", () => {
  it("debe renderizar correctamente", () => {
    render(<CalculadoraConversorDivisas />)
    expect(screen.getByText("Conversor de Divisas")).toBeInTheDocument()
  })

  it("debe tener input de cantidad", () => {
    render(<CalculadoraConversorDivisas />)
    const cantidadInput = screen.getByLabelText(/Cantidad/i)
    expect(cantidadInput).toBeInTheDocument()
    expect(cantidadInput).toHaveAttribute("type", "number")
  })

  it("debe tener selectores de moneda", () => {
    render(<CalculadoraConversorDivisas />)
    const deSelect = screen.getByLabelText(/^De$/i)
    const aSelect = screen.getByLabelText(/^A$/i)
    expect(deSelect).toBeInTheDocument()
    expect(aSelect).toBeInTheDocument()
  })

  it("debe tener botón de convertir", () => {
    render(<CalculadoraConversorDivisas />)
    const convertirButton = screen.getByRole("button", { name: /Convertir/i })
    expect(convertirButton).toBeInTheDocument()
  })

  it("debe tener botón de intercambio", () => {
    render(<CalculadoraConversorDivisas />)
    const intercambioButton = screen.getByRole("button", { name: /↕/i })
    expect(intercambioButton).toBeInTheDocument()
  })

  it("debe mostrar resultado después de convertir", () => {
    render(<CalculadoraConversorDivisas />)
    const cantidadInput = screen.getByLabelText(/Cantidad/i)
    const convertirButton = screen.getByRole("button", { name: /Convertir/i })

    fireEvent.change(cantidadInput, { target: { value: "100" } })
    fireEvent.click(convertirButton)

    // Debe mostrar el resultado
    expect(screen.getByText(/Resultado:/i)).toBeInTheDocument()
  })
})

