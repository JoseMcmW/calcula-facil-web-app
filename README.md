# CalculaFácil - Calculadoras Online Gratuitas

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://calcula-facil-app.vercel.app)
[![Built with Next.js](https://img.shields.io/badge/Built%20with-Next.js%2016-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)

## 🎯 Descripción

**CalculaFácil** es una plataforma web multilingüe de calculadoras online gratuitas con 12 herramientas de cálculo precisas y fáciles de usar. Optimizada para SEO con arquitectura moderna en Next.js 16, TypeScript y Tailwind CSS.

**Demo:** https://calcula-facil-app.vercel.app

### 🌍 Idiomas Soportados

- 🇪🇸 Español (por defecto)
- 🇬🇧 Inglés
- 🇵🇹 Portugués
- 🇫🇷 Francés
- 🇮🇹 Italiano

---

## ✨ Características Principales

### 🔢 Calculadoras Disponibles (12)

1. **Calculadora de Porcentaje** - Porcentajes, aumentos y descuentos
2. **Calculadora de IMC** - Índice de Masa Corporal con clasificación OMS
3. **Calculadora de Interés Compuesto** - Crecimiento de inversiones
4. **Conversor de Divisas** - 150+ monedas con tasas en tiempo real
5. **Calculadora Científica** - Operaciones avanzadas y trigonometría
6. **Conversor de Unidades** - Longitud, peso, temperatura, volumen
7. **Calculadora de Edad** - Edad exacta en años, meses, días
8. **Calculadora de Calorías** - Requerimiento calórico personalizado (TMB + TDEE)
9. **Calculadora de Propina** - Cálculo rápido con división de cuenta
10. **Calculadora de Velocidad** - Conversión km/h ↔ m/s ↔ mph
11. **Calculadora de Préstamo** - Cuotas mensuales y tabla de amortización
12. **Divisor de Cuenta** - División inteligente con OCR (Gemini AI)

### 📝 Contenido Educativo

- ✅ **Contenido original** (cientos de palabras) por calculadora
- ✅ **Formato MDX** - Contenido estructurado con ejemplos prácticos
- ✅ **Multilingüe** - Contenido traducido a 5 idiomas
- ✅ **SEO optimizado** - Headings, FAQs, ejemplos contextuales

### 🚀 Características Técnicas

- ✅ **SEO Avanzado** - Sitemap multilingüe con hreflang, robots.txt, structured data (JSON-LD)
- ✅ **Multi-idioma** - Soporte para 5 idiomas con i18n
- ✅ **OG Images Dinámicas** - Vercel OG para previsualizaciones en redes
- ✅ **Sin publicidad ni cookies de seguimiento** - Visitas medidas con Vercel Web Analytics
- ✅ **Responsive Design** - Mobile-first, optimizado para todos los dispositivos
- ✅ **Accesibilidad** - Sin errores en las comprobaciones automáticas WCAG 2.1 A/AA de axe (ver [Calidad medida](#-calidad-medida))
- ✅ **Tema Oscuro/Claro** - Soporte automático para modo oscuro

---

## 🛠️ Stack Tecnológico

### Frontend

- **Next.js 16** - React framework con App Router, SSR/SSG
- **React 19** - Componentes UI modernas
- **TypeScript 5.9** - Type safety completo
- **Tailwind CSS 4** - Estilos utilitarios
- **shadcn/ui** - Componentes reutilizables y accesibles
- **MDX** - Contenido educativo con componentes interactivos

### Backend

- **Next.js API Routes** - Serverless functions
- **Edge Runtime** - Para OG image generation
- **Gemini AI** - OCR inteligente para facturas (Bill Splitter)
- **Unirate API** - Tasas de cambio en tiempo real

### Herramientas

- **Vercel** - Hosting, CI/CD automático
- **Playwright** - Tests E2E

---

## 📦 Instalación

### Requisitos

- Node.js 20.9+
- pnpm

### Pasos

```bash
# Clonar repositorio
git clone https://github.com/JoseMcmW/calcula-facil-web-app.git
cd calcula-facil-web-app

# Instalar dependencias
pnpm install

# Configurar variables de entorno
cp .env.example .env.local

# Ejecutar servidor de desarrollo
pnpm run dev

# Abrir en navegador
# http://localhost:3000
```

---

## 🔧 Configuración

### Variables de Entorno

Crear `.env.local` basado en `.env.example`:

```env
# Unirate API (para conversión de divisas)
UNIRATE_API_KEY=your_api_key

# Gemini AI (para OCR del Bill Splitter)
GEMINI_API_KEY=your_gemini_api_key

# Noticias y mercados (opcionales)
NEWSDATA_API_KEY=your_api_key
ALPHA_VANTAGE_API_KEY=your_api_key
FRED_API_KEY=your_api_key
EXCHANGE_RATE_API_KEY=your_api_key

# Google Site Verification
GOOGLE_SITE_VERIFICATION=your_verification_code
```

**⚠️ IMPORTANTE:** Nunca commits archivos `.env` o `.env.local`. Estos contienen datos sensibles y están en `.gitignore`.

---

## 📁 Estructura del Proyecto

```
calcula-facil-web-app/
├── app/
│   ├── [locale]/           # Rutas multilingüe
│   │   ├── calculadoras/   # Páginas de calculadoras
│   │   ├── faq/            # Preguntas frecuentes
│   │   ├── mercados/       # Dashboard de mercados
│   │   ├── noticias/       # Noticias financieras
│   │   └── layout.tsx      # Layout con i18n
│   ├── api/                # API routes
│   │   ├── analyze-receipt/ # OCR con Gemini AI
│   │   ├── og/             # OG image generation
│   │   └── convert/        # Conversión de divisas
│   ├── robots.ts           # SEO: robots.txt
│   └── sitemap.ts          # SEO: sitemap.xml multilingüe
├── components/
│   ├── calculadoras/       # Componentes de calculadoras (12)
│   ├── bill-splitter/      # Componentes del divisor de cuenta
│   ├── ui/                 # Componentes shadcn/ui
│   └── structured-data.tsx # JSON-LD schemas
├── content/
│   └── calculators/        # Contenido MDX multilingüe (5 idiomas)
├── dictionaries/           # Traducciones UI
├── docs/                   # Documentación adicional
├── lib/                    # Utilidades
└── tests/
    └── e2e/                # Tests E2E con Playwright
```

---

## 🚀 Scripts Disponibles

```bash
# Desarrollo
pnpm dev              # Servidor de desarrollo

# Build
pnpm build            # Build de producción
pnpm start            # Servidor de producción

# Testing
pnpm test             # Tests E2E con Playwright
pnpm test:ui          # Tests con UI interactiva
pnpm test:debug       # Tests en modo debug

# Linting
pnpm lint             # ESLint
```

---

## 🧪 Testing

El proyecto usa **Playwright** para tests E2E:

```bash
# Ejecutar tests
pnpm test

# Tests con interfaz visual
pnpm test:ui

# Tests en modo debug
pnpm test:debug
```

### Tests incluidos:

- ✅ Navegación general
- ✅ Accesibilidad (a11y)
- ✅ Calculadora de IMC
- ✅ Calculadora de Porcentaje
- ✅ Conversor de Divisas
- ✅ Homepage
- ✅ Validaciones y límite de peticiones de `/api/analyze-receipt`

La API de análisis de facturas admite JPG, PNG, WebP o HEIC de hasta 3 MB y 10 peticiones por hora por IP. El contador vive en memoria de cada instancia, así que en serverless es un freno básico, no un límite global.

---

## 📊 SEO

### Implementaciones:

- ✅ Sitemap.xml multilingüe con hreflang alternates
- ✅ Robots.txt optimizado
- ✅ Canonical URLs en todas las páginas
- ✅ Structured Data (JSON-LD):
  - Organization Schema
  - WebSite Schema con SearchAction
  - SoftwareApplication Schema por calculadora
  - BreadcrumbList Schema
  - ItemList Schema
  - FAQ Schema

### Verificación:

```bash
# Con `pnpm build && pnpm start` en marcha
curl http://localhost:3000/sitemap.xml
curl http://localhost:3000/robots.txt
```

**Herramientas:**
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [PageSpeed Insights](https://pagespeed.web.dev/)

---

## 🎨 Personalización

### Agregar nueva calculadora

1. Crear componente en `components/calculadoras/`
2. Agregar slug en `app/[locale]/calculadoras/[slug]/page.tsx`
3. Crear contenido MDX en `content/calculators/{locale}/`
4. Actualizar `app/sitemap.ts`
5. Agregar traducciones en `dictionaries/{locale}.json`

---

## 📄 Licencia

Este proyecto está bajo licencia MIT.

---

## 📈 Calidad medida

Medido el 23-12-2026 con Lighthouse 13 sobre un build de producción local, en 7 páginas (inicio, listado, IMC, conversor, divisor de cuenta, mercados y noticias). Las cifras varían entre ejecuciones y con el entorno. La puntuación más baja en móvil es la del divisor de cuenta (las demás páginas están entre 93 y 99); Buenas prácticas marca 96 en local porque el script de Vercel Analytics solo existe en el despliegue, donde marca 100.

| Lighthouse | Móvil | Escritorio |
|---------|-------|-------|
| Performance | 79–99 | 100 |
| Accesibilidad | 100 | 100 |
| SEO | 100 | 100 |
| Buenas prácticas | 96 | 96 |

Accesibilidad: axe (reglas WCAG 2.1 A y AA) no reporta errores en 12 páginas en español, en tema claro y oscuro. Las pruebas automáticas cubren solo parte de WCAG y no se ha hecho auditoría manual.

---

**Hecho con ❤️ para facilitar cálculos matemáticos en línea**
