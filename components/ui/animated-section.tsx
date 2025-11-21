'use client'

import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  delay?: number
  animation?: 'fade-in-up' | 'fade-in' | 'slide-in-left' | 'slide-in-right' | 'scale-in'
}

/**
 * Animated section component that triggers smooth animations on scroll
 */
export function AnimatedSection({
  children,
  className,
  delay = 0,
  animation = 'fade-in-up',
}: AnimatedSectionProps) {
  const { ref, isVisible } = useScrollAnimation({
    threshold: 0.01, // Trigger when just 1% is visible
    triggerOnce: true,
    rootMargin: '0px 0px -100px 0px' // Start animation 100px before element enters viewport
  })

  // Define initial states for each animation type
  const initialStates = {
    'fade-in-up': 'opacity-0 translate-y-12',
    'fade-in': 'opacity-0',
    'slide-in-left': 'opacity-0 -translate-x-12',
    'slide-in-right': 'opacity-0 translate-x-12',
    'scale-in': 'opacity-0 scale-95',
  }

  // Define final states when visible
  const visibleStates = {
    'fade-in-up': 'opacity-100 translate-y-0',
    'fade-in': 'opacity-100',
    'slide-in-left': 'opacity-100 translate-x-0',
    'slide-in-right': 'opacity-100 translate-x-0',
    'scale-in': 'opacity-100 scale-100',
  }

  return (
    <section
      ref={ref}
      className={cn(
        'transition-all duration-700 ease-out',
        !isVisible && initialStates[animation],
        isVisible && visibleStates[animation],
        className
      )}
      style={{
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </section>
  )
}
