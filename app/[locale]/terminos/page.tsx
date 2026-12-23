/**
 * Terms and Conditions Page with i18n support
 * Página con términos legales con soporte multiidioma (5 idiomas: es, en, pt, fr, it)
 */

import { getDictionary } from "@/lib/getDictionary"
import { DATE_LOCALES } from "@/config/date-locales"
import { localePrefix } from "@/lib/locale-path"
import type { Locale } from "@/config/i18n.config"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, Scale } from "lucide-react"
import type { Metadata } from "next"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const baseUrl = localePrefix(locale)
  const { termsPage } = await getDictionary(locale)


  return {
    title: termsPage.title,
    description: termsPage.metaDescription,
    alternates: {
      canonical: `https://calcula-facil-app.vercel.app${baseUrl}/terminos`,
      languages: {
        es: "https://calcula-facil-app.vercel.app/terminos",
        en: "https://calcula-facil-app.vercel.app/en/terminos",
        pt: "https://calcula-facil-app.vercel.app/pt/terminos",
        fr: "https://calcula-facil-app.vercel.app/fr/terminos",
        it: "https://calcula-facil-app.vercel.app/it/terminos",
      },
    },
  }
}

export default async function TermsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params


  const { termsPage } = await getDictionary(locale)

  return (
    <>
      <main className="flex-1">
        <section className="container mx-auto px-4 py-16">
          <div className="mx-auto max-w-4xl">
            {/* Header */}
            <div className="mb-12 text-center">
              <h1 className="mb-4 text-4xl font-bold text-balance">
                {termsPage.title}
              </h1>
              <p className="text-lg text-muted-foreground text-pretty">
                {termsPage.lastUpdated}
                {new Date().toLocaleDateString(DATE_LOCALES[locale], {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>

            {/* Introduction */}
            <Card className="mb-6">
              <CardContent className="pt-6">
                <p className="text-muted-foreground leading-relaxed">
                  {termsPage.intro}
                </p>
              </CardContent>
            </Card>

            {/* Sections */}
            {termsPage.sections.map((section, index) => (
                <Card key={index} className="mb-6">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      {index === 2 ? (
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400">
                          <AlertCircle className="h-5 w-5" />
                        </div>
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                          <Scale className="h-5 w-5" />
                        </div>
                      )}
                      <CardTitle>{section.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                  </CardContent>
                </Card>
            ))}

            {/* Contact */}
            <Card className="mb-6 bg-muted/50">
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">
                  {termsPage.contact}
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </>
  )
}
