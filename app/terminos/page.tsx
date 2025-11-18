/**
 * Términos y Condiciones Page (Redirect)
 * Redirige a la versión con locale por defecto
 */

import { redirect } from "next/navigation"

export default function TerminosPage() {
  redirect("/es/terminos")
}
