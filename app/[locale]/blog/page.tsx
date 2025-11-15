/**
 * Blog Page with i18n support
 * Página de blog para contenido SEO con soporte multiidioma (5 idiomas: es, en, pt, fr, it)
 */

import type { Locale } from "@/config/i18n.config"
import type { Metadata } from "next"
import { getDictionary } from "@/lib/getDictionary"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const baseUrl = locale === "es" ? "" : `/${locale}`

  const titles: Record<Locale, string> = {
    es: "Blog - CalculaFácil",
    en: "Blog - CalculaFácil",
    pt: "Blog - CalculaFácil",
    fr: "Blog - CalculaFácil",
    it: "Blog - CalculaFácil",
  }

  const descriptions: Record<Locale, string> = {
    es: "Artículos, guías y consejos sobre calculadoras y matemáticas.",
    en: "Articles, guides and tips about calculators and mathematics.",
    pt: "Artigos, guias e dicas sobre calculadoras e matemática.",
    fr: "Articles, guides et conseils sur les calculatrices et les mathématiques.",
    it: "Articoli, guide e suggerimenti su calcolatrici e matematica.",
  }

  return {
    title: titles[locale],
    description: descriptions[locale],
    alternates: {
      canonical: `https://calculadorafacilonline.com${baseUrl}/blog`,
      languages: {
        es: "https://calculadorafacilonline.com/blog",
        en: "https://calculadorafacilonline.com/en/blog",
        pt: "https://calculadorafacilonline.com/pt/blog",
        fr: "https://calculadorafacilonline.com/fr/blog",
        it: "https://calculadorafacilonline.com/it/blog",
      },
    },
  }
}

export default async function BlogPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const dictionary = await getDictionary(locale)

  const titles: Record<Locale, string> = {
    es: "Blog",
    en: "Blog",
    pt: "Blog",
    fr: "Blog",
    it: "Blog",
  }

  const descriptions: Record<Locale, string> = {
    es: "Próximamente: artículos y guías sobre calculadoras y matemáticas.",
    en: "Coming soon: articles and guides about calculators and mathematics.",
    pt: "Em breve: artigos e guias sobre calculadoras e matemática.",
    fr: "Bientôt: articles et guides sur les calculatrices et les mathématiques.",
    it: "Prossimamente: articoli e guide su calcolatrici e matematica.",
  }

  return (
    <>
      <main className="flex-1">
        <section className="container mx-auto px-4 py-16">
          <h1 className="mb-4 text-4xl font-bold">
            {titles[locale]}
          </h1>
          <p className="text-muted-foreground">
            {descriptions[locale]}
          </p>
        </section>
      </main>
    </>
  )
}
