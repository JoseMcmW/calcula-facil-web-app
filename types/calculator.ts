/**
 * Interface for calculator configuration
 * Used to define calculators displayed on the homepage
 */

import { LucideIcon } from 'lucide-react'

export interface CalculatorConfig {
  icon: LucideIcon
  titleKey: string
  descriptionKey: string
  slug: string
  delay: string
  isAIPowered?: boolean
}
