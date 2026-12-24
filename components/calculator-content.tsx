import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { SectionCard } from '@/components/ui/section-card'
import { AnimatedSection } from '@/components/ui/animated-section'
import {
  Info,
  ListChecks,
  Lightbulb,
  Star,
  HelpCircle,
  Calculator,
  type LucideIcon,
} from 'lucide-react'
import type { CalculatorContent } from '@/lib/mdx-utils'
import type { Locale } from '@/config/i18n.config'
import { RelatedCalculators } from '@/components/ui/related-calculators'

interface CalculatorContentRendererProps {
  content: CalculatorContent
  locale: Locale
  relatedCalculators?: Array<{ slug: string; title: string }>
  relatedTitle: string
}

/**
 * Component for rendering MDX calculator content with structured sections
 */
export function CalculatorContentRenderer({
  content,
  locale,
  relatedCalculators = [],
  relatedTitle,
}: CalculatorContentRendererProps) {
  // Split content by ## headings to create sections
  const sections = content.content.split(/(?=^## )/gm).filter(Boolean)

  // Map section titles to icons
  const sectionIcons: Record<string, LucideIcon> = {
    '¿Qué es': Info,
    'Cómo Usar': ListChecks,
    'Cómo usar': ListChecks,
    'How to Use': ListChecks,
    'Ejemplo': Lightbulb,
    'Example': Lightbulb,
    'Consejos': Star,
    'Tips': Star,
    'Preguntas': HelpCircle,
    'FAQ': HelpCircle,
    'Calculadoras Relacionadas': Calculator,
    'Related Calculators': Calculator,
  }

  const getIcon = (sectionTitle: string) => {
    const key = Object.keys(sectionIcons).find((k) => sectionTitle.includes(k))
    return key ? sectionIcons[key] : Info
  }

  return (
    <div className="space-y-8">
      {sections.map((section, index) => {
        const match = section.match(/^## (.+)/)

        // Skip sections without a proper ## heading (like frontmatter or content before first heading)
        if (!match) {
          return null
        }

        const title = match[1].trim()
        const contentWithoutTitle = section.replace(/^## .+\n/, '')
        const Icon = getIcon(title)

        // Skip "Calculadoras Relacionadas" section as we'll render it separately
        if (
          title.includes('Calculadoras Relacionadas') ||
          title.includes('Related Calculators')
        ) {
          return null
        }

        return (
          <AnimatedSection
            key={index}
            delay={index * 100}
            animation="fade-in-up"
            // Las tarjetas lejos de la pantalla no se maquetan hasta que se acerca el usuario
            className={index > 1 ? "[content-visibility:auto] [contain-intrinsic-size:auto_500px]" : undefined}
          >
            <SectionCard title={title} icon={Icon} id={`section-${index}`}>
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h3: ({ children }) => (
                    <h3 className="mt-6 mb-3 text-xl font-semibold">{children}</h3>
                  ),
                  h4: ({ children }) => (
                    <h4 className="mt-4 mb-2 text-lg font-semibold">{children}</h4>
                  ),
                  ul: ({ children }) => (
                    <ul className="my-4 space-y-2 list-disc list-inside">{children}</ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="my-4 space-y-2 list-decimal list-inside">{children}</ol>
                  ),
                  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                  p: ({ children }) => <p className="my-3 leading-relaxed">{children}</p>,
                  strong: ({ children }) => (
                    <strong className="font-semibold text-foreground">{children}</strong>
                  ),
                  table: ({ children }) => (
                    <div className="my-4 overflow-x-auto">
                      <table className="w-full border-collapse">{children}</table>
                    </div>
                  ),
                  th: ({ children }) => (
                    <th className="border border-border bg-muted px-4 py-2 text-left font-semibold">
                      {children}
                    </th>
                  ),
                  td: ({ children }) => (
                    <td className="border border-border px-4 py-2">{children}</td>
                  ),
                  pre: ({ children }) => (
                    <pre className="my-4 whitespace-pre-wrap wrap-anywhere">{children}</pre>
                  ),
                  code: ({ children }) => (
                    <code className="rounded bg-muted px-2 py-1 text-sm font-mono wrap-anywhere">
                      {children}
                    </code>
                  ),
                }}
              >
                {contentWithoutTitle}
              </ReactMarkdown>
            </SectionCard>
          </AnimatedSection>
        )
      })}

      {/* Related Calculators Section */}
      {relatedCalculators.length > 0 && (
        <AnimatedSection delay={sections.length * 100} animation="fade-in-up">
          <SectionCard
            title={relatedTitle}
            icon={Calculator}
          >
            <RelatedCalculators calculators={relatedCalculators} locale={locale} />
          </SectionCard>
        </AnimatedSection>
      )}
    </div>
  )
}
