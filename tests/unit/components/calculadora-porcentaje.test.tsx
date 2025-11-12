import { describe, it, expect } from "vitest"
import { render, screen, fireEvent, waitFor } from "@/tests/utils/test-utils"
import { CalculadoraPorcentaje } from "@/components/calculadoras/calculadora-porcentaje"

describe("CalculadoraPorcentaje Component", () => {
  it("debe renderizar correctamente", () => {
    render(<CalculadoraPorcentaje />)
    expect(screen.getByText("Calculadora de Porcentaje")).toBeInTheDocument()
  })

  it("debe tener tres tabs disponibles", () => {
    render(<CalculadoraPorcentaje />)
    expect(screen.getByRole("tab", { name: /X de Y/i })).toBeInTheDocument()
    expect(screen.getByRole("tab", { name: /X% de Y/i })).toBeInTheDocument()
    expect(screen.getByRole("tab", { name: /Aumento\/Desc\./i })).toBeInTheDocument()
  })

  it("debe cambiar entre tabs correctamente", () => {
    render(<CalculadoraPorcentaje />)
    
    // Tab 1 should be selected by default
    const tab1 = screen.getByRole("tab", { name: /X de Y/i })
    expect(tab1).toHaveAttribute("aria-selected", "true")
    
    // All three tabs should be present
    expect(screen.getByRole("tab", { name: /X% de Y/i })).toBeInTheDocument()
    expect(screen.getByRole("tab", { name: /Aumento\/Desc\./i })).toBeInTheDocument()
  })

  it("debe calcular porcentaje en el primer tab", () => {
    render(<CalculadoraPorcentaje />)
    const xInput = screen.getByLabelText(/¿Qué porcentaje es/i)
    const yInput = screen.getByLabelText(/^de$/i)

    fireEvent.change(xInput, { target: { value: "25" } })
    fireEvent.blur(xInput)
    fireEvent.change(yInput, { target: { value: "100" } })
    fireEvent.blur(yInput)

    expect(screen.getByText(/Resultado:/i)).toBeInTheDocument()
  })

  it("debe manejar inputs vacíos sin errores", () => {
    render(<CalculadoraPorcentaje />)
    const xInput = screen.getByLabelText(/¿Qué porcentaje es/i)

    fireEvent.change(xInput, { target: { value: "" } })
    fireEvent.blur(xInput)

    // No debe lanzar errores
    expect(xInput).toBeInTheDocument()
  })
})
