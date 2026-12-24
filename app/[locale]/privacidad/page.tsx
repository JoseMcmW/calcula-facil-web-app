import type { Metadata } from "next"
import { getDictionary } from "@/lib/getDictionary"
import { pageAlternates } from "@/lib/locale-path"
import type { Locale } from "@/config/i18n.config"
import { DATE_LOCALES } from "@/config/date-locales"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

/** Cambiar solo cuando cambie el contenido de la política */
const LAST_UPDATED = new Date(Date.UTC(2026, 11, 23))

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params
  const { privacyPage } = await getDictionary(locale)

  return {
    title: privacyPage.metaTitle,
    description: privacyPage.metaDescription,
    alternates: pageAlternates(locale, "/privacidad"),
  }
}

export default async function PrivacidadPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const { privacyPage } = await getDictionary(locale)
  const lastUpdated = LAST_UPDATED.toLocaleDateString(DATE_LOCALES[locale], { dateStyle: "long", timeZone: "UTC" })

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">{privacyPage.title}</h1>
        <p className="text-sm text-muted-foreground">
          {privacyPage.lastUpdatedLabel}
          {lastUpdated}
        </p>
      </div>

      <Card className="mb-8">
        <CardContent className="pt-6">
          <p className="text-muted-foreground leading-relaxed">{privacyPage.intro}</p>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {privacyPage.sections.map((section) => (
          <Card key={section.title}>
            <CardHeader>
              <CardTitle className="text-2xl">{section.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
              {section.links.length > 0 && (
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  {section.links.map((link) => (
                    <li key={link.url}>
                      <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-primary underline break-words">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
