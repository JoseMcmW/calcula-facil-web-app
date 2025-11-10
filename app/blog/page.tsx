/**
 * Blog Page (Placeholder)
 * Página de blog para contenido SEO
 */

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog",
  description: "Artículos, guías y consejos sobre calculadoras y matemáticas.",
}

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="container mx-auto px-4 py-16">
          <h1 className="mb-4 text-4xl font-bold">Blog</h1>
          <p className="text-muted-foreground">Próximamente: artículos y guías sobre calculadoras y matemáticas.</p>
        </section>
      </main>
      <Footer />
    </div>
  )
}
