/**
 * Terms and Conditions Page with i18n support
 * Página con términos legales con soporte multiidioma (5 idiomas: es, en, pt, fr, it)
 */

import type { Locale } from "@/config/i18n.config"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AdSenseSpace } from "@/components/adsense-space"
import { ADSENSE_SLOTS } from "@/lib/adsense"
import { AlertCircle, Scale } from "lucide-react"
import type { Metadata } from "next"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const baseUrl = locale === "es" ? "" : `/${locale}`

  const titles: Record<Locale, string> = {
    es: "Términos y Condiciones",
    en: "Terms and Conditions",
    pt: "Termos e Condições",
    fr: "Conditions d'Utilisation",
    it: "Termini e Condizioni",
  }

  const descriptions: Record<Locale, string> = {
    es: "Términos y condiciones de uso de CalculaFácil. Información legal sobre limitaciones de responsabilidad y propiedad intelectual.",
    en: "Terms and conditions of use of CalculaFácil. Legal information about liability limitations and intellectual property.",
    pt: "Termos e condições de uso do CalculaFácil. Informações legais sobre limitações de responsabilidade e propriedade intelectual.",
    fr: "Conditions d'utilisation de CalculaFácil. Informations juridiques sur les limitations de responsabilité et la propriété intellectuelle.",
    it: "Termini e condizioni di utilizzo di CalculaFácil. Informazioni legali sulle limitazioni di responsabilità e la proprietà intellettuale.",
  }

  return {
    title: titles[locale],
    description: descriptions[locale],
    alternates: {
      canonical: `https://calculadorafacilonline.com${baseUrl}/terminos`,
      languages: {
        es: "https://calculadorafacilonline.com/terminos",
        en: "https://calculadorafacilonline.com/en/terminos",
        pt: "https://calculadorafacilonline.com/pt/terminos",
        fr: "https://calculadorafacilonline.com/fr/terminos",
        it: "https://calculadorafacilonline.com/it/terminos",
      },
    },
  }
}

export default async function TermsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params

  // Títulos por idioma
  const titles: Record<Locale, string> = {
    es: "Términos y Condiciones",
    en: "Terms and Conditions",
    pt: "Termos e Condições",
    fr: "Conditions d'Utilisation",
    it: "Termini e Condizioni",
  }

  // Etiquetas "Última actualización" por idioma
  const lastUpdatedLabels: Record<Locale, string> = {
    es: "Última actualización: ",
    en: "Last updated: ",
    pt: "Última atualização: ",
    fr: "Dernière mise à jour : ",
    it: "Ultimo aggiornamento: ",
  }

  // Locales para toLocaleDateString
  const dateLocales: Record<Locale, string> = {
    es: "es-ES",
    en: "en-US",
    pt: "pt-BR",
    fr: "fr-FR",
    it: "it-IT",
  }

  // Textos de introducción por idioma
  const introTexts: Record<Locale, string> = {
    es: "Bienvenido a CalculaFácil. Al acceder y utilizar este sitio web, aceptas cumplir con los siguientes términos y condiciones. Si no estás de acuerdo con alguno de estos términos, te recomendamos no utilizar nuestros servicios.",
    en: "Welcome to CalculaFácil. By accessing and using this website, you agree to comply with the following terms and conditions. If you do not agree with any of these terms, we recommend not using our services.",
    pt: "Bem-vindo ao CalculaFácil. Ao acessar e usar este website, você concorda em cumprir os seguintes termos e condições. Se você não concordar com algum desses termos, recomendamos que você não use nossos serviços.",
    fr: "Bienvenue sur CalculaFácil. En accédant et en utilisant ce site Web, vous acceptez de respecter les conditions générales suivantes. Si vous n'êtes pas d'accord avec l'une de ces conditions, nous vous recommandons de ne pas utiliser nos services.",
    it: "Benvenuto a CalculaFácil. Accedendo e utilizzando questo sito Web, accetti di conformarti ai seguenti termini e condizioni. Se non sei d'accordo con uno qualsiasi di questi termini, ti consigliamo di non utilizzare i nostri servizi.",
  }

  // Textos de contacto por idioma
  const contactTexts: Record<Locale, string> = {
    es: "Si tienes preguntas sobre estos términos, contáctanos. Nos reservamos el derecho de actualizar estos términos en cualquier momento. Los cambios entrarán en vigor cuando se publiquen en esta página.",
    en: "If you have questions about these terms, contact us. We reserve the right to update these terms at any time. Changes will become effective when posted on this page.",
    pt: "Se você tiver dúvidas sobre estes termos, entre em contato conosco. Nos reservamos o direito de atualizar estes termos a qualquer momento. As alterações entrarão em vigor quando publicadas nesta página.",
    fr: "Si vous avez des questions sur ces conditions, contactez-nous. Nous nous réservons le droit de mettre à jour ces conditions à tout moment. Les modifications prendront effet lorsqu'elles seront publiées sur cette page.",
    it: "Se hai domande su questi termini, contattaci. Ci riserviamo il diritto di aggiornare questi termini in qualsiasi momento. Le modifiche diverranno effettive quando pubblicate su questa pagina.",
  }

  // Secciones por idioma
  const sectionsByLocale: Record<Locale, Array<{ title: string; content: string }>> = {
    es: [
      {
        title: "Aceptación de Términos",
        content:
          "Al acceder y utilizar CalculaFácil, aceptas cumplir con estos términos y condiciones. Si no estás de acuerdo, no debes utilizar nuestros servicios.",
      },
      {
        title: "Descripción del Servicio",
        content:
          "CalculaFácil proporciona herramientas de cálculo online gratuitas diseñadas para realizar operaciones matemáticas, financieras y de conversión. Nuestro objetivo es ofrecer soluciones precisas y de fácil acceso.",
      },
      {
        title: "Limitación de Responsabilidad",
        content:
          "CalculaFácil se proporciona 'tal cual'. No garantizamos la precisión perfecta de todos los cálculos en todas las circunstancias. Aunque hacemos nuestro mejor esfuerzo, no somos responsables de errores, omisiones o daños derivados del uso de nuestras herramientas.",
      },
      {
        title: "Uso Permitido",
        content:
          "Puedes usar CalculaFácil para fines personales, educativos y profesionales. No está permitido: reproducir, distribuir o vender nuestras herramientas sin autorización, usar herramientas automatizadas para acceder al sitio, o intentar interferir con su funcionamiento.",
      },
      {
        title: "Privacidad",
        content:
          "No recopilamos datos personales mediante nuestras calculadoras. Todos los cálculos se realizan localmente en tu navegador. No compartimos información con terceros.",
      },
    ],
    en: [
      {
        title: "Acceptance of Terms",
        content:
          "By accessing and using CalculaFácil, you agree to comply with these terms and conditions. If you do not agree, you should not use our services.",
      },
      {
        title: "Service Description",
        content:
          "CalculaFácil provides free online calculation tools designed to perform mathematical, financial, and conversion operations. Our goal is to provide accurate and easily accessible solutions.",
      },
      {
        title: "Limitation of Liability",
        content:
          "CalculaFácil is provided 'as is'. We do not guarantee perfect accuracy of all calculations in all circumstances. Although we do our best, we are not responsible for errors, omissions, or damages resulting from the use of our tools.",
      },
      {
        title: "Permitted Use",
        content:
          "You can use CalculaFácil for personal, educational, and professional purposes. Not permitted: reproduce, distribute, or sell our tools without authorization, use automated tools to access the site, or attempt to interfere with its operation.",
      },
      {
        title: "Privacy",
        content:
          "We do not collect personal data through our calculators. All calculations are performed locally in your browser. We do not share information with third parties.",
      },
    ],
    pt: [
      {
        title: "Aceitação dos Termos",
        content:
          "Ao acessar e usar o CalculaFácil, você concorda em cumprir estes termos e condições. Se você não concordar, não deve usar nossos serviços.",
      },
      {
        title: "Descrição do Serviço",
        content:
          "O CalculaFácil fornece ferramentas de cálculo online gratuitas projetadas para realizar operações matemáticas, financeiras e de conversão. Nosso objetivo é fornecer soluções precisas e facilmente acessíveis.",
      },
      {
        title: "Limitação de Responsabilidade",
        content:
          "O CalculaFácil é fornecido 'como está'. Não garantimos a precisão perfeita de todos os cálculos em todas as circunstâncias. Embora façamos o nosso melhor, não somos responsáveis por erros, omissões ou danos resultantes do uso de nossas ferramentas.",
      },
      {
        title: "Uso Permitido",
        content:
          "Você pode usar o CalculaFácil para fins pessoais, educacionais e profissionais. Não é permitido: reproduzir, distribuir ou vender nossas ferramentas sem autorização, usar ferramentas automatizadas para acessar o site, ou tentar interferir em seu funcionamento.",
      },
      {
        title: "Privacidade",
        content:
          "Não coletamos dados pessoais através de nossas calculadoras. Todos os cálculos são realizados localmente no seu navegador. Não compartilhamos informações com terceiros.",
      },
    ],
    fr: [
      {
        title: "Acceptation des Conditions",
        content:
          "En accédant à et en utilisant CalculaFácil, vous acceptez de respecter ces conditions générales. Si vous n'acceptez pas, vous ne devriez pas utiliser nos services.",
      },
      {
        title: "Description du Service",
        content:
          "CalculaFácil fournit des outils de calcul en ligne gratuits conçus pour effectuer des opérations mathématiques, financières et de conversion. Notre objectif est de fournir des solutions précises et facilement accessibles.",
      },
      {
        title: "Limitation de Responsabilité",
        content:
          "CalculaFácil est fourni 'tel quel'. Nous ne garantissons pas la précision parfaite de tous les calculs dans toutes les circonstances. Bien que nous fassions de notre mieux, nous ne sommes pas responsables des erreurs, omissions ou dommages résultant de l'utilisation de nos outils.",
      },
      {
        title: "Utilisation Autorisée",
        content:
          "Vous pouvez utiliser CalculaFácil à des fins personnelles, éducatives et professionnelles. Non autorisé : reproduire, distribuer ou vendre nos outils sans autorisation, utiliser des outils automatisés pour accéder au site, ou tenter d'interférer avec son fonctionnement.",
      },
      {
        title: "Confidentialité",
        content:
          "Nous ne collectons pas de données personnelles via nos calculatrices. Tous les calculs sont effectués localement dans votre navigateur. Nous ne partageons pas d'informations avec des tiers.",
      },
    ],
    it: [
      {
        title: "Accettazione dei Termini",
        content:
          "Accedendo e utilizzando CalculaFácil, accetti di conformarti a questi termini e condizioni. Se non sei d'accordo, non devi utilizzare i nostri servizi.",
      },
      {
        title: "Descrizione del Servizio",
        content:
          "CalculaFácil fornisce strumenti di calcolo online gratuiti progettati per eseguire operazioni matematiche, finanziarie e di conversione. Il nostro obiettivo è fornire soluzioni precise e facilmente accessibili.",
      },
      {
        title: "Limitazione di Responsabilità",
        content:
          "CalculaFácil è fornito 'così com'è'. Non garantiamo la precisione perfetta di tutti i calcoli in tutte le circostanze. Sebbene facciamo del nostro meglio, non siamo responsabili di errori, omissioni o danni derivanti dall'uso dei nostri strumenti.",
      },
      {
        title: "Utilizzo Consentito",
        content:
          "Puoi utilizzare CalculaFácil per scopi personali, educativi e professionali. Non consentito: riprodurre, distribuire o vendere i nostri strumenti senza autorizzazione, utilizzare strumenti automatizzati per accedere al sito o tentare di interferire con il suo funzionamento.",
      },
      {
        title: "Privacy",
        content:
          "Non raccogliamo dati personali attraverso le nostre calcolatrici. Tutti i calcoli vengono eseguiti localmente nel tuo browser. Non condividiamo informazioni con terze parti.",
      },
    ],
  }

  const sections = sectionsByLocale[locale]

  return (
    <>
      <main className="flex-1">
        <section className="container mx-auto px-4 py-16">
          <div className="mx-auto max-w-4xl">
            {/* Header */}
            <div className="mb-12 text-center">
              <h1 className="mb-4 text-4xl font-bold text-balance">
                {titles[locale]}
              </h1>
              <p className="text-lg text-muted-foreground text-pretty">
                {lastUpdatedLabels[locale]}
                {new Date().toLocaleDateString(dateLocales[locale], {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>

            {/* Ads - Leaderboard */}
            <div className="mb-8 flex justify-center">
              <AdSenseSpace size="leaderboard" adSlot={ADSENSE_SLOTS.CONTENT.LEADERBOARD} />
            </div>

            {/* Introduction */}
            <Card className="mb-6">
              <CardContent className="pt-6">
                <p className="text-muted-foreground leading-relaxed">
                  {introTexts[locale]}
                </p>
              </CardContent>
            </Card>

            {/* Sections */}
            {sections.map((section, index) => (
              <>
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
                {/* Ads - Rectangle after every 2 sections */}
                {(index + 1) % 2 === 0 && index < sections.length - 1 && (
                  <div key={`ad-${index}`} className="mb-8 flex justify-center">
                    <AdSenseSpace size="rectangle" adSlot={ADSENSE_SLOTS.CONTENT.RECTANGLE} />
                  </div>
                )}
              </>
            ))}

            {/* Ads - Rectangle before Contact */}
            <div className="mb-8 flex justify-center">
              <AdSenseSpace size="rectangle" adSlot={ADSENSE_SLOTS.CONTENT.RECTANGLE} />
            </div>

            {/* Contact */}
            <Card className="mb-6 bg-muted/50">
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">
                  {contactTexts[locale]}
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </>
  )
}
