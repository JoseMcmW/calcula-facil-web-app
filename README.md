# CalculaFácil - Calculadoras Online Gratuitas

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://calculadorafacilonline.com)
[![Built with Next.js](https://img.shields.io/badge/Built%20with-Next.js%2016-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.1+-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

## 🎯 Descripción

**CalculaFácil** es una plataforma web multilingüe de calculadoras online gratuitas con 11 herramientas de cálculo precisas y fáciles de usar. Optimizada para SEO con arquitectura moderna en Next.js 16, TypeScript y Tailwind CSS.

**URL:** https://calculadorafacilonline.com

### 🌍 Idiomas Soportados

- 🇪🇸 Español (por defecto)
- 🇬🇧 Inglés
- 🇵🇹 Portugués
- 🇫🇷 Francés
- 🇮🇹 Italiano

---

## ✨ Características Principales

### 🔢 Calculadoras Disponibles (11)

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

### 📝 Contenido Educativo

- ✅ **800-1500 palabras** de contenido original por calculadora
- ✅ **Formato MDX** - Contenido estructurado con ejemplos prácticos
- ✅ **Multilingüe** - Contenido traducido a 5 idiomas
- ✅ **SEO optimizado** - Headings, FAQs, ejemplos contextuales

### 🚀 Características Técnicas

- ✅ **SEO Avanzado** - Sitemap multilingüe (90 URLs), robots.txt, structured data
- ✅ **Multi-idioma** - Soporte para 5 idiomas con i18n
- ✅ **OG Images Dinámicas** - Vercel OG para previsualizaciones en redes
- ✅ **Google Analytics 4** - Rastreo de usuarios y comportamiento
- ✅ **Google AdSense Ready** - Espacios optimizados para monetización
- ✅ **Responsive Design** - Mobile-first, optimizado para todos los dispositivos
- ✅ **Performance** - Lighthouse Score 90+, optimizado con Turbopack
- ✅ **Accesibilidad** - WCAG 2.1 AA compliant
- ✅ **Tema Oscuro/Claro** - Soporte automático para modo oscuro
- ✅ **Política de Privacidad** - Completa y transparente (GDPR ready)

---

## 🛠️ Stack Tecnológico

### Frontend

- **Next.js 16** - React framework con App Router, SSR/SSG
- **React 19** - Componentes UI modernas
- **TypeScript 5.1+** - Type safety completo
- **Tailwind CSS 4** - Estilos utilitarios con @next
- **shadcn/ui** - Componentes reutilizables y accesibles
- **MDX** - Contenido educativo con componentes interactivos

### Backend

- **Next.js API Routes** - Serverless functions
- **Edge Runtime** - Para OG image generation
- **Unirate API** - Tasas de cambio en tiempo real

### Herramientas de Deployment

- **Vercel** - Hosting, CI/CD automático
- **GitHub** - Control de versiones y colaboración

### SEO & Analytics

- **Google Analytics 4** - Métricas de usuarios
- **Google Search Console** - Monitoreo de indexación
- **Google AdSense** - Monetización

---

## 📦 Instalación

### Requisitos

- Node.js 18.17+ (recomendado 20+)
- pnpm (recomendado) o npm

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

```bash
cp .env.example .env.local
```

Luego configura tus propias claves de API:

```env
# Google Analytics
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX

# Google AdSense
NEXT_PUBLIC_GOOGLE_ADSENSE_ID=ca-pub-XXXXXXXXXXXXXXXX

# Unirate API (para conversión de divisas)
UNIRATE_API_KEY=your_unirate_api_key_here

# Google Site Verification
GOOGLE_SITE_VERIFICATION=your_verification_code_here
```

**⚠️ IMPORTANTE:** Nunca commits archivos `.env` o `.env.local`. Estos contienen datos sensibles y están en `.gitignore`.

---

## 📁 Estructura del Proyecto

```
calcula-facil-web-app/
├── app/
│   ├── [locale]/           # Rutas multilingüe
│   │   ├── calculadoras/   # Páginas de calculadoras
│   │   │   ├── [slug]/     # Calculadora individual
│   │   │   └── page.tsx    # Listado de calculadoras
│   │   ├── faq/            # Preguntas frecuentes
│   │   ├── terminos/       # Términos de servicio
│   │   ├── privacidad/     # Política de privacidad
│   │   ├── noticias/       # Noticias financieras
│   │   ├── mercados/       # Dashboard de mercados
│   │   └── layout.tsx      # Layout con i18n
│   ├── api/                # API routes
│   │   ├── og/             # OG image generation
│   │   ├── convert/        # Conversión de divisas
│   │   └── currencies/     # Tasas de cambio
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage redirect
│   ├── robots.ts           # SEO: robots.txt dinámico
│   └── sitemap.ts          # SEO: sitemap.xml multilingüe (90 URLs)
├── components/
│   ├── calculadoras/       # Componentes de calculadoras (11)
│   ├── ui/                 # Componentes shadcn/ui
│   ├── adsense-space.tsx   # Google AdSense
│   ├── calculator-content.tsx  # Renderizador MDX
│   ├── google-analytics.tsx    # Google Analytics
│   ├── structured-data.tsx     # JSON-LD schemas
│   └── ...
├── content/
│   └── calculators/        # Contenido MDX multilingüe
│       ├── es/             # Contenido en español (11 archivos)
│       ├── en/             # Contenido en inglés (11 archivos)
│       ├── pt/             # Contenido en portugués (11 archivos)
│       ├── fr/             # Contenido en francés (11 archivos)
│       └── it/             # Contenido en italiano (11 archivos)
├── config/
│   └── i18n.config.ts      # Configuración i18n
├── dictionaries/           # Traducciones UI
│   ├── es.json
│   ├── en.json
│   ├── pt.json
│   ├── fr.json
│   └── it.json
├── hooks/
│   └── use-scroll-animation.ts  # Animaciones de scroll
├── lib/
│   ├── mdx-utils.ts        # Utilidades MDX
│   ├── og-utils.ts         # OG image utilities
│   └── utils.ts            # Utilidades generales
├── public/
│   ├── icons/              # Iconos del sitio
│   ├── images/             # Imágenes
│   └── ads.txt             # Google AdSense verification
├── styles/
│   └── globals.css         # Estilos globales Tailwind
├── .env.local              # Variables de entorno (no commiteado)
├── next.config.mjs         # Configuración Next.js + redirects
├── tailwind.config.ts      # Configuración Tailwind
└── tsconfig.json           # Configuración TypeScript
```

---

## 🚀 Build & Deploy

### Build local

```bash
pnpm run build
pnpm start
```

### Deploy en Vercel

Conecta tu repositorio de GitHub a Vercel. Se deploya automáticamente en cada push a `main`.

**Dashboard:** https://vercel.com/dashboard

**Variables de entorno en Vercel:**

- Configurar todas las variables del `.env.local` en el dashboard de Vercel
- Asegurar que `NEXT_PUBLIC_*` variables estén configuradas

---

## 📊 SEO & Analytics

### Google Search Console

- **URL:** https://search.google.com/search-console
- **Sitemap:** https://calculadorafacilonline.com/sitemap.xml (90 URLs)
- **Robots:** https://calculadorafacilonline.com/robots.txt
- **Estado:** ✅ Bloqueando `/api/`, `/admin/`, `/_next/`

### Google Analytics

- **Dashboard:** https://analytics.google.com
- **Configurar en:** Variables de entorno `.env.local`
- **ID Tracking:** `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID`

### Google AdSense

- **Dashboard:** https://adsense.google.com
- **Configurar en:** Variables de entorno `.env.local`
- **Publisher ID:** `NEXT_PUBLIC_GOOGLE_ADSENSE_ID`
- **ads.txt:** https://calculadorafacilonline.com/ads.txt

### SEO Improvements (Nov 2024)

- ✅ Sitemap multilingüe con 90 URLs (5 idiomas × 18 páginas)
- ✅ Redirects 301 configurados (www → non-www, trailing slashes)
- ✅ Canonical tags en todas las páginas
- ✅ Structured data (JSON-LD) para rich results
- ✅ Política de privacidad completa
- ✅ Contenido sustancial (800-1500 palabras) en todas las calculadoras

---

## 🎨 Personalización

### Cambiar dominio

Buscar y reemplazar `calculadorafacilonline.com` en:

- `app/layout.tsx`
- `app/sitemap.ts`
- `app/robots.ts`
- `components/structured-data.tsx`
- `next.config.mjs` (redirects)

### Agregar nueva calculadora

1. Crear componente en `components/calculadoras/nueva-calculadora.tsx`
2. Agregar slug en `app/[locale]/calculadoras/[slug]/page.tsx`
3. Crear contenido MDX en `content/calculators/{locale}/nueva-calculadora.mdx`
4. Actualizar `app/sitemap.ts` (agregar slug al array)
5. Agregar metadata y OG image
6. Actualizar traducciones en `dictionaries/{locale}.json`

---

## 🧪 Testing

```bash
# Tests unitarios
pnpm run test

# Coverage
pnpm run test:coverage

# E2E con Playwright
pnpm run test:e2e
pnpm run test:e2e:ui
```

---

## 📄 Licencia

Este proyecto está bajo licencia MIT. Ver [LICENSE](LICENSE) para más detalles.

---

## 🤝 Contribuir

Las contribuciones son bienvenidas. Para cambios importantes:

1. Fork el repositorio
2. Crea una rama (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📞 Contacto

- **GitHub:** https://github.com/JoseMcmW
- **Sitio:** https://calculadorafacilonline.com
- **Issues:** https://github.com/JoseMcmW/calcula-facil-web-app/issues

---

## 📈 Estadísticas del Proyecto

| Métrica                  | Valor                  |
| ------------------------ | ---------------------- |
| Calculadoras             | 11                     |
| Idiomas                  | 5 (es, en, pt, fr, it) |
| URLs en Sitemap          | 90                     |
| Archivos MDX             | 55 (11 × 5 idiomas)    |
| Palabras por calculadora | 800-1500               |
| TypeScript Coverage      | 100%                   |
| Lighthouse Performance   | 90+                    |
| Lighthouse SEO           | 100                    |
| Lighthouse Accessibility | 100                    |
| Tiempo de carga (LCP)    | < 2.5s                 |

---

**Hecho con ❤️ para facilitar cálculos matemáticos en línea**
