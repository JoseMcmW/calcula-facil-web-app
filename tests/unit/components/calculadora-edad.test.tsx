import { describe, it, expect } from "vitest"
import { render, screen, fireEvent } from "@/tests/utils/test-utils"
import { CalculadoraEdad } from "@/components/calculadoras/calculadora-edad"

describe("CalculadoraEdad Component", () => {
  it("debe renderizar correctamente", () => {
    render(<CalculadoraEdad />)
    expect(screen.getByText("Calculadora de Edad")).toBeInTheDocument()
  })

  it("debe tener input de fecha de nacimiento", () => {
    render(<CalculadoraEdad />)
    const fechaInput = screen.getByLabelText(/Fecha de nacimiento/i)
    expect(fechaInput).toBeInTheDocument()
  })

  it("debe tener botón de calcular", () => {
    render(<CalculadoraEdad />)
    const calcularButton = screen.getByRole("button", { name: /Calcular edad/i })
    expect(calcularButton).toBeInTheDocument()
  })

  it("debe tener botón de limpiar", () => {
    render(<CalculadoraEdad />)
    const limpiarButton = screen.getByRole("button", { name: /Limpiar/i })
    expect(limpiarButton).toBeInTheDocument()
  })

  it("debe mostrar resultado después de calcular", () => {
    render(<CalculadoraEdad />)
    const fechaInput = screen.getByLabelText(/Fecha de nacimiento/i)
    const calcularButton = screen.getByRole("button", { name: /Calcular edad/i })

    // Simular fecha de nacimiento hace 25 años
    const fecha = new Date()
    fecha.setFullYear(fecha.getFullYear() - 25)
    const fechaStr = fecha.toISOString().split("T")[0]

    fireEvent.change(fechaInput, { target: { value: fechaStr } })
    fireEvent.click(calcularButton)

    // Debe mostrar la edad
    expect(screen.getByText(/Tu edad es:/i)).toBeInTheDocument()
  })
})

