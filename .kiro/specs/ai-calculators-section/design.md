# Design Document

## Overview

Este documento describe el diseño técnico para implementar la sección "Calculadoras que usan IA" en la página principal de CalculaFácil. La solución se integra perfectamente con la arquitectura existente de Next.js 14+ con App Router, sistema de internacionalización (i18n), y componentes UI basados en shadcn/ui.

La implementación prioriza:
- **Escalabilidad**: Sistema de configuración centralizado para agregar nuevas calculadoras con IA
- **Mantenibilidad**: Reutilización de componentes y traducciones existentes
- **Performance**: Renderizado del lado del servidor (SSR) con Next.js
- **SEO**: Etiquetas semánticas y estructura de contenido optimizada
- **UX**: Consistencia visual y animaciones fluidas

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    app/[locale]/page.tsx                     │
│                   (Server Component)                         │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  1. getDictionary(locale) → Traducciones                    │
│  2. calculatorsConfig → Array de configuración              │
│  3. aiCalculators = filter(isAIPowered: true)               │
│  4. Render: Hero → AI Section → Popular Section             │
│                                                              │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              dictionaries/{locale}.json                      │
│                                                              │
│  calculators: {                                             │
│    aiPowered: "Calculadoras que usan IA"                   │
│    aiPoweredDescription: "..."                              │
│    aiPoweredBadge: "IA"                                     │
│    billSplitter: "Divisor de Cuenta"                       │
│    billSplitterDescription: "..."                           │
│  }                                                          │
└─────────────────────────────────────────────────────────────┘
```

### Component Structure

```
<main>
  <section> <!-- Hero Section (existente) -->
  
  <section id="ai-calculators"> <!-- NUEVA SECCIÓN -->
    <div className="container">
      <div className="text-center">
        <h2>{dictionary.calculators.aiPowered}</h2>
        <p>{dictionary.calculators.aiPoweredDescription}</p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3">
        {aiCalculators.map(calc => (
          <Card>
            <CardHeader>
              <Badge>{dictionary.calculators.aiPoweredBadge}</Badge>
              <Icon />
              <CardTitle>{dictionary.calculators[calc.titleKey]}</CardTitle>
              <CardDescription>{dictionary.calculators[calc.descriptionKey]}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href={`${baseUrl}/calculadoras/${calc.slug}`}>
                  {dictionary.calculators.useCalculator}
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
  
  <section id="populares"> <!-- Calculadoras Populares (existente) -->
</main>
```

## Components and Interfaces

### 1. Calculator Configuration Interface

```typescript
// types/calculator.ts (nuevo archivo)
import { LucideIcon } from "lucide-react"

export interface CalculatorConfig {
  icon: LucideIcon
  titleKey: string
  descriptionKey: string
  slug: string
  delay: string
  isAIPowered?: boolean
}
```

### 2. Centralized Calculator Configuration

En `app/[locale]/page.tsx`, modificaremos el array de calculadoras existente para incluir la propiedad `isAIPowered`:

```typescript
const calculatorsConfig: CalculatorConfig[] = [
  {
    icon: DollarSign,
    titleKey: "billSplitter",
    descriptionKey: "billSplitterDescription",
    slug: "divisor-de-cuenta",
    delay: "animate-delay-100",
    isAIPowered: true, // ← NUEVA PROPIEDAD
  },
  {
    icon: Percent,
    titleKey: "percentage",
    descriptionKey: "percentageDescription",
    slug: "porcentaje",
    delay: "animate-delay-100",
    isAIPowered: false,
  },
  // ... resto de calculadoras
]

// Filtrar calculadoras con IA
const aiCalculators = calculatorsConfig.filter(calc => calc.isAIPowered)

// Calculadoras populares (todas o solo las no-IA, según preferencia)
const popularCalculators = calculatorsConfig
```

### 3. AI Badge Component

Reutilizaremos el componente `Badge` existente con estilos personalizados:

```typescript
// En el render de cada card de IA:
<Badge 
  variant="default" 
  className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0"
>
  {dictionary.calculators.aiPoweredBadge}
</Badge>
```

### 4. Section Layout Component

La nueva sección seguirá el mismo patrón que "Calculadoras Populares":

```typescript
<section id="ai-calculators" className="container mx-auto px-4 py-16">
  <div className="mb-12 text-center animate-fade-in">
    <h2 className="mb-4 text-3xl font-bold text-balance">
      {dictionary.calculators.aiPowered}
    </h2>
    <p className="text-muted-foreground text-pretty">
      {dictionary.calculators.aiPoweredDescription}
    </p>
  </div>

  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    {aiCalculators.map((calc) => (
      <AICalculatorCard key={calc.slug} calc={calc} dictionary={dictionary} baseUrl={baseUrl} />
    ))}
  </div>
</section>
```

## Data Models

### Dictionary Schema Extension

Cada archivo de diccionario (`dictionaries/{locale}.json`) se extenderá con las siguientes claves:

```json
{
  "calculators": {
    "aiPowered": "Calculadoras que usan IA",
    "aiPoweredDescription": "Herramientas potenciadas con inteligencia artificial para resolver problemas complejos de manera inteligente",
    "aiPoweredBadge": "IA",
    
    // Traducciones existentes se mantienen
    "billSplitter": "Divisor de Cuenta",
    "billSplitterDescription": "Divide gastos de restaurantes con IA. Escanea tu factura y asigna items a cada persona"
  }
}
```

Traducciones para cada idioma:

**Español (es.json):**
```json
"aiPowered": "Calculadoras que usan IA",
"aiPoweredDescription": "Herramientas potenciadas con inteligencia artificial para resolver problemas complejos de manera inteligente",
"aiPoweredBadge": "IA"
```

**Inglés (en.json):**
```json
"aiPowered": "AI-Powered Calculators",
"aiPoweredDescription": "Tools powered by artificial intelligence to solve complex problems intelligently",
"aiPoweredBadge": "AI"
```

**Portugués (pt.json):**
```json
"aiPowered": "Calculadoras com IA",
"aiPoweredDescription": "Ferramentas potencializadas com inteligência artificial para resolver problemas complexos de forma inteligente",
"aiPoweredBadge": "IA"
```

**Francés (fr.json):**
```json
"aiPowered": "Calculatrices avec IA",
"aiPoweredDescription": "Outils alimentés par l'intelligence artificielle pour résoudre des problèmes complexes de manière intelligente",
"aiPoweredBadge": "IA"
```

**Italiano (it.json):**
```json
"aiPowered": "Calcolatrici con IA",
"aiPoweredDescription": "Strumenti potenziati dall'intelligenza artificiale per risolvere problemi complessi in modo intelligente",
"aiPoweredBadge": "IA"
```

## Error Handling

### Fallback Strategies

1. **Missing Translations**: Si falta una traducción, el sistema usará la versión en español como fallback
2. **Empty AI Calculators**: Si no hay calculadoras con `isAIPowered: true`, la sección no se renderizará
3. **Invalid Configuration**: TypeScript validará la estructura en tiempo de compilación

```typescript
// Conditional rendering
{aiCalculators.length > 0 && (
  <section id="ai-calculators">
    {/* Contenido de la sección */}
  </section>
)}
```

## Testing Strategy

### Unit Tests (Opcional)

Si se requieren tests unitarios, se crearían en `__tests__/ai-calculators-section.test.tsx`:

```typescript
describe('AI Calculators Section', () => {
  it('should render AI calculators when isAIPowered is true', () => {
    // Test que verifica el filtrado correcto
  })
  
  it('should display AI badge on AI-powered calculators', () => {
    // Test que verifica la presencia del badge
  })
  
  it('should render correct translations for each locale', () => {
    // Test de traducciones
  })
})
```

### Manual Testing Checklist

1. **Visual Testing**:
   - [ ] La sección aparece antes de "Calculadoras Populares"
   - [ ] El badge "IA" es visible y distintivo
   - [ ] Las animaciones funcionan correctamente
   - [ ] El diseño es responsive (mobile, tablet, desktop)

2. **Functional Testing**:
   - [ ] Los links navegan correctamente a cada calculadora
   - [ ] Las traducciones se muestran en todos los idiomas
   - [ ] El hover effect funciona en las cards

3. **SEO Testing**:
   - [ ] La jerarquía de encabezados es correcta (h1 → h2 → h3)
   - [ ] Los atributos alt están presentes
   - [ ] El HTML semántico es válido

4. **Accessibility Testing**:
   - [ ] Navegación por teclado funciona
   - [ ] Lectores de pantalla leen correctamente el contenido
   - [ ] Contraste de colores cumple WCAG AA

5. **Performance Testing**:
   - [ ] Lighthouse score no se degrada
   - [ ] Las animaciones respetan `prefers-reduced-motion`
   - [ ] El tiempo de carga es aceptable

## SEO Optimization

### Semantic HTML Structure

```html
<main>
  <section aria-labelledby="hero-title">
    <h1 id="hero-title">...</h1>
  </section>
  
  <section id="ai-calculators" aria-labelledby="ai-calculators-title">
    <h2 id="ai-calculators-title">Calculadoras que usan IA</h2>
    <p>Herramientas potenciadas con inteligencia artificial...</p>
    
    <div role="list">
      <article role="listitem">
        <h3>Divisor de Cuenta</h3>
        <p>Divide gastos de restaurantes con IA...</p>
      </article>
    </div>
  </section>
  
  <section id="populares" aria-labelledby="popular-title">
    <h2 id="popular-title">Calculadoras más utilizadas</h2>
  </section>
</main>
```

### Keywords and Content Strategy

- **Primary Keywords**: "calculadoras con IA", "AI-powered calculators", "herramientas inteligencia artificial"
- **Secondary Keywords**: "divisor de cuenta IA", "calculadoras inteligentes", "AI tools"
- **Content Placement**: La sección aparece en la parte superior de la página (above the fold después del hero) para maximizar visibilidad

### Structured Data (Opcional - Futura Mejora)

Podría agregarse schema.org markup para las calculadoras con IA:

```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Divisor de Cuenta con IA",
  "applicationCategory": "FinanceApplication",
  "offers": {
    "@type": "Offer",
    "price": "0"
  }
}
```

## Visual Design Specifications

### AI Badge Design

```css
/* Gradient badge para calculadoras con IA */
.ai-badge {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  font-weight: 600;
  padding: 0.25rem 0.75rem;
  border-radius: 0.375rem;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
}
```

### Card Layout with Badge

```
┌─────────────────────────────────────┐
│  [IA Badge]                    ┐    │
│                                │    │
│  [Icon]                        │    │
│                                │    │
│  Divisor de Cuenta             │    │
│  Divide gastos de restaurantes │    │
│  con IA. Escanea tu factura... │    │
│                                │    │
│  [Usar calculadora →]          │    │
└─────────────────────────────────────┘
```

### Responsive Breakpoints

- **Mobile (< 768px)**: 1 columna
- **Tablet (768px - 1024px)**: 2 columnas
- **Desktop (> 1024px)**: 3 columnas

### Animation Timing

```css
/* Staggered animations para las cards */
.animate-delay-100 { animation-delay: 100ms; }
.animate-delay-200 { animation-delay: 200ms; }
.animate-delay-300 { animation-delay: 300ms; }
```

## Implementation Notes

### File Modifications Required

1. **app/[locale]/page.tsx**:
   - Agregar propiedad `isAIPowered` al array de calculadoras
   - Crear variable `aiCalculators` con filtrado
   - Agregar nueva sección antes de "Calculadoras Populares"

2. **dictionaries/es.json, en.json, pt.json, fr.json, it.json**:
   - Agregar claves: `aiPowered`, `aiPoweredDescription`, `aiPoweredBadge`

3. **types/calculator.ts** (nuevo archivo):
   - Definir interface `CalculatorConfig`

### No Modifications Required

- Componentes UI existentes (Card, Button, Badge) se reutilizan sin cambios
- Sistema de routing y navegación permanece igual
- Estructura de URLs no cambia

### Future Scalability

Para agregar una nueva calculadora con IA en el futuro:

1. Agregar traducciones en los 5 diccionarios (titleKey, descriptionKey)
2. Agregar objeto al array `calculatorsConfig` con `isAIPowered: true`
3. Crear la página de la calculadora en `app/[locale]/calculadoras/[slug]`

Ejemplo:
```typescript
{
  icon: Brain, // Nuevo icono de lucide-react
  titleKey: "aiTextAnalyzer",
  descriptionKey: "aiTextAnalyzerDescription",
  slug: "analizador-texto-ia",
  delay: "animate-delay-200",
  isAIPowered: true,
}
```

## Performance Considerations

### Server-Side Rendering (SSR)

- Toda la sección se renderiza en el servidor (Server Component)
- No hay JavaScript adicional en el cliente para esta funcionalidad
- Las traducciones se cargan una sola vez por request

### Bundle Size Impact

- **Impacto mínimo**: Solo se agregan ~50 líneas de código JSX
- **No hay dependencias nuevas**: Se reutilizan componentes existentes
- **Traducciones**: +150 bytes por idioma (~750 bytes total)

### Image Optimization

- Los iconos son componentes SVG de lucide-react (ya optimizados)
- No se agregan imágenes adicionales

## Accessibility Compliance

### WCAG 2.1 Level AA Compliance

1. **Keyboard Navigation**: Todas las cards y botones son accesibles con Tab/Enter
2. **Screen Readers**: Uso de etiquetas semánticas y aria-labels
3. **Color Contrast**: El badge con gradiente mantiene ratio de contraste > 4.5:1
4. **Focus Indicators**: Los componentes UI ya incluyen focus-visible styles
5. **Reduced Motion**: Las animaciones respetan `prefers-reduced-motion`

```css
@media (prefers-reduced-motion: reduce) {
  .animate-fade-in-up {
    animation: none;
  }
}
```

## Migration and Rollout Strategy

### Phase 1: Implementation (1-2 horas)
1. Crear interface TypeScript
2. Modificar array de configuración
3. Agregar traducciones
4. Implementar nueva sección

### Phase 2: Testing (30 minutos)
1. Visual testing en diferentes viewports
2. Functional testing de navegación
3. Accessibility testing con teclado y screen reader

### Phase 3: Deployment
1. Deploy a staging para revisión
2. Deploy a producción
3. Monitoreo de métricas (engagement, tiempo en página)

## Monitoring and Metrics

### Success Metrics

- **Engagement**: Aumento en clicks a calculadoras con IA
- **Time on Page**: Aumento en tiempo promedio en la página principal
- **Bounce Rate**: Reducción en tasa de rebote
- **SEO**: Mejora en ranking para keywords relacionadas con IA

### Analytics Events (Opcional)

```typescript
// Tracking de clicks en calculadoras con IA
onClick={() => {
  analytics.track('ai_calculator_clicked', {
    calculator: calc.slug,
    locale: locale,
  })
}}
```
