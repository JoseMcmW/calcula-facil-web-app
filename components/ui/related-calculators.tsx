import { localePrefix } from "@/lib/locale-path"
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Calculator, ArrowRight } from 'lucide-react'
import type { Locale } from '@/config/i18n.config'
import type { ReactNode } from 'react'

interface RelatedCalculator {
  slug: string
  title: string
  icon?: ReactNode
}

interface RelatedCalculatorsProps {
  calculators: RelatedCalculator[]
  locale: Locale
}

/**
 * Grid of related calculator links
 */
export function RelatedCalculators({ calculators, locale }: RelatedCalculatorsProps) {
  const baseUrl = localePrefix(locale)

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {calculators.map((calc) => (
        <Link
          key={calc.slug}
          href={`${baseUrl}/calculadoras/${calc.slug}`}
          className="group"
        >
          <Card className="h-full transition-all hover:shadow-lg hover:border-primary/50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <div className="rounded-lg bg-primary/10 p-2">
                  {calc.icon || <Calculator className="h-4 w-4 text-primary" />}
                </div>
                <span className="flex-1">{calc.title}</span>
                <ArrowRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
              </CardTitle>
            </CardHeader>
          </Card>
        </Link>
      ))}
    </div>
  )
}
