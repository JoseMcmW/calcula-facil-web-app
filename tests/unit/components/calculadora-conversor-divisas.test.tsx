import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, fireEvent, waitFor } from "@/tests/utils/test-utils"
import { CalculadoraConversorDivisas } from "@/components/calculadoras/calculadora-conversor-divisas"

// Mock fetch globally
global.fetch = vi.fn()

describe("CalculadoraConversorDivisas Component", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Mock successful API responses
    ;(global.fetch as any).mockImplementation((url: string) => {
      if (url.includes("/api/currencies")) {
        return Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve({
              currencies: ["USD", "EUR", "MXN", "ARS", "GBP", "JPY"],
            }),
        })
      }
      if (url.includes("/api/convert")) {
        return Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve({
              result: 92.0,
              rate: 0.92,
            }),
        })
      }
      return Promise.reject(new Error("Unknown URL"))
    })
  })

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

  it("debe mostrar resultado después de convertir", async () => {
    render(<CalculadoraConversorDivisas />)
    const cantidadInput = screen.getByLabelText(/Cantidad/i)
    const convertirButton = screen.getByRole("button", { name: /Convertir/i })

    fireEvent.change(cantidadInput, { target: { value: "100" } })
    fireEvent.click(convertirButton)

    // Wait for the async conversion to complete
    await waitFor(
      () => {
        expect(screen.getByText(/Resultado:/i)).toBeInTheDocument()
      },
      { timeout: 3000 },
    )

    // Verify the result is displayed (more specific selector to avoid multiple matches)
    expect(screen.getByText(/92,00\s+EUR/)).toBeInTheDocument()
  })
})

