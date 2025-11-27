import type { Locale } from '@/config/i18n.config';

/**
 * Mapeo de locales de la app a locales de Intl.NumberFormat
 * Cada locale tiene su propio formato de números:
 * - ES: 1.500,50 (punto para miles, coma para decimales)
 * - EN: 1,500.50 (coma para miles, punto para decimales)
 * - PT: 1.500,50 (punto para miles, coma para decimales)
 * - FR: 1 500,50 (espacio para miles, coma para decimales)
 * - IT: 1.500,50 (punto para miles, coma para decimales)
 */
const LOCALE_MAP: Record<Locale, string> = {
  es: 'es-ES',
  en: 'en-US',
  pt: 'pt-BR',
  fr: 'fr-FR',
  it: 'it-IT',
};

/**
 * Formatea un número como moneda con separadores de miles según el locale
 * @param amount - Cantidad a formatear
 * @param locale - Locale del usuario (opcional, default: 'es')
 * @returns Número formateado con 2 decimales
 * 
 * @example
 * formatCurrency(1500.5, 'es') // "1.500,50"
 * formatCurrency(1500.5, 'en') // "1,500.50"
 * formatCurrency(1500.5, 'fr') // "1 500,50"
 */
export function formatCurrency(amount: number, locale?: Locale): string {
  const localeCode = locale ? LOCALE_MAP[locale] : 'es-ES';
  
  return new Intl.NumberFormat(localeCode, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
}
