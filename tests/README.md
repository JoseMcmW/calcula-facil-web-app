# Tests de CalculaFácil

Este proyecto utiliza **Vitest** para tests unitarios e integración, y **Playwright** para tests E2E.

## Estructura de Tests

\`\`\`
tests/
├── unit/                    # Tests unitarios
│   ├── lib/                # Tests de utilidades
│   ├── calculadoras/       # Tests de lógica de calculadoras
│   └── components/         # Tests de componentes React
├── integration/            # Tests de integración API
├── e2e/                    # Tests end-to-end con Playwright
├── mocks/                  # Mocks de MSW
├── utils/                  # Utilidades de testing
└── setup.ts               # Configuración global
\`\`\`

## Ejecutar Tests

### Tests Unitarios (Vitest)
\`\`\`bash
# Ejecutar todos los tests
npm run test

# Modo watch
npm run test -- --watch

# Con interfaz UI
npm run test:ui

# Generar reporte de cobertura
npm run test:coverage
\`\`\`

### Tests E2E (Playwright)
\`\`\`bash
# Ejecutar tests E2E
npm run test:e2e

# Con interfaz UI
npm run test:e2e:ui

# Modo debug
npm run test:e2e:debug
\`\`\`

## Cobertura de Tests

Los tests cubren:
- ✅ Utilidades (lib/utils.ts)
- ✅ Lógica de cálculo de IMC
- ✅ Lógica de cálculo de porcentajes
- ✅ Lógica de conversión de divisas
- ✅ Componentes de calculadoras
- ⏳ APIs de conversión (siguiente paso)
- ⏳ Tests E2E completos (siguiente paso)

## Mejores Prácticas

1. **Tests Unitarios**: Probar funciones puras y lógica de negocio
2. **Tests de Componentes**: Verificar renderizado y interacción de usuario
3. **Tests de Integración**: Validar APIs y flujos completos
4. **Tests E2E**: Simular flujos de usuario reales

## MSW (Mock Service Worker)

Usamos MSW para mockear llamadas API en tests. Los handlers están en `tests/mocks/handlers.ts`.
