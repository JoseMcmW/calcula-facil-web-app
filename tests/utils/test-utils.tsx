import { render, type RenderOptions } from "@testing-library/react"
import type { ReactElement } from "react"

/**
 * Custom render function que incluye providers necesarios
 */
function customRender(ui: ReactElement, options?: Omit<RenderOptions, "wrapper">) {
  return render(ui, { ...options })
}

export * from "@testing-library/react"
export { customRender as render }
