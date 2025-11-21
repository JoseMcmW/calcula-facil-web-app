import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { Locale } from '@/config/i18n.config'

export interface CalculatorContent {
  slug: string
  title: string
  description: string
  category: string
  difficulty: string
  content: string
}

const contentDirectory = path.join(process.cwd(), 'content/calculators')

/**
 * Get MDX content for a calculator by slug and locale
 */
export async function getCalculatorContent(
  slug: string,
  locale: Locale
): Promise<CalculatorContent | null> {
  try {
    const filePath = path.join(contentDirectory, locale, `${slug}.mdx`)

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      console.warn(`MDX file not found: ${filePath}`)
      return null
    }

    const fileContents = fs.readFileSync(filePath, 'utf8')
    const { data, content } = matter(fileContents)

    return {
      slug,
      title: data.title || '',
      description: data.description || '',
      category: data.category || '',
      difficulty: data.difficulty || '',
      content,
    }
  } catch (error) {
    console.error(`Error reading MDX file for ${slug} (${locale}):`, error)
    return null
  }
}

/**
 * Check if content exists for a calculator
 */
export function hasCalculatorContent(slug: string, locale: Locale): boolean {
  const filePath = path.join(contentDirectory, locale, `${slug}.mdx`)
  return fs.existsSync(filePath)
}

/**
 * Get all available calculator slugs for a locale
 */
export function getAvailableCalculators(locale: Locale): string[] {
  try {
    const localeDir = path.join(contentDirectory, locale)

    if (!fs.existsSync(localeDir)) {
      return []
    }

    const files = fs.readdirSync(localeDir)
    return files
      .filter(file => file.endsWith('.mdx'))
      .map(file => file.replace('.mdx', ''))
  } catch (error) {
    console.error(`Error getting calculators for ${locale}:`, error)
    return []
  }
}
