/**
 * FAQ Page with i18n support
 * Preguntas frecuentes con FAQ Schema para featured snippets
 * 12 preguntas en 5 idiomas (es, en, pt, fr, it)
 */

import type { Locale } from "@/config/i18n.config"
import { FAQSchema } from "@/components/structured-data"
import { AdSenseSpace } from "@/components/adsense-space"
import { ADSENSE_SLOTS } from "@/lib/adsense"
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
  const baseUrl = locale === "es" ? "" : `/${locale}`

  const titles: Record<Locale, string> = {
    es: "Preguntas Frecuentes (FAQ)",
    en: "Frequently Asked Questions (FAQ)",
    pt: "Perguntas Frequentes (FAQ)",
    fr: "Questions Fréquemment Posées (FAQ)",
    it: "Domande Frequenti (FAQ)",
  }

  const descriptions: Record<Locale, string> = {
    es: "Encuentra respuestas a las preguntas más comunes sobre nuestras calculadoras online. Aprende cómo usar cada herramienta de manera efectiva.",
    en: "Find answers to the most common questions about our online calculators. Learn how to use each tool effectively.",
    pt: "Encontre respostas para as perguntas mais comuns sobre nossas calculadoras online. Aprenda como usar cada ferramenta de forma eficaz.",
    fr: "Trouvez des réponses aux questions les plus fréquemment posées sur nos calculatrices en ligne. Apprenez à utiliser efficacement chaque outil.",
    it: "Trova risposte alle domande più frequenti sulle nostre calcolatrici online. Impara come usare efficacemente ogni strumento.",
  }

  return {
    title: titles[locale],
    description: descriptions[locale],
    alternates: {
      canonical: `https://calculadorafacilonline.com${baseUrl}/faq`,
      languages: {
        es: "https://calculadorafacilonline.com/faq",
        en: "https://calculadorafacilonline.com/en/faq",
        pt: "https://calculadorafacilonline.com/pt/faq",
        fr: "https://calculadorafacilonline.com/fr/faq",
        it: "https://calculadorafacilonline.com/it/faq",
      },
    },
  }
}

export default async function FAQPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const faqs = faqData[locale]

  const titles: Record<Locale, string> = {
    es: "Preguntas Frecuentes",
    en: "Frequently Asked Questions",
    pt: "Perguntas Frequentes",
    fr: "Questions Fréquemment Posées",
    it: "Domande Frequenti",
  }

  const subtitles: Record<Locale, string> = {
    es: "Encuentra respuestas a las preguntas más comunes sobre CalculaFácil",
    en: "Find answers to the most common questions about CalculaFácil",
    pt: "Encontre respostas para as perguntas mais comuns sobre CalculaFácil",
    fr: "Trouvez des réponses aux questions les plus fréquemment posées sur CalculaFácil",
    it: "Trova risposte alle domande più frequenti su CalculaFácil",
  }

  const noAnswerTitles: Record<Locale, string> = {
    es: "¿No encuentras lo que buscas?",
    en: "Can't find what you're looking for?",
    pt: "Não encontra o que procura?",
    fr: "Vous ne trouvez pas ce que vous cherchez?",
    it: "Non trovi quello che stai cercando?",
  }

  const noAnswerDescriptions: Record<Locale, string> = {
    es: "Explora todas nuestras calculadoras disponibles para encontrar la herramienta que necesitas.",
    en: "Explore all our available calculators to find the tool you need.",
    pt: "Explore todas as nossas calculadoras disponíveis para encontrar a ferramenta que você precisa.",
    fr: "Explorez toutes nos calculatrices disponibles pour trouver l'outil dont vous avez besoin.",
    it: "Esplora tutte le nostre calcolatrici disponibili per trovare lo strumento di cui hai bisogno.",
  }

  return (
    <>
      {/* FAQ Schema for SEO */}
      <FAQSchema faqs={faqs} />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border bg-muted/30 py-12">
          <div className="container mx-auto px-4">
            <h1 className="mb-4 text-4xl font-bold text-balance">{titles[locale]}</h1>
            <p className="text-lg text-muted-foreground text-pretty">{subtitles[locale]}</p>
          </div>
        </section>

        {/* Ads - Leaderboard */}
        <section className="border-b border-border py-6">
          <div className="container mx-auto px-4">
            <div className="flex justify-center">
              <AdSenseSpace size="leaderboard" adSlot={ADSENSE_SLOTS.CONTENT.LEADERBOARD} />
            </div>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="container mx-auto px-4 py-12">
          <div className="mx-auto max-w-3xl">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <>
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
                  {/* Ads - Rectangle after every 3 FAQs */}
                  {(index + 1) % 3 === 0 && index < faqs.length - 1 && (
                    <div key={`ad-${index}`} className="my-8 flex justify-center">
                      <AdSenseSpace size="rectangle" adSlot={ADSENSE_SLOTS.CONTENT.RECTANGLE} />
                    </div>
                  )}
                </>
              ))}
            </Accordion>

            {/* Ads - Rectangle before Additional Help */}
            <div className="my-8 flex justify-center">
              <AdSenseSpace size="rectangle" adSlot={ADSENSE_SLOTS.CONTENT.RECTANGLE} />
            </div>

            {/* Additional Help */}
            <div className="mt-8 rounded-lg border border-border bg-muted/50 p-8 text-center">
              <h3 className="mb-2 text-xl font-semibold">{noAnswerTitles[locale]}</h3>
              <p className="text-muted-foreground">{noAnswerDescriptions[locale]}</p>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
