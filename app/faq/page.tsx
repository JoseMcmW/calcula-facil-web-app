/**
 * FAQ Page (Redirect)
 * Redirige a la versión con locale por defecto
 */

import { redirect } from "next/navigation"

export default function FAQPage() {
  redirect("/es/faq")
}
