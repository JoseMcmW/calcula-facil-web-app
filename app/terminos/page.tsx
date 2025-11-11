/**
 * Términos y Condiciones
 * Página con términos legales, limitaciones de responsabilidad y propiedad intelectual
 */

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, Scale, Shield, FileText, Users } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description:
    "Términos y condiciones de uso de CalculaFácil. Información legal sobre limitaciones de responsabilidad y propiedad intelectual.",
}

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <section className="container mx-auto px-4 py-16">
          <div className="mx-auto max-w-4xl">
            {/* Encabezado */}
            <div className="mb-12 text-center">
              <h1 className="mb-4 text-4xl font-bold text-balance">Términos y Condiciones</h1>
              <p className="text-lg text-muted-foreground text-pretty">
                Última actualización:{" "}
                {new Date().toLocaleDateString("es-ES", { year: "numeric", month: "long", day: "numeric" })}
              </p>
            </div>

            {/* Introducción */}
            <Card className="mb-6">
              <CardContent className="pt-6">
                <p className="text-muted-foreground leading-relaxed">
                  Bienvenido a <strong>CalculaFácil</strong>. Al acceder y utilizar este sitio web, aceptas cumplir con
                  los siguientes términos y condiciones. Si no estás de acuerdo con alguno de estos términos, te
                  recomendamos no utilizar nuestros servicios.
                </p>
              </CardContent>
            </Card>

            {/* Aviso Legal y Limitación de Responsabilidad */}
            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400">
                    <AlertCircle className="h-5 w-5" />
                  </div>
                  <CardTitle>Aviso Legal sobre los Resultados</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  <strong>
                    Los resultados proporcionados por las calculadoras de este sitio son estimaciones orientativas
                  </strong>{" "}
                  y no deben considerarse como asesoramiento profesional, médico, financiero, legal o de cualquier otra
                  índole.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Las calculadoras de salud (como IMC, grasa corporal, peso ideal, etc.) ofrecen valores aproximados
                  basados en fórmulas generales.{" "}
                  <strong>
                    No sustituyen la evaluación de un médico, nutricionista u otro profesional de la salud
                  </strong>
                  .
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Las calculadoras financieras (como interés compuesto, préstamos, inversiones, etc.) proporcionan
                  estimaciones que pueden variar según las condiciones del mercado, tasas de interés reales y otros
                  factores. <strong>No constituyen asesoramiento financiero ni garantía de resultados futuros</strong>.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Recomendamos encarecidamente <strong>verificar los resultados con un profesional calificado</strong>{" "}
                  antes de tomar decisiones importantes relacionadas con tu salud, finanzas o cualquier otro aspecto
                  relevante de tu vida.
                </p>
              </CardContent>
            </Card>

            {/* Limitación de Responsabilidad */}
            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/10 text-red-600 dark:text-red-400">
                    <Shield className="h-5 w-5" />
                  </div>
                  <CardTitle>Limitación de Responsabilidad</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  <strong>CalculaFácil no se hace responsable</strong> de las decisiones tomadas con base en los
                  cálculos realizados en este sitio web, ni de los resultados obtenidos al aplicarlos en situaciones
                  reales.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  El usuario es el único responsable del uso que haga de las herramientas proporcionadas.{" "}
                  <strong>CalculaFácil no garantiza la exactitud, precisión o idoneidad de los resultados</strong> para
                  un propósito específico.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  En ningún caso CalculaFácil será responsable por daños directos, indirectos, incidentales, especiales
                  o consecuentes que resulten del uso o la imposibilidad de uso del sitio web o de sus calculadoras.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  El sitio web se proporciona "tal cual" y "según disponibilidad", sin garantías de ningún tipo, ya sean
                  expresas o implícitas.
                </p>
              </CardContent>
            </Card>

            {/* Propiedad Intelectual */}
            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <FileText className="h-5 w-5" />
                  </div>
                  <CardTitle>Propiedad Intelectual</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Todo el contenido disponible en CalculaFácil, incluyendo pero no limitado a{" "}
                  <strong>
                    textos, gráficos, logotipos, iconos, imágenes, código fuente, diseño y estructura del sitio
                  </strong>
                  , es propiedad exclusiva de CalculaFácil o de sus colaboradores, y está protegido por las leyes
                  internacionales de propiedad intelectual y derechos de autor.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Queda <strong>prohibida la reproducción, distribución, modificación o explotación comercial</strong>{" "}
                  del contenido de este sitio web sin autorización previa y por escrito de CalculaFácil.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  El uso personal y no comercial del sitio web está permitido, siempre que se respeten los derechos de
                  autor y no se modifique el contenido original.
                </p>
              </CardContent>
            </Card>

            {/* Uso Responsable */}
            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10 text-green-600 dark:text-green-400">
                    <Users className="h-5 w-5" />
                  </div>
                  <CardTitle>Uso Responsable del Servicio</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">Al utilizar CalculaFácil, te comprometes a:</p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground leading-relaxed ml-4">
                  <li>Utilizar el sitio web de manera responsable y conforme a la legislación aplicable.</li>
                  <li>No intentar acceder, interferir o dañar los sistemas, servidores o redes del sitio web.</li>
                  <li>
                    No utilizar las herramientas con fines fraudulentos, ilegales o que puedan perjudicar a terceros.
                  </li>
                  <li>No realizar ingeniería inversa, descompilar o extraer el código fuente del sitio web.</li>
                  <li>
                    No realizar un uso excesivo o automatizado que pueda afectar el rendimiento del servicio para otros
                    usuarios.
                  </li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  Nos reservamos el derecho de <strong>suspender o cancelar el acceso</strong> al sitio web a cualquier
                  usuario que incumpla estos términos.
                </p>
              </CardContent>
            </Card>

            {/* Jurisdicción y Modificaciones */}
            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400">
                    <Scale className="h-5 w-5" />
                  </div>
                  <CardTitle>Jurisdicción y Modificaciones</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Estos términos y condiciones se rigen por las leyes aplicables en el país de operación de
                  CalculaFácil. Cualquier disputa relacionada con el uso del sitio web será sometida a la jurisdicción
                  de los tribunales competentes.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  <strong>CalculaFácil se reserva el derecho de modificar estos términos y condiciones</strong> en
                  cualquier momento sin previo aviso. Los cambios entrarán en vigencia inmediatamente después de su
                  publicación en esta página.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Es responsabilidad del usuario revisar periódicamente esta página para mantenerse informado sobre
                  cualquier actualización.
                </p>
              </CardContent>
            </Card>

            {/* Contacto */}
            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground leading-relaxed">
                  Si tienes alguna pregunta o inquietud sobre estos términos y condiciones, puedes contactarnos a través
                  de los canales disponibles en nuestro sitio web.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
