/**
 * Tipos de datos para la sección de Noticias
 * Basado en NewsData.io API
 */

export type NoticiaCategoria = "business" | "health" | "food" | "technology"

export interface NewsDataArticle {
  article_id: string
  title: string
  link: string
  keywords?: string[]
  creator?: string[]
  video_url?: string
  description: string
  content: string
  pubDate: string
  image_url?: string
  source_id: string
  source_priority: number
  source_url?: string
  source_icon?: string
  source_name: string
  country: string[]
  category: string[]
  language: string
  ai_tag?: string
  sentiment?: string
  sentiment_stats?: string
  ai_region?: string
  ai_org?: string
}

export interface NewsDataResponse {
  status: string
  totalResults: number
  results: NewsDataArticle[]
  nextPage?: string
}

export interface CategoriaInfo {
  id: NoticiaCategoria
  nombre: {
    es: string
    en: string
    pt: string
    fr: string
    it: string
  }
  descripcion: {
    es: string
    en: string
    pt: string
    fr: string
    it: string
  }
  icon: string
  color: string
}

// Mapa de categorías con traducciones
export const CATEGORIAS: Record<NoticiaCategoria, CategoriaInfo> = {
  business: {
    id: "business",
    nombre: {
      es: "Finanzas",
      en: "Finance",
      pt: "Finanças",
      fr: "Finance",
      it: "Finanza",
    },
    descripcion: {
      es: "Últimas noticias sobre mercados, economía, inversiones y negocios",
      en: "Latest news on markets, economy, investments and business",
      pt: "Últimas notícias sobre mercados, economia, investimentos e negócios",
      fr: "Dernières nouvelles sur les marchés, l'économie, les investissements et les affaires",
      it: "Ultime notizie su mercati, economia, investimenti e affari",
    },
    icon: "💰",
    color: "from-green-500/30 via-green-400/10 to-transparent",
  },
  health: {
    id: "health",
    nombre: {
      es: "Salud",
      en: "Health",
      pt: "Saúde",
      fr: "Santé",
      it: "Salute",
    },
    descripcion: {
      es: "Noticias sobre medicina, bienestar, prevención y salud pública",
      en: "News about medicine, wellness, prevention and public health",
      pt: "Notícias sobre medicina, bem-estar, prevenção e saúde pública",
      fr: "Actualités sur la médecine, le bien-être, la prévention et la santé publique",
      it: "Notizie su medicina, benessere, prevenzione e salute pubblica",
    },
    icon: "🏥",
    color: "from-blue-500/30 via-blue-400/10 to-transparent",
  },
  food: {
    id: "food",
    nombre: {
      es: "Nutrición",
      en: "Nutrition",
      pt: "Nutrição",
      fr: "Nutrition",
      it: "Nutrizione",
    },
    descripcion: {
      es: "Información sobre alimentación saludable, dietas y nutrición",
      en: "Information about healthy eating, diets and nutrition",
      pt: "Informações sobre alimentação saudável, dietas e nutrição",
      fr: "Informations sur l'alimentation saine, les régimes et la nutrition",
      it: "Informazioni su alimentazione sana, diete e nutrizione",
    },
    icon: "🥗",
    color: "from-orange-500/30 via-orange-400/10 to-transparent",
  },
  technology: {
    id: "technology",
    nombre: {
      es: "Tecnología",
      en: "Technology",
      pt: "Tecnologia",
      fr: "Technologie",
      it: "Tecnologia",
    },
    descripcion: {
      es: "Innovación, apps, gadgets y avances tecnológicos",
      en: "Innovation, apps, gadgets and technological advances",
      pt: "Inovação, aplicativos, gadgets e avanços tecnológicos",
      fr: "Innovation, applications, gadgets et avancées technologiques",
      it: "Innovazione, app, gadget e progressi tecnologici",
    },
    icon: "💻",
    color: "from-purple-500/30 via-purple-400/10 to-transparent",
  },
}
