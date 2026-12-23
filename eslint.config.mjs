import nextCoreWebVitals from "eslint-config-next/core-web-vitals"
import { defineConfig, globalIgnores } from "eslint/config"

export default defineConfig([
  ...nextCoreWebVitals,
  {
    // Deuda previa: estas reglas (React Compiler) marcan código anterior a la
    // configuración de ESLint. Quedan como aviso hasta refactorizarlo.
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/immutability": "warn",
      "react-hooks/purity": "warn",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "playwright-report/**", "test-results/**"]),
])
