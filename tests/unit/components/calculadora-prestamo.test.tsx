import { describe, it, expect } from "vitest"
import { render, screen, fireEvent } from "@/tests/utils/test-utils"
import { CalculadoraPrestamo } from "@/components/calculadoras/calculadora-prestamo"

describe("CalculadoraPrestamo Component", () => {
  it("debe renderizar correctamente", () => {
    render(<CalculadoraPrestamo />)
    expect(screen.getByText(/Calculadora de Préstamo/i)).toBeInTheDocument()
  })

  it("debe tener input de monto del préstamo", () => {
    render(<CalculadoraPrestamo />)
    const montoInput = screen.getByLabelText(/Monto del préstamo|Cantidad|Capital/i)
    expect(montoInput).toBeInTheDocument()
    expect(montoInput).toHaveAttribute("type", "number")
  })

  it("debe tener input de tasa de interés", () => {
    render(<CalculadoraPrestamo />)
    const tasaInput = screen.getByLabelText(/Tasa de interés|Interés/i)
    expect(tasaInput).toBeInTheDocument()
  })

  it("debe tener input de plazo", () => {
    render(<CalculadoraPrestamo />)
    const plazoInput = screen.getByLabelText(/Plazo|Meses|Años/i)
    expect(plazoInput).toBeInTheDocument()
  })

  it("debe tener botón de calcular", () => {
    render(<CalculadoraPrestamo />)
    const calcularButton = screen.getByRole("button", { name: /Calcular/i })
    expect(calcularButton).toBeInTheDocument()
  })

  // Note: Component doesn't have a clear button, users can refresh or manually clear fields

  it("debe mostrar resultado después de calcular", () => {
    render(<CalculadoraPrestamo />)
    const montoInput = screen.getByLabelText(/Monto del préstamo|Cantidad|Capital/i)
    const tasaInput = screen.getByLabelText(/Tasa de interés|Interés/i)
    const plazoInput = screen.getByLabelText(/Plazo|Meses|Años/i)
    const calcularButton = screen.getByRole("button", { name: /Calcular/i })

    fireEvent.change(montoInput, { target: { value: "10000" } })
    fireEvent.change(tasaInput, { target: { value: "12" } })
    fireEvent.change(plazoInput, { target: { value: "12" } })
    fireEvent.click(calcularButton)

    // Debe mostrar el resultado
    expect(screen.getByText(/Cuota mensual|Pago mensual/i)).toBeInTheDocument()
  })
})

