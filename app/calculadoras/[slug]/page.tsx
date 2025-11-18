/**
 * Calculadora Dynamic Page (Redirect)
 * Redirige a la versión con locale por defecto
 */

import { redirect } from "next/navigation"

type Props = {
  params: Promise<{ slug: string }>
}

export default async function CalculadoraPage({ params }: Props) {
  const { slug } = await params
  redirect(`/es/calculadoras/${slug}`)
}
