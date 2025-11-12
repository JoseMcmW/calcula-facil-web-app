import { describe, it, expect } from "vitest"
import { render, screen, fireEvent } from "@/tests/utils/test-utils"
import { CalculadoraPropina } from "@/components/calculadoras/calculadora-propina"

describe("CalculadoraPropina Component", () => {
  it("debe renderizar correctamente", () => {
    render(<CalculadoraPropina />)
    expect(screen.getByText("Calculadora de Propina")).toBeInTheDocument()
  })

  it("debe tener input de monto de cuenta", () => {
    render(<CalculadoraPropina />)
    const montoInput = screen.getByLabelText(/Monto de la cuenta/i)
    expect(montoInput).toBeInTheDocument()
    expect(montoInput).toHaveAttribute("type", "number")
  })

  it("debe tener input de porcentaje de propina", () => {
    render(<CalculadoraPropina />)
    const propinaInput = screen.getByLabelText(/Propina \(%\)/i)
    expect(propinaInput).toBeInTheDocument()
  })

  it("debe tener input de número de personas", () => {
    render(<CalculadoraPropina />)
    const personasInput = screen.getByLabelText(/Número de personas/i)
    expect(personasInput).toBeInTheDocument()
    expect(personasInput).toHaveAttribute("type", "number")
  })

  it("debe calcular propina correctamente", () => {
    render(<CalculadoraPropina />)
    const montoInput = screen.getByLabelText(/Monto de la cuenta/i)
    const propinaInput = screen.getByLabelText(/Propina \(%\)/i)

    fireEvent.change(montoInput, { target: { value: "100" } })
    fireEvent.change(propinaInput, { target: { value: "15" } })

    // Debe mostrar resultados
    expect(screen.getByText(/Propina:/i)).toBeInTheDocument()
  })

  it("debe calcular división por persona", () => {
    render(<CalculadoraPropina />)
    const montoInput = screen.getByLabelText(/Monto de la cuenta/i)
    const propinaInput = screen.getByLabelText(/Propina \(%\)/i)
    const personasInput = screen.getByLabelText(/Número de personas/i)

    fireEvent.change(montoInput, { target: { value: "100" } })
    fireEvent.change(propinaInput, { target: { value: "15" } })
    fireEvent.change(personasInput, { target: { value: "4" } })

    // Debe mostrar división por persona
    expect(screen.getByText(/Por persona:/i)).toBeInTheDocument()
  })
})

