/**
 * Language Switcher Component
 * Selector de idioma con dropdown
 * Permite cambiar entre es, en, pt, fr, it
 */

"use client"

import { usePathname, useRouter } from "next/navigation"
import { Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Locale } from "@/config/i18n.config"
import { useMounted } from "@/hooks/use-mounted"

interface LanguageSwitcherProps {
  currentLocale: Locale
}

const languages: { code: Locale; name: string; flag: string }[] = [
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "pt", name: "Português", flag: "🇧🇷" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "it", name: "Italiano", flag: "🇮🇹" },
]

export function LanguageSwitcher({ currentLocale }: LanguageSwitcherProps) {
  const pathname = usePathname()
  const router = useRouter()
  const mounted = useMounted()

  const handleLanguageChange = (newLocale: Locale) => {
    if (newLocale === currentLocale) return

    // Remover el locale actual del pathname
    let newPathname = pathname
    if (pathname.startsWith(`/${currentLocale}`)) {
      newPathname = pathname.slice(currentLocale.length + 1) || "/"
    }

    // Agregar el nuevo locale si no es español (default)
    if (newLocale === "es") {
      router.push(newPathname === "/" ? "/" : newPathname)
    } else {
      router.push(`/${newLocale}${newPathname === "/" ? "" : newPathname}`)
    }
  }

  const currentLanguage = languages.find((lang) => lang.code === currentLocale)
  // En móvil el botón solo muestra un icono, así que necesita nombre accesible
  const ariaLabel = `Idioma / Language: ${currentLanguage?.name}`

  if (!mounted) {
    return (
      <Button variant="ghost" size="sm" className="gap-2" aria-label={ariaLabel} disabled>
        <Globe className="h-4 w-4" />
        <span className="hidden sm:inline text-xs font-medium">{currentLanguage?.flag}</span>
      </Button>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2" aria-label={ariaLabel}>
          <Globe className="h-4 w-4" />
          <span className="hidden sm:inline text-xs font-medium">{currentLanguage?.flag}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            className={`cursor-pointer ${lang.code === currentLocale ? "bg-accent" : ""}`}
          >
            <span className="mr-2">{lang.flag}</span>
            <span>{lang.name}</span>
            {lang.code === currentLocale && <span className="ml-auto text-xs">✓</span>}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
