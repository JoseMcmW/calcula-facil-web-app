'use client'

import { useScrollToTop } from '@/hooks/use-scroll-animation'
import { Button } from '@/components/ui/button'
import { ArrowUp } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Scroll to top button component
 * Appears when user scrolls down and returns to top when clicked
 */
export function ScrollToTop() {
  const { showButton, scrollToTop } = useScrollToTop(500)

  return (
    <Button
      onClick={scrollToTop}
      size="icon"
      className={cn(
        'fixed bottom-8 right-8 z-40 h-12 w-12 rounded-full shadow-lg transition-all duration-300',
        showButton
          ? 'translate-y-0 opacity-100'
          : 'translate-y-16 opacity-0 pointer-events-none'
      )}
      aria-label="Scroll to top"
    >
      <ArrowUp className="h-5 w-5" />
    </Button>
  )
}
