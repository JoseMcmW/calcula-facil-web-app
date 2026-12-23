import { defineConfig } from "@playwright/test"

/** Tests de lógica pura: sin navegador ni servidor */
export default defineConfig({
  testDir: "./tests/unit",
  reporter: "list",
})
