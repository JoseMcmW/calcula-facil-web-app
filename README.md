# CalculaFácil - Calculadoras Online Gratuitas

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://calculadorafacilonline.com)
[![Built with Next.js](https://img.shields.io/badge/Built%20with-Next.js%2016-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.1+-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

## 🎯 Descripción

**CalculaFácil** es una plataforma web de calculadoras online gratuitas con 11 herramientas de cálculo precisas y fáciles de usar. Optimizada para SEO con arquitectura moderna en Next.js 16, TypeScript y Tailwind CSS.

**URL:** https://calculadorafacilonline.com

---

## ✨ Características Principales

### 🔢 Calculadoras Disponibles
1. **Calculadora de Porcentaje** - Porcentajes, aumentos y descuentos
2. **Calculadora de IMC** - Índice de Masa Corporal
3. **Calculadora de Interés Compuesto** - Crecimiento de inversiones
4. **Conversor de Divisas** - Tasas de cambio en tiempo real
5. **Calculadora Científica** - Operaciones avanzadas
6. **Conversor de Unidades** - Longitud, peso, temperatura, volumen
7. **Calculadora de Edad** - Edad exacta en años, meses, días
8. **Calculadora de Calorías** - Requerimiento calórico personalizado
9. **Calculadora de Propina** - Cálculo rápido de propinas
10. **Calculadora de Velocidad** - Conversión de velocidades
11. **Calculadora de Préstamo** - Cuotas mensuales y amortización

### 🚀 Características Técnicas
- ✅ **SEO Optimizado** - Sitemap dinámico, robots.txt, structured data
- ✅ **OG Images Dinámicas** - Vercel OG para previsualizaciones en redes
- ✅ **Google Analytics** - Rastreo de usuarios y comportamiento
- ✅ **Google AdSense** - Monetización con anuncios
- ✅ **Responsive Design** - Optimizado para móvil
- ✅ **Performance** - Optimizado con Turbopack
- ✅ **Accesibilidad** - WCAG 2.1 compliant
- ✅ **Tema Oscuro/Claro** - Soporte para modo oscuro

---

## 🛠️ Stack Tecnológico

### Frontend
- **Next.js 16** - React framework con SSR/SSG
- **React 19** - Componentes UI modernas
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Estilos utilitarios
- **shadcn/ui** - Componentes reutilizables

### Backend
- **Next.js API Routes** - Serverless functions
- **Edge Runtime** - Para OG image generation

### Herramientas de Deployment
- **Vercel** - Hosting y CI/CD
- **GitHub** - Control de versiones

### SEO & Analytics
- **Google Analytics 4** - Rastreo de usuarios
- **Google Search Console** - Monitoreo de búsqueda
- **Google AdSense** - Monetización

---

## 📦 Instalación

### Requisitos
- Node.js 18.17+
- npm o yarn

### Pasos

```bash
# Clonar repositorio
git clone https://github.com/JoseMcmW/calcula-facil-web-app.git
cd calcula-facil-web-app

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.local.example .env.local

# Ejecutar servidor de desarrollo
npm run dev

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
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=your_ga_id_here

# Google AdSense
NEXT_PUBLIC_GOOGLE_ADSENSE_ID=your_adsense_id_here

# Unirate API (para conversión de divisas)
UNIRATE_API_KEY=your_unirate_api_key_here

# Google Site Verification
GOOGLE_SITE_VERIFICATION=your_verification_code_here
```

**⚠️ IMPORTANTE:** Nunca commits archivos `.env` o `.env.local`. Estos contienen datos sensibles.

---

## 📁 Estructura del Proyecto

```
calcula-facil-web-app/
├── app/
│   ├── api/              # API routes
│   │   ├── og/          # OG image generation
│   │   ├── convert/     # Conversión de divisas
│   │   └── currencies/  # Tasas de cambio
│   ├── calculadoras/    # Páginas de calculadoras
│   │   ├── [slug]/      # Calculadora individual
│   │   └── page.tsx     # Listado de calculadoras
│   ├── faq/             # Preguntas frecuentes
│   ├── blog/            # Blog
│   ├── layout.tsx       # Layout principal
│   ├── page.tsx         # Homepage
│   ├── robots.ts        # SEO: robots.txt
│   └── sitemap.ts       # SEO: sitemap.xml
├── components/
│   ├── calculadoras/    # Componentes de calculadoras
│   ├── ui/              # Componentes shadcn/ui
│   ├── adsense-space.tsx    # Google AdSense
│   ├── google-analytics.tsx # Google Analytics
│   └── structured-data.tsx  # JSON-LD schemas
├── lib/
│   ├── og-utils.ts      # OG image utilities
│   └── ...
├── public/
│   ├── icons/           # Iconos del sitio
│   └── images/          # Imágenes
├── styles/
│   └── globals.css      # Estilos globales
├── .env.local           # Variables de entorno
├── next.config.mjs      # Configuración Next.js
├── tailwind.config.ts   # Configuración Tailwind
└── tsconfig.json        # Configuración TypeScript
```

---

## 🚀 Build & Deploy

### Build local
```bash
npm run build
npm start
```

### Deploy en Vercel
Conecta tu repositorio de GitHub a Vercel. Se deploya automáticamente en cada push a `main`.

**Dashboard:** https://vercel.com/dashboard

---

## 📊 SEO & Analytics

### Google Search Console
- **URL:** https://search.google.com/search-console
- **Sitemap:** https://calculadorafacilonline.com/sitemap.xml
- **Robots:** https://calculadorafacilonline.com/robots.txt

### Google Analytics
- **Dashboard:** https://analytics.google.com
- **Configurar en:** Variables de entorno `.env.local`

### Google AdSense
- **Dashboard:** https://adsense.google.com
- **Configurar en:** Variables de entorno `.env.local`

---

## 🎨 Personalización

### Cambiar dominio
Buscar y reemplazar `calculadorafacilonline.com` en:
- `app/layout.tsx`
- `app/sitemap.ts`
- `app/robots.ts`
- `components/structured-data.tsx`

### Agregar nueva calculadora
1. Crear componente en `components/calculadoras/`
2. Agregar entrada en `app/calculadoras/[slug]/page.tsx`
3. Actualizar `app/sitemap.ts`
4. Crear OG image metadata

---

## 🧪 Testing

```bash
# Tests unitarios
npm run test

# Coverage
npm run test:coverage

# E2E con Playwright
npm run test:e2e
npm run test:e2e:ui
```

---

## 📝 Próximos Pasos

Ver **[NEXT_STEPS.md](./NEXT_STEPS.md)** para:
- ✅ Esperar aprobación de Google AdSense
- ✅ Monitoreo de Google Search Console
- ✅ Validación de Rich Results
- ✅ Mejoras futuras
- 📊 KPIs a monitorear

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

## 📈 Estadísticas

| Métrica | Valor |
|---------|-------|
| Calculadoras | 11 |
| Páginas | 22 |
| TypeScript Coverage | 100% |
| Lighthouse Score | 90+ |
| SEO Score | 100 |
| Accessibility | 100 |

---

**Hecho con ❤️ para facilitar cálculos matemáticos en línea**
