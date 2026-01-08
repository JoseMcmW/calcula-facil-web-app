/**
 * Tipo para el diccionario de traducciones
 * Inferido de los archivos JSON de diccionarios
 */

// Importar el tipo del diccionario español como base
import esDict from '@/dictionaries/es.json'

// Tipo inferido del diccionario
export type Dictionary = typeof esDict

// Tipos específicos para secciones comunes
export type DictionaryNav = Dictionary['nav']
export type DictionaryHero = Dictionary['hero']
export type DictionaryCalculators = Dictionary['calculators']
export type DictionaryFeatures = Dictionary['features']
export type DictionaryFooter = Dictionary['footer']
export type DictionaryNoticias = Dictionary['noticias']
export type DictionaryMercados = Dictionary['mercados']
export type DictionaryBillSplitter = Dictionary['billSplitter']

// Tipo para traducciones de mercados (usado en widgets)
export type MercadosTranslations = DictionaryMercados
