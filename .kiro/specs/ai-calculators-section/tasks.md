# Implementation Plan

- [x] 1. Crear interface TypeScript para configuración de calculadoras

  - Crear archivo `types/calculator.ts` con interface `CalculatorConfig`
  - Definir propiedades: icon, titleKey, descriptionKey, slug, delay, isAIPowered
  - Exportar interface para uso en componentes
  - _Requirements: 3.1, 3.2_

- [x] 2. Agregar traducciones en todos los diccionarios

  - [x] 2.1 Agregar claves en diccionario español (es.json)

    - Agregar `calculators.aiPowered`: "Calculadoras que usan IA"
    - Agregar `calculators.aiPoweredDescription`: "Herramientas potenciadas con inteligencia artificial para resolver problemas complejos de manera inteligente"
    - Agregar `calculators.aiPoweredBadge`: "IA"
    - _Requirements: 2.2, 2.4_

  - [x] 2.2 Agregar claves en diccionario inglés (en.json)

    - Agregar `calculators.aiPowered`: "AI-Powered Calculators"
    - Agregar `calculators.aiPoweredDescription`: "Tools powered by artificial intelligence to solve complex problems intelligently"
    - Agregar `calculators.aiPoweredBadge`: "AI"
    - _Requirements: 2.2, 2.4_

  - [x] 2.3 Agregar claves en diccionario portugués (pt.json)

    - Agregar `calculators.aiPowered`: "Calculadoras com IA"
    - Agregar `calculators.aiPoweredDescription`: "Ferramentas potencializadas com inteligência artificial para resolver problemas complexos de forma inteligente"
    - Agregar `calculators.aiPoweredBadge`: "IA"
    - _Requirements: 2.2, 2.4_

  - [x] 2.4 Agregar claves en diccionario francés (fr.json)

    - Agregar `calculators.aiPowered`: "Calculatrices avec IA"
    - Agregar `calculators.aiPoweredDescription`: "Outils alimentés par l'intelligence artificielle pour résoudre des problèmes complexes de manière intelligente"
    - Agregar `calculators.aiPoweredBadge`: "IA"
    - _Requirements: 2.2, 2.4_

  - [x] 2.5 Agregar claves en diccionario italiano (it.json)

    - Agregar `calculators.aiPowered`: "Calcolatrici con IA"
    - Agregar `calculators.aiPoweredDescription`: "Strumenti potenziati dall'intelligenza artificiale per risolvere problemi complessi in modo intelligente"
    - Agregar `calculators.aiPoweredBadge`: "IA"
    - _Requirements: 2.2, 2.4_

- [x] 3. Modificar configuración de calculadoras en página principal

  - [x] 3.1 Importar interface CalculatorConfig en app/[locale]/page.tsx

    - Agregar import de `CalculatorConfig` desde `@/types/calculator`
    - _Requirements: 3.1_

  - [x] 3.2 Agregar propiedad isAIPowered al array de calculadoras

    - Tipar el array como `CalculatorConfig[]`
    - Agregar `isAIPowered: true` a la calculadora billSplitter
    - Agregar `isAIPowered: false` (o undefined) a las demás calculadoras
    - _Requirements: 3.2, 3.4_

  - [x] 3.3 Crear variable aiCalculators con filtrado

    - Filtrar calculadoras donde `isAIPowered === true`
    - Asignar resultado a constante `aiCalculators`
    - _Requirements: 3.4_

- [x] 4. Implementar sección de Calculadoras con IA

  - [x] 4.1 Agregar nueva sección antes de "Calculadoras Populares"

    - Posicionar después del Hero y antes de la sección con id="populares"
    - Usar etiqueta `<section id="ai-calculators">`
    - Aplicar clases: `container mx-auto px-4 py-16`
    - _Requirements: 1.1, 1.3_

  - [x] 4.2 Implementar encabezado de la sección

    - Crear div con clases: `mb-12 text-center animate-fade-in`
    - Agregar h2 con texto `{dictionary.calculators.aiPowered}`
    - Agregar párrafo con texto `{dictionary.calculators.aiPoweredDescription}`
    - Aplicar clases de estilo consistentes con otras secciones
    - _Requirements: 1.2, 4.2, 4.4_

  - [x] 4.3 Implementar grid de cards de calculadoras con IA

    - Crear div con clases: `grid gap-6 md:grid-cols-2 lg:grid-cols-3`
    - Mapear array `aiCalculators` para renderizar cards
    - Usar key={calc.slug} en el map
    - _Requirements: 1.5, 5.2_

  - [x] 4.4 Implementar card individual de calculadora con IA

    - Usar componente Card con clases de hover y animación
    - Agregar Badge con texto `{dictionary.calculators.aiPoweredBadge}` en la esquina superior derecha
    - Aplicar clases al Badge: `absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0`
    - Incluir icono, título y descripción usando las claves del diccionario
    - Agregar Button con Link a la calculadora
    - _Requirements: 1.2, 3.5, 5.1, 5.3_

  - [x] 4.5 Agregar renderizado condicional

    - Envolver la sección en condicional: `{aiCalculators.length > 0 && (...)}`
    - Asegurar que la sección solo se muestre si hay calculadoras con IA
    - _Requirements: 3.4_

- [x] 5. Verificar accesibilidad y SEO


  - [x] 5.1 Agregar atributos ARIA apropiados

    - Agregar `aria-labelledby` a la sección apuntando al id del h2
    - Agregar `role="list"` al grid de cards
    - Agregar `role="listitem"` a cada Card
    - _Requirements: 4.1, 4.3, 6.1, 6.2_

  - [x] 5.2 Verificar jerarquía de encabezados

    - Confirmar que h1 está en Hero
    - Confirmar que h2 está en secciones principales (AI Calculators, Popular)
    - Confirmar que h3 (CardTitle) está dentro de las cards
    - _Requirements: 4.4_

  - [x] 5.3 Agregar soporte para prefers-reduced-motion

    - Verificar que las clases de animación respetan la preferencia del usuario
    - Las animaciones existentes ya deberían tener este soporte en globals.css
    - _Requirements: 6.5_

- [x] 6. Testing manual y validación



  - [ ] 6.1 Probar en diferentes idiomas

    - Verificar que las traducciones se muestran correctamente en ES, EN, PT, FR, IT
    - Cambiar idioma usando el language switcher y verificar actualización
    - _Requirements: 2.1, 2.3_

  - [ ] 6.2 Probar responsive design

    - Verificar layout en mobile (1 columna)
    - Verificar layout en tablet (2 columnas)
    - Verificar layout en desktop (3 columnas)
    - _Requirements: 1.5_

  - [ ] 6.3 Probar navegación y funcionalidad

    - Hacer click en el botón de cada calculadora con IA
    - Verificar que navega correctamente a la página de la calculadora
    - Verificar que el hover effect funciona en las cards
    - _Requirements: 5.3_

  - [ ] 6.4 Probar accesibilidad con teclado

    - Navegar con Tab a través de las cards
    - Activar botones con Enter
    - Verificar que el focus es visible
    - _Requirements: 6.1_

  - [ ] 6.5 Verificar SEO y estructura HTML
    - Inspeccionar HTML para confirmar etiquetas semánticas
    - Verificar jerarquía de encabezados con herramientas de dev
    - Confirmar que no hay errores de validación HTML
    - _Requirements: 4.1, 4.2, 4.4_
