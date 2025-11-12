import { describe, it, expect } from "vitest"
import { render, screen, fireEvent } from "@/tests/utils/test-utils"
import { CalculadoraConversorUnidades } from "@/components/calculadoras/calculadora-conversor-unidades"

describe("CalculadoraConversorUnidades Component", () => {
  it("debe renderizar correctamente", () => {
    render(<CalculadoraConversorUnidades />)
    expect(screen.getByText(/Conversor de Unidades/i)).toBeInTheDocument()
  })

  it("debe tener selector de categoría", () => {
    render(<CalculadoraConversorUnidades />)
    // Component uses tabs for categories, not a select
    const longitudTab = screen.getByRole("tab", { name: /Longitud/i })
    const pesoTab = screen.getByRole("tab", { name: /Peso/i })
    const temperaturaTab = screen.getByRole("tab", { name: /Temp\./i })
    const volumenTab = screen.getByRole("tab", { name: /Volumen/i })
    
    expect(longitudTab).toBeInTheDocument()
    expect(pesoTab).toBeInTheDocument()
    expect(temperaturaTab).toBeInTheDocument()
    expect(volumenTab).toBeInTheDocument()
  })

  it("debe tener input de valor", () => {
    render(<CalculadoraConversorUnidades />)
    const valorInput = screen.getByLabelText(/Valor/i)
    expect(valorInput).toBeInTheDocument()
    expect(valorInput).toHaveAttribute("type", "number")
  })

  it("debe tener selectores de unidades", () => {
    render(<CalculadoraConversorUnidades />)
    // Buscar selectores de "De" y "A"
    const selects = screen.getAllByRole("combobox")
    expect(selects.length).toBeGreaterThanOrEqual(2)
  })

  it("debe actualizar el input cuando el usuario escribe", () => {
    render(<CalculadoraConversorUnidades />)
    const valorInput = screen.getByLabelText(/Valor/i) as HTMLInputElement

    fireEvent.change(valorInput, { target: { value: "100" } })
    expect(valorInput.value).toBe("100")
  })

  it("debe mostrar resultado cuando hay un valor", () => {
    render(<CalculadoraConversorUnidades />)
    const valorInput = screen.getByLabelText(/Valor/i)

    fireEvent.change(valorInput, { target: { value: "100" } })
    fireEvent.blur(valorInput)

    // Debe mostrar algún resultado o conversión
    expect(screen.getByText(/Resultado:|=/i)).toBeInTheDocument()
  })
})

