import { describe, it, expect } from "vitest"
import { render, screen, fireEvent } from "@/tests/utils/test-utils"
import { CalculadoraVelocidad } from "@/components/calculadoras/calculadora-velocidad"

describe("CalculadoraVelocidad Component", () => {
  it("debe renderizar correctamente", () => {
    render(<CalculadoraVelocidad />)
    expect(screen.getByText("Conversor de Velocidad")).toBeInTheDocument()
  })

  it("debe tener input de velocidad", () => {
    render(<CalculadoraVelocidad />)
    const velocidadInput = screen.getByLabelText(/Velocidad/i)
    expect(velocidadInput).toBeInTheDocument()
    expect(velocidadInput).toHaveAttribute("type", "number")
  })

  it("debe tener selector de unidad", () => {
    render(<CalculadoraVelocidad />)
    const unidadSelect = screen.getByLabelText(/Unidad/i)
    expect(unidadSelect).toBeInTheDocument()
  })

  it("debe actualizar el input cuando el usuario escribe", () => {
    render(<CalculadoraVelocidad />)
    const velocidadInput = screen.getByLabelText(/Velocidad/i) as HTMLInputElement

    fireEvent.change(velocidadInput, { target: { value: "100" } })
    expect(velocidadInput.value).toBe("100")
  })

  it("debe mostrar conversiones cuando hay un valor", () => {
    render(<CalculadoraVelocidad />)
    const velocidadInput = screen.getByLabelText(/Velocidad/i)

    fireEvent.change(velocidadInput, { target: { value: "100" } })
    fireEvent.blur(velocidadInput)

    // Debe mostrar el resultado
    expect(screen.getByText(/Conversiones:/i)).toBeInTheDocument()
  })

  it("debe tener inputs vacíos inicialmente", () => {
    render(<CalculadoraVelocidad />)
    const velocidadInput = screen.getByLabelText(/Velocidad/i) as HTMLInputElement
    expect(velocidadInput.value).toBe("")
  })
})

