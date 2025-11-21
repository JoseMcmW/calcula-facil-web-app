'use client'

import { useScrollProgress } from '@/hooks/use-scroll-animation'

/**
 * Scroll progress indicator component
 * Shows a progress bar at the top of the page
 */
export function ScrollProgress() {
  const progress = useScrollProgress()

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-muted">
      <div
        className="h-full bg-gradient-to-r from-primary to-primary/60 transition-all duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
