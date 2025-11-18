/**
 * Calculadoras List Page (Redirect)
 * Redirige a la versión con locale por defecto
 */

import { redirect } from "next/navigation"

export default function CalculadorasPage() {
  redirect("/es/calculadoras")
}
