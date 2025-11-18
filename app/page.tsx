/**
 * Root Page - Redirect to default locale
 * Página raíz - Redirige al idioma por defecto (Español)
 */

import { redirect } from "next/navigation"

export default function RootPage() {
  redirect("/es")
}
