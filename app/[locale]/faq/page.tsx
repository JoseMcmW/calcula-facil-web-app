/**
 * FAQ Page with i18n support
 * Preguntas frecuentes con FAQ Schema para featured snippets
 * 12 preguntas en 5 idiomas (es, en, pt, fr, it)
 */

import { getDictionary } from "@/lib/getDictionary"
import { localePrefix } from "@/lib/locale-path"
import type { Locale } from "@/config/i18n.config"
import { FAQSchema } from "@/components/structured-data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import type { Metadata } from "next"
import { faqData } from "@/lib/faqData"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const baseUrl = localePrefix(locale)
  const { faqPage } = await getDictionary(locale)


  return {
    title: faqPage.metaTitle,
    description: faqPage.metaDescription,
    alternates: {
      canonical: `https://calcula-facil-app.vercel.app${baseUrl}/faq`,
      languages: {
        es: "https://calcula-facil-app.vercel.app/faq",
        en: "https://calcula-facil-app.vercel.app/en/faq",
        pt: "https://calcula-facil-app.vercel.app/pt/faq",
        fr: "https://calcula-facil-app.vercel.app/fr/faq",
        it: "https://calcula-facil-app.vercel.app/it/faq",
      },
    },
  }
}

export default async function FAQPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const faqs = faqData[locale]
  const { faqPage } = await getDictionary(locale)


  return (
    <>
      {/* FAQ Schema for SEO */}
      <FAQSchema faqs={faqs} />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border bg-muted/30 py-12">
          <div className="container mx-auto px-4">
            <h1 className="mb-4 text-4xl font-bold text-balance">{faqPage.title}</h1>
            <p className="text-lg text-muted-foreground text-pretty">{faqPage.subtitle}</p>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="container mx-auto px-4 py-12">
          <div className="mx-auto max-w-3xl">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="rounded-lg border border-border bg-card px-6"
                  >
                    <AccordionTrigger className="text-left hover:no-underline">
                      <h2 className="text-lg font-semibold">{faq.question}</h2>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pt-2 pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
              ))}
            </Accordion>

            {/* Additional Help */}
            <div className="mt-8 rounded-lg border border-border bg-muted/50 p-8 text-center">
              <h3 className="mb-2 text-xl font-semibold">{faqPage.noAnswerTitle}</h3>
              <p className="text-muted-foreground">{faqPage.noAnswerDescription}</p>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
