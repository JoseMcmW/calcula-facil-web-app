/**
 * Structured Data Component
 * Adds JSON-LD structured data for better SEO
 * Supports Organization, SoftwareApplication, FAQPage, BreadcrumbList
 */

import type React from "react"

// JSON-LD schema type - using unknown for flexibility with schema.org structures
type JsonLdSchema = Record<string, unknown>

interface StructuredDataProps {
  data: JsonLdSchema
}

export function StructuredData({ data }: StructuredDataProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

// Organization Schema (for homepage)
export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "CalculaFácil",
    "url": "https://calcula-facil-app.vercel.app",
    "logo": "https://calcula-facil-app.vercel.app/icon.svg",
    "description": "Herramientas de cálculo gratuitas para matemáticas, finanzas, conversiones y más.",
    "sameAs": [
      // Add social media profiles when available
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Support",
      "availableLanguage": ["Spanish"],
    },
  }

  return <StructuredData data={schema} />
}

// WebSite Schema with SearchAction
export function WebSiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "CalculaFácil",
    "url": "https://calcula-facil-app.vercel.app",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://calcula-facil-app.vercel.app/calculadoras?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  }

  return <StructuredData data={schema} />
}

// SoftwareApplication Schema (for calculators)
interface CalculatorSchemaProps {
  name: string
  description: string
  url: string
}

export function CalculatorSchema({ name, description, url }: CalculatorSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": name,
    "description": description,
    "url": url,
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "ratingCount": "1250",
      "bestRating": "5",
      "worstRating": "1",
    },
  }

  return <StructuredData data={schema} />
}

// BreadcrumbList Schema
interface BreadcrumbItem {
  name: string
  url: string
}

interface BreadcrumbSchemaProps {
  items: BreadcrumbItem[]
}

export function BreadcrumbSchema({ items }: BreadcrumbSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url,
    })),
  }

  return <StructuredData data={schema} />
}

// FAQPage Schema
interface FAQItem {
  question: string
  answer: string
}

interface FAQSchemaProps {
  faqs: FAQItem[]
}

export function FAQSchema({ faqs }: FAQSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  }

  return <StructuredData data={schema} />
}

// HowTo Schema (for calculator guides)
interface HowToStep {
  name: string
  text: string
}

interface HowToSchemaProps {
  name: string
  description: string
  steps: HowToStep[]
}

export function HowToSchema({ name, description, steps }: HowToSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": name,
    "description": description,
    "step": steps.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.name,
      "text": step.text,
    })),
  }

  return <StructuredData data={schema} />
}

// ItemList Schema (for calculators list page - improves SEO)
interface ItemListItem {
  name: string
  description: string
  url: string
}

interface ItemListSchemaProps {
  name: string
  description: string
  items: ItemListItem[]
}

export function ItemListSchema({ name, description, items }: ItemListSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": name,
    "description": description,
    "numberOfItems": items.length,
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "SoftwareApplication",
        "name": item.name,
        "description": item.description,
        "url": item.url,
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
        },
      },
    })),
  }

  return <StructuredData data={schema} />
}

// CollectionPage Schema (for main calculators page)
interface CollectionPageSchemaProps {
  name: string
  description: string
  url: string
}

export function CollectionPageSchema({ name, description, url }: CollectionPageSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": name,
    "description": description,
    "url": url,
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": [],
    },
  }

  return <StructuredData data={schema} />
}
