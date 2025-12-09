import type { Metadata } from "next"
import { getDictionary } from "@/lib/getDictionary"
import type { Locale } from "@/config/i18n.config"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AdSenseSpace } from "@/components/adsense-space"
import { ADSENSE_SLOTS } from "@/lib/adsense"

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params
  
  const titles = {
    es: "Política de Privacidad | CalculaFácil",
    en: "Privacy Policy | CalculaFácil",
    pt: "Política de Privacidade | CalculaFácil",
    fr: "Politique de Confidentialité | CalculaFácil",
    it: "Informativa sulla Privacy | CalculaFácil"
  }

  const descriptions = {
    es: "Política de privacidad de CalculaFácil. Información sobre cómo recopilamos, usamos y protegemos tus datos personales.",
    en: "CalculaFácil Privacy Policy. Information about how we collect, use and protect your personal data.",
    pt: "Política de privacidade da CalculaFácil. Informações sobre como coletamos, usamos e protegemos seus dados pessoais.",
    fr: "Politique de confidentialité de CalculaFácil. Informations sur la façon dont nous collectons, utilisons et protégeons vos données personnelles.",
    it: "Informativa sulla privacy di CalculaFácil. Informazioni su come raccogliamo, utilizziamo e proteggiamo i tuoi dati personali."
  }

  return {
    title: titles[locale],
    description: descriptions[locale],
  }
}

export default async function PrivacidadPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const dictionary = await getDictionary(locale)

  const content = {
    es: {
      title: "Política de Privacidad",
      lastUpdated: "Última actualización: 21 de noviembre de 2025",
      intro: "En CalculaFácil, nos tomamos muy en serio tu privacidad. Esta Política de Privacidad explica cómo recopilamos, usamos, compartimos y protegemos tu información personal cuando visitas nuestro sitio web.",
      sections: [
        {
          title: "1. Información que Recopilamos",
          content: `**IMPORTANTE: CalculaFácil NO recopila ni almacena ningún dato personal directamente.**

**Funcionamiento de las calculadoras:**
- Todos los cálculos se realizan 100% localmente en tu navegador
- NO enviamos ningún dato que ingreses a nuestros servidores
- NO guardamos tus números, resultados ni información personal
- NO requieres registro ni cuenta para usar el sitio

**Información recopilada automáticamente por terceros:**

Este sitio utiliza servicios de terceros que SÍ recopilan cierta información:

**Google Analytics** (análisis de uso del sitio):
- Páginas visitadas y tiempo de permanencia
- País/ciudad aproximada (basado en IP)
- Tipo de navegador y dispositivo
- Idioma del navegador
- Fuente de tráfico (cómo llegaste al sitio)

**Google AdSense** (publicidad):
- Cookies para personalizar anuncios
- Historial de navegación (para anuncios relevantes)
- Identificadores de dispositivo
- Información demográfica aproximada

**NOTA:** Nosotros NO tenemos acceso directo a esta información. Es recopilada y procesada únicamente por Google.`
        },
        {
          title: "2. Cómo Se Utiliza la Información",
          content: `Dado que NO recopilamos información personal directamente, aquí explicamos cómo los terceros usan los datos:

**Google Analytics utiliza datos para:**
- Mostrarnos estadísticas agregadas de uso (ej: "100 personas visitaron la calculadora de IMC")
- Ayudarnos a mejorar el sitio (ej: "La mayoría usa móviles, debemos optimizar para móvil")
- Entender qué contenido es más útil

**Google AdSense utiliza datos para:**
- Mostrar anuncios relevantes a tus intereses
- Medir efectividad de anuncios
- Prevenir fraude publicitario

**Nosotros utilizamos las estadísticas agregadas (SIN datos personales) para:**
- Mejorar el diseño y funcionalidad del sitio
- Crear contenido útil en los idiomas que más se usan
- Corregir errores y optimizar rendimiento`
        },
        {
          title: "3. Cookies y Tecnologías de Seguimiento",
          content: `**¿Qué cookies usa este sitio?**

**1. Cookies esenciales (Primera parte - CalculaFácil):**
- Preferencia de idioma (para recordar si usas ES, EN, PT, FR o IT)
- Tema (claro/oscuro) si lo implementamos en el futuro
- **DURACIÓN:** Hasta que las borres o 1 año

**2. Cookies de Google Analytics (Terceros):**
- _ga, _gid, _gat (para análisis de uso)
- **DURACIÓN:** 2 años (Google Analytics)

**3. Cookies de Google AdSense (Terceros):**
- Cookies de publicidad para mostrar anuncios relevantes
- **DURACIÓN:** Varía según configuración de Google

**Cómo gestionar cookies:**

- **Desactivar Google Analytics:** Instala [Google Analytics Opt-out](https://tools.google.com/dlpage/gaoptout)
- **Desactivar anuncios personalizados:** Visita [Configuración de anuncios de Google](https://www.google.com/settings/ads)
- **Bloquear todas las cookies:** Configura tu navegador (Chrome: Configuración > Privacidad > Cookies)

**NOTA:** Si bloqueas todas las cookies, el sitio seguirá funcionando perfectamente (las calculadoras no necesitan cookies), pero puede que veas anuncios menos relevantes.`
        },
        {
          title: "4. Publicidad de Terceros (Google AdSense)",
          content: `**Este sitio muestra anuncios de Google AdSense para cubrir costos de hosting y desarrollo.**

**¿Qué hace Google AdSense?**
- Utiliza cookies para mostrar anuncios basados en tus intereses
- Rastrea sitios que visitas para entender tus preferencias
- Puede compartir datos con anunciantes (de forma anónima)

**Control de anuncios personalizados:**

Puedes controlar qué anuncios ves:
- **Desactivar personalización:** [Configuración de anuncios de Google](https://www.google.com/settings/ads)
- **Ver qué sabe Google sobre ti:** [Mi Centro de Anuncios](https://myadcenter.google.com/)
- **Información sobre cookies de Google:** [Cómo Google usa las cookies](https://policies.google.com/technologies/ads)

**Proveedores aprobados:**
- Lista completa: [Proveedores autorizados de Google](https://storage.googleapis.com/adx-rtb-dictionaries/authorized-buyers.txt)
- Políticas: [Políticas de privacidad de Google](https://policies.google.com/privacy)

**IMPORTANTE:** Nosotros NO controlamos qué anuncios se muestran. Google decide basándose en su algoritmo. No respaldamos ni nos hacemos responsables de productos anunciados.`
        },
        {
          title: "5. NO Compartimos Tu Información",
          content: `**Declaración clara:**

**NO vendemos, alquilamos ni compartimos información personal porque NO la recopilamos.**

Las únicas partes que tienen acceso a datos son:

**Google Analytics y Google AdSense:**
- Procesan datos según sus propias políticas de privacidad
- Son empresas certificadas con estándares de seguridad altos
- Consulta: [Política de Privacidad de Google](https://policies.google.com/privacy)

**Hosting (Vercel/Netlify):**
- Solo almacenan archivos del sitio web (código HTML, CSS, JavaScript)
- Pueden tener logs de servidor (IPs que acceden, páginas solicitadas)
- Consulta sus políticas: [Vercel Privacy](https://vercel.com/legal/privacy-policy) / [Netlify Privacy](https://www.netlify.com/privacy/)

**Excepciones legales:**
Si la ley nos obliga (orden judicial, investigación policial, etc.) cooperaríamos con autoridades. Pero dado que no almacenamos datos personales, no tendríamos mucho que proporcionar.`
        },
        {
          title: "6. Seguridad",
          content: `**Medidas de seguridad del sitio:**

✅ **HTTPS/SSL:** Toda comunicación está cifrada (candado en la barra de direcciones)
✅ **Sin almacenamiento de datos:** No tenemos base de datos con información personal que pueda ser hackeada
✅ **Código abierto:** El código del sitio es transparente y puede ser auditado
✅ **Hosting confiable:** Usamos proveedores con certificaciones de seguridad (Vercel/Netlify)
✅ **Sin contraseñas:** No hay sistema de login que pueda ser comprometido

**Tu privacidad es nuestra prioridad:**
La mejor seguridad es no tener qué proteger. Por eso, deliberadamente NO recopilamos ni almacenamos datos personales.

**Cálculos en el navegador:**
Todos los cálculos se procesan localmente en TU dispositivo. Nadie (ni siquiera nosotros) puede ver qué números ingresas o qué resultados obtienes.`
        },
        {
          title: "7. Tus Derechos",
          content: `**Dado que NO recopilamos datos personales, no hay datos personales sobre ti en nuestros sistemas.**

**Sin embargo, tienes derechos sobre datos recopilados por Google:**

**Derecho de acceso:**
- Ve qué sabe Google sobre ti: [Google Takeout](https://takeout.google.com/)
- Revisa tu actividad: [Mi Actividad de Google](https://myactivity.google.com/)

**Derecho de rectificación:**
- Puedes editar o corregir datos en tu cuenta de Google

**Derecho de supresión:**
- Borra tu historial: [Eliminar actividad](https://myactivity.google.com/delete-activity)
- Solicita eliminación a Google: [Formulario de privacidad](https://support.google.com/policies/troubleshooter/9009584)

**Derecho de oposición:**
- Desactiva personalización de anuncios: [Configuración de anuncios](https://www.google.com/settings/ads)
- Más info: [Controles de privacidad de Google](https://myaccount.google.com/privacy)

**Si tienes preguntas sobre este sitio:**
Puedes dejarnos feedback abriendo un issue en nuestro repositorio público (si existe) o buscando información de contacto en el sitio.`
        },
        {
          title: "8. Menores de Edad",
          content: `**Este sitio es apto para todas las edades.**

Nuestras calculadoras son herramientas educativas que pueden ser usadas por:
- Estudiantes de todas las edades
- Padres ayudando a sus hijos
- Profesores en clase
- Cualquier persona que necesite hacer cálculos

**Privacidad de menores:**
- NO recopilamos información de ningún usuario (ni menores ni adultos)
- NO requerimos registro
- Los menores pueden usar el sitio de forma segura
- NO hay contenido inapropiado

**Recomendación para padres:**
Aunque el sitio es seguro, los anuncios de Google pueden variar. Recomendamos supervisión parental si un menor usa el sitio, o usar un bloqueador de anuncios si lo prefieren.`
        },
        {
          title: "9. Enlaces a Sitios de Terceros",
          content: `**Los anuncios pueden contener enlaces a sitios externos.**

NO somos responsables de:
- Contenido de sitios anunciados
- Políticas de privacidad de anunciantes
- Productos o servicios ofrecidos en anuncios

**Recomendación:**
Antes de proporcionar información personal en cualquier sitio (incluidos sitios enlazados desde anuncios), lee su política de privacidad y términos de uso.

**Sitios que enlazamos (sin anuncios):**
Podemos enlazar a recursos educativos, documentación técnica o herramientas útiles. Estos enlaces son informativos y no implican respaldo comercial.`
        },
        {
          title: "10. Cambios a esta Política",
          content: `**Actualizaremos esta política si:**
- Añadimos nuevas funcionalidades que recopilen datos
- Cambiamos servicios de terceros (ej: cambiar de Google Analytics a otra herramienta)
- Hay cambios en leyes de privacidad que debamos cumplir

**Cómo te notificaremos:**
- Actualizaremos la fecha de "Última actualización" al inicio de esta página
- Para cambios importantes, pondremos un aviso visible en el sitio

**Tu responsabilidad:**
Te recomendamos revisar esta política periódicamente si te preocupa la privacidad.

**Historial de cambios importantes:**
- 21/11/2025: Política inicial publicada`
        },
        {
          title: "11. Contacto",
          content: `**Preguntas sobre esta política:**

Dado que este es un proyecto pequeño/personal sin equipo de soporte formal, la comunicación puede ser limitada.

**Opciones de contacto:**
- Si encuentras un error técnico o de privacidad, repórtalo como un issue (si el proyecto es de código abierto)
- Para consultas específicas de privacidad con Google (AdSense/Analytics), contacta directamente a Google: [Soporte de Google](https://support.google.com/privacy)

**No esperamos respuestas inmediatas:**
Este sitio es mantenido como proyecto educativo/personal. No ofrecemos soporte garantizado ni tiempos de respuesta específicos.

**Transparencia:**
Creemos en la transparencia total. Esta política describe exactamente cómo funciona el sitio: sin recopilación de datos, sin complicaciones, solo calculadoras útiles con anuncios para cubrir costos.`
        }
      ]
    },
    // Simplified versions for other languages can be added here
  }

  const pageContent = content.es // For now, using Spanish content. Can be expanded.

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">{pageContent.title}</h1>
        <p className="text-sm text-muted-foreground">{pageContent.lastUpdated}</p>
      </div>

      {/* AdSense Leaderboard */}
      <div className="mb-8 flex justify-center">
        <AdSenseSpace size="leaderboard" adSlot={ADSENSE_SLOTS.CONTENT.LEADERBOARD} />
      </div>

      <Card className="mb-8">
        <CardContent className="pt-6">
          <p className="text-muted-foreground leading-relaxed">{pageContent.intro}</p>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {pageContent.sections.map((section, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle className="text-2xl">{section.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm max-w-none dark:prose-invert">
                {section.content.split('\n\n').map((paragraph, pIndex) => (
                  <p key={pIndex} className="mb-4 leading-relaxed whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* AdSense Rectangle */}
      <div className="my-8 flex justify-center">
        <AdSenseSpace size="rectangle" adSlot={ADSENSE_SLOTS.CONTENT.RECTANGLE} />
      </div>

      <Card className="mt-8 bg-muted/50">
        <CardContent className="pt-6">
          <p className="text-sm text-center text-muted-foreground">
            Al utilizar CalculaFácil, aceptas esta Política de Privacidad.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
