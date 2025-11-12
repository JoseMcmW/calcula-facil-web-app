import { describe, it, expect } from "vitest"
import { render, screen, fireEvent } from "@/tests/utils/test-utils"
import { CalculadoraCalorias } from "@/components/calculadoras/calculadora-calorias"

describe("CalculadoraCalorias Component", () => {
  it("debe renderizar correctamente", () => {
    render(<CalculadoraCalorias />)
    expect(screen.getByText(/Calculadora de Calorías/i)).toBeInTheDocument()
  })

  it("debe tener selector de género", () => {
    render(<CalculadoraCalorias />)
    // Buscar los radio buttons de género
    const hombreRadio = screen.getByLabelText(/Hombre/i)
    const mujerRadio = screen.getByLabelText(/Mujer/i)
    expect(hombreRadio).toBeInTheDocument()
    expect(mujerRadio).toBeInTheDocument()
    expect(hombreRadio).toHaveAttribute("type", "button") // RadioGroupItem renders as button
  })

  it("debe tener inputs de datos personales", () => {
    render(<CalculadoraCalorias />)
    const edadInput = screen.getByLabelText(/Edad/i)
    const pesoInput = screen.getByLabelText(/Peso/i)
    const alturaInput = screen.getByLabelText(/Altura/i)
    
    expect(edadInput).toBeInTheDocument()
    expect(pesoInput).toBeInTheDocument()
    expect(alturaInput).toBeInTheDocument()
  })

  it("debe tener selector de nivel de actividad", () => {
    render(<CalculadoraCalorias />)
    const actividadSelect = screen.getByLabelText(/Nivel de actividad/i)
    expect(actividadSelect).toBeInTheDocument()
  })

  it("debe tener botón de calcular", () => {
    render(<CalculadoraCalorias />)
    const calcularButton = screen.getByRole("button", { name: /Calcular calorías/i })
    expect(calcularButton).toBeInTheDocument()
  })

  it("debe mostrar resultado después de calcular", () => {
    render(<CalculadoraCalorias />)
    const edadInput = screen.getByLabelText(/Edad/i)
    const pesoInput = screen.getByLabelText(/Peso/i)
    const alturaInput = screen.getByLabelText(/Altura/i)
    const calcularButton = screen.getByRole("button", { name: /Calcular calorías/i })

    fireEvent.change(edadInput, { target: { value: "30" } })
    fireEvent.change(pesoInput, { target: { value: "70" } })
    fireEvent.change(alturaInput, { target: { value: "170" } })
    fireEvent.click(calcularButton)

    // Debe mostrar resultado
    expect(screen.getByText(/Calorías diarias recomendadas:/i)).toBeInTheDocument()
  })
})

