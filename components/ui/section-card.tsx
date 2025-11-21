import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { type ReactNode } from 'react'
import { type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SectionCardProps {
  title: string
  icon?: LucideIcon
  children: ReactNode
  className?: string
  iconClassName?: string
  id?: string
}

/**
 * Card component for content sections with optional icon
 */
export function SectionCard({
  title,
  icon: Icon,
  children,
  className,
  iconClassName,
  id,
}: SectionCardProps) {
  return (
    <Card id={id} className={cn('transition-shadow hover:shadow-lg', className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          {Icon && (
            <div className={cn('rounded-lg bg-primary/10 p-2', iconClassName)}>
              <Icon className="h-5 w-5 text-primary" />
            </div>
          )}
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="prose prose-slate max-w-none dark:prose-invert">
        {children}
      </CardContent>
    </Card>
  )
}
