import { describe, it, expect } from "vitest"
import { render, screen, fireEvent } from "@/tests/utils/test-utils"
import { CalculadoraInteresCompuesto } from "@/components/calculadoras/calculadora-interes-compuesto"

describe("CalculadoraInteresCompuesto Component", () => {
  it("debe renderizar correctamente", () => {
    render(<CalculadoraInteresCompuesto />)
    expect(screen.getByText(/Interés Compuesto/i)).toBeInTheDocument()
  })

  it("debe tener input de capital inicial", () => {
    render(<CalculadoraInteresCompuesto />)
    const capitalInput = screen.getByLabelText(/Capital inicial|Inversión inicial/i)
    expect(capitalInput).toBeInTheDocument()
    expect(capitalInput).toHaveAttribute("type", "number")
  })

  it("debe tener input de tasa de interés", () => {
    render(<CalculadoraInteresCompuesto />)
    const tasaInput = screen.getByLabelText(/Tasa de interés|Interés anual/i)
    expect(tasaInput).toBeInTheDocument()
  })

  it("debe tener input de tiempo", () => {
    render(<CalculadoraInteresCompuesto />)
    const tiempoInput = screen.getByLabelText(/Tiempo|Años|Período/i)
    expect(tiempoInput).toBeInTheDocument()
  })

  it("debe tener botón de calcular", () => {
    render(<CalculadoraInteresCompuesto />)
    const calcularButton = screen.getByRole("button", { name: /Calcular/i })
    expect(calcularButton).toBeInTheDocument()
  })

  it("debe tener botón de limpiar", () => {
    render(<CalculadoraInteresCompuesto />)
    const limpiarButton = screen.getByRole("button", { name: /Limpiar/i })
    expect(limpiarButton).toBeInTheDocument()
  })

  it("debe mostrar resultado después de calcular", () => {
    render(<CalculadoraInteresCompuesto />)
    const capitalInput = screen.getByLabelText(/Capital inicial|Inversión inicial/i)
    const tasaInput = screen.getByLabelText(/Tasa de interés|Interés anual/i)
    const tiempoInput = screen.getByLabelText(/Tiempo|Años|Período/i)
    const calcularButton = screen.getByRole("button", { name: /Calcular/i })

    fireEvent.change(capitalInput, { target: { value: "1000" } })
    fireEvent.change(tasaInput, { target: { value: "5" } })
    fireEvent.change(tiempoInput, { target: { value: "10" } })
    fireEvent.click(calcularButton)

    // Debe mostrar el resultado
    expect(screen.getByText(/Monto final|Total acumulado|Valor futuro/i)).toBeInTheDocument()
  })
})

