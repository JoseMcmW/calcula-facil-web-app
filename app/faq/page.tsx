/**
 * FAQ Page
 * Preguntas frecuentes con FAQ Schema para featured snippets
 */

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FAQSchema } from "@/components/structured-data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Preguntas Frecuentes (FAQ)",
  description:
    "Encuentra respuestas a las preguntas más comunes sobre nuestras calculadoras online. Aprende cómo usar cada herramienta de manera efectiva.",
  alternates: {
    canonical: "https://calculadorafacilonline.com/faq",
  },
  openGraph: {
    title: "Preguntas Frecuentes | CalculaFácil",
    description:
      "Encuentra respuestas a las preguntas más comunes sobre nuestras calculadoras online. Aprende cómo usar cada herramienta de manera efectiva.",
    url: "https://calculadorafacilonline.com/faq",
    type: "website",
    images: [
      {
        url: "/api/og?type=faq&title=Preguntas%20Frecuentes&description=Encuentra%20respuestas%20a%20tus%20dudas",
        width: 1200,
        height: 630,
        alt: "Preguntas Frecuentes - CalculaFácil",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Preguntas Frecuentes | CalculaFácil",
    description:
      "Encuentra respuestas a las preguntas más comunes sobre nuestras calculadoras online.",
    images: ["/api/og?type=faq&title=Preguntas%20Frecuentes&description=Encuentra%20respuestas%20a%20tus%20dudas"],
  },
}

const faqs = [
  {
    question: "¿Son gratuitas todas las calculadoras?",
    answer:
      "Sí, todas las calculadoras de CalculaFácil son 100% gratuitas. No requieren registro, suscripción ni tienen límites de uso. Puedes usarlas cuantas veces necesites sin costo alguno.",
  },
  {
    question: "¿Necesito crear una cuenta para usar las calculadoras?",
    answer:
      "No, no necesitas crear ninguna cuenta. Todas las calculadoras funcionan directamente desde tu navegador sin necesidad de registro. Simplemente ingresa los datos y obtén los resultados al instante.",
  },
  {
    question: "¿Son precisos los cálculos?",
    answer:
      "Sí, todas nuestras calculadoras utilizan fórmulas matemáticas estándar y han sido probadas exhaustivamente. Los resultados son precisos y confiables para uso personal, educativo o profesional.",
  },
  {
    question: "¿Cómo funciona la calculadora de IMC?",
    answer:
      "La calculadora de IMC (Índice de Masa Corporal) usa la fórmula: IMC = peso (kg) / altura (m)². Solo ingresa tu peso en kilogramos y tu altura en centímetros, y la calculadora te mostrará tu IMC junto con la categoría correspondiente según los estándares de la OMS.",
  },
  {
    question: "¿Cómo calcular el porcentaje de descuento?",
    answer:
      'Para calcular un descuento, usa la calculadora de porcentaje. Selecciona la pestaña "Aumento/Desc.", ingresa el precio original y el porcentaje de descuento. La calculadora te mostrará automáticamente el precio final después del descuento.',
  },
  {
    question: "¿La calculadora de préstamos incluye tabla de amortización?",
    answer:
      "Sí, nuestra calculadora de préstamos genera una tabla de amortización completa que muestra mes por mes el desglose de capital, intereses y saldo pendiente. Esto te ayuda a entender exactamente cómo se pagará tu préstamo.",
  },
  {
    question: "¿Qué monedas soporta el conversor de divisas?",
    answer:
      "El conversor de divisas soporta las principales monedas mundiales incluyendo USD (Dólar), EUR (Euro), MXN (Peso Mexicano), ARS (Peso Argentino), GBP (Libra Esterlina), JPY (Yen Japonés) y muchas más. Las tasas de cambio se actualizan regularmente.",
  },
  {
    question: "¿Puedo usar las calculadoras en mi móvil?",
    answer:
      "Sí, todas las calculadoras están optimizadas para dispositivos móviles. Funcionan perfectamente en smartphones y tablets con cualquier navegador moderno (Chrome, Safari, Firefox, etc.).",
  },
  {
    question: "¿Guardan mis datos las calculadoras?",
    answer:
      "No, no guardamos ninguno de tus datos. Todos los cálculos se realizan localmente en tu navegador. Tu información y resultados son completamente privados y no se almacenan en nuestros servidores.",
  },
  {
    question: "¿Cómo calcular las calorías diarias que necesito?",
    answer:
      "Usa nuestra calculadora de calorías que utiliza la fórmula Mifflin-St Jeor. Ingresa tu sexo, edad, peso, altura y nivel de actividad física. La calculadora te mostrará tu TMB (Tasa Metabólica Basal) y tus calorías diarias recomendadas según tu objetivo (mantener, perder o ganar peso).",
  },
  {
    question: "¿Qué es el interés compuesto y cómo calcularlo?",
    answer:
      'El interés compuesto es cuando los intereses generados se añaden al capital inicial y también generan intereses. Nuestra calculadora usa la fórmula: M = C × (1 + r)^t, donde C es el capital inicial, r es la tasa de interés y t es el tiempo. Simplemente ingresa tus datos y obtén el resultado con desglose año por año.',
  },
  {
    question: "¿Las calculadoras funcionan sin conexión a internet?",
    answer:
      "La mayoría de las calculadoras funcionan sin conexión una vez cargada la página. Sin embargo, el conversor de divisas requiere conexión a internet para obtener las tasas de cambio actualizadas en tiempo real.",
  },
]

export default function FAQPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* FAQ Schema for SEO */}
      <FAQSchema faqs={faqs} />

      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border bg-muted/30 py-12">
          <div className="container mx-auto px-4">
            <h1 className="mb-4 text-4xl font-bold text-balance">Preguntas Frecuentes</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Encuentra respuestas a las preguntas más comunes sobre CalculaFácil
            </p>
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
            <div className="mt-12 rounded-lg border border-border bg-muted/50 p-8 text-center">
              <h3 className="mb-2 text-xl font-semibold">¿No encuentras lo que buscas?</h3>
              <p className="text-muted-foreground">
                Explora todas nuestras calculadoras o visita nuestro blog para más información y guías detalladas.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

