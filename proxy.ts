/**
 * Middleware para manejo de internacionalización
 * Según documentación oficial de Next.js:
 * "Check if there is any supported locale in the pathname"
 * Detecta el idioma preferido del navegador y redirige apropiadamente
 */

import { NextRequest, NextResponse } from "next/server"
import { i18n } from "./config/i18n.config"

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Verifica si el pathname ya contiene un locale soportado
  const pathnameHasLocale = i18n.locales.some((locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`)

  if (pathnameHasLocale) {
    return NextResponse.next()
  }

  // Si no hay locale en el pathname, detectar el idioma preferido
  const locale = getLocaleFromRequest(request)

  // Redirigir al idioma detectado
  return NextResponse.redirect(new URL(`/${locale}${pathname}`, request.url))
}

/**
 * Detecta el locale preferido del usuario basándose en:
 * 1. Header Accept-Language del navegador
 * 2. Locale por defecto si no se detecta ninguno
 */
function getLocaleFromRequest(request: NextRequest): string {
  const acceptLanguage = request.headers.get("accept-language")

  if (!acceptLanguage) {
    return i18n.defaultLocale
  }

  // Parsear el header Accept-Language
  // Formato: "es-ES,es;q=0.9,en;q=0.8"
  const languages = acceptLanguage
    .split(",")
    .map((lang) => {
      const [code] = lang.split(";")
      return code.trim().toLowerCase()
    })

  // Buscar un idioma soportado en orden de preferencia
  for (const lang of languages) {
    // Intentar con el código completo (ej: es-ES)
    if (i18n.locales.includes(lang as never)) {
      return lang
    }

    // Intentar con solo el idioma (ej: es de es-ES)
    const langCode = lang.split("-")[0]
    if (i18n.locales.includes(langCode as never)) {
      return langCode
    }
  }

  return i18n.defaultLocale
}

export const config = {
  // Configurar rutas que NOT deben pasar por el middleware
  matcher: [
    /*
     * Hacer match de todas las rutas de requests EXCEPTO:
     * - _next/static (archivos estáticos)
     * - _next/image (archivos de optimización de imagen)
     * - api/* (rutas de API)
     * - favicon.ico (archivo favicon)
     * - archivos de la carpeta public (png, jpg, svg, txt, etc)
     */
    "/((?!_next/static|_next/image|api|favicon.ico|.*\\.png|.*\\.jpg|.*\\.jpeg|.*\\.gif|.*\\.svg|.*\\.txt|.*\\.xml).*)",
  ],
}
