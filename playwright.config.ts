import { defineConfig, devices } from "@playwright/test"

/**
 * Configuración de Playwright para tests E2E
 * Simplificada: Solo Chromium para desarrollo rápido
 * CI ejecuta en todos los navegadores
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? "html" : "list",
  use: {
    baseURL: "http://localhost:3000",
    // La app redirige según el idioma del navegador y los tests están en español
    locale: "es-ES",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },

  projects: process.env.CI
    ? [
        // CI: Chromium + Mobile Chrome (más usado)
        { name: "chromium", use: { ...devices["Desktop Chrome"], locale: "es-ES" } },
        { name: "Mobile Chrome", use: { ...devices["Pixel 5"], locale: "es-ES" } },
      ]
    : [
        // Local: Solo Chromium para velocidad
        { name: "chromium", use: { ...devices["Desktop Chrome"], locale: "es-ES" } },
      ],

  webServer: {
    command: "pnpm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
})
