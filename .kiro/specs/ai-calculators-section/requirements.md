# Requirements Document

## Introduction

Esta funcionalidad agrega una nueva sección destacada "Calculadoras que usan IA" en la página principal, posicionada estratégicamente antes de la sección de "Calculadoras Populares" para aumentar el engagement y tiempo de permanencia de los usuarios en el sitio. La sección debe ser escalable para agregar fácilmente nuevas calculadoras con IA en el futuro, mantener consistencia con la arquitectura multiidioma existente, y optimizarse para SEO.

## Requirements

### Requirement 1: Sección de Calculadoras con IA en la Página Principal

**User Story:** Como usuario visitante del sitio, quiero ver una sección destacada de calculadoras que usan IA antes de las calculadoras populares, para descubrir herramientas innovadoras que pueden resolver mis problemas de manera más inteligente.

#### Acceptance Criteria

1. WHEN un usuario carga la página principal THEN el sistema SHALL mostrar una nueva sección "Calculadoras que usan IA" posicionada inmediatamente antes de la sección "Calculadoras Populares"
2. WHEN la sección se renderiza THEN el sistema SHALL incluir un título descriptivo, una descripción breve y cards visuales para cada calculadora con IA
3. WHEN la sección se muestra THEN el sistema SHALL aplicar animaciones consistentes con el resto de la página (fade-in-up con delays escalonados)
4. WHEN un usuario visualiza la sección THEN el sistema SHALL mostrar al menos la calculadora "Bill Splitter" como primera calculadora con IA
5. IF el viewport es móvil THEN el sistema SHALL mostrar las cards en una columna, IF es tablet THEN en 2 columnas, IF es desktop THEN en 3 columnas

### Requirement 2: Soporte Multiidioma Completo

**User Story:** Como usuario que habla español, inglés, portugués, francés o italiano, quiero ver la sección de calculadoras con IA en mi idioma preferido, para entender claramente las funcionalidades ofrecidas.

#### Acceptance Criteria

1. WHEN el sistema renderiza la sección THEN el sistema SHALL obtener todas las traducciones desde los archivos de diccionario correspondientes (es.json, en.json, pt.json, fr.json, it.json)
2. WHEN se agregan nuevas traducciones THEN el sistema SHALL incluir las siguientes claves en cada diccionario:
   - `calculators.aiPowered` (título de la sección)
   - `calculators.aiPoweredDescription` (descripción de la sección)
   - `calculators.aiPoweredBadge` (badge "IA" o "AI")
3. WHEN un usuario cambia de idioma THEN el sistema SHALL actualizar todos los textos de la sección automáticamente
4. WHEN se define el contenido THEN el sistema SHALL mantener consistencia terminológica con las traducciones existentes del sitio

### Requirement 3: Arquitectura Escalable para Nuevas Calculadoras con IA

**User Story:** Como desarrollador del sitio, quiero una estructura de datos centralizada y escalable para gestionar calculadoras con IA, para poder agregar nuevas calculadoras fácilmente sin modificar múltiples archivos.

#### Acceptance Criteria

1. WHEN se implementa la funcionalidad THEN el sistema SHALL crear un array de configuración que defina las calculadoras con IA con las siguientes propiedades: icon, titleKey, descriptionKey, slug, delay, isAIPowered
2. WHEN se agrega una nueva calculadora con IA THEN el desarrollador SHALL poder agregarla simplemente añadiendo un nuevo objeto al array de configuración
3. WHEN se define una calculadora THEN el sistema SHALL reutilizar las traducciones existentes en los diccionarios (ej: billSplitter, billSplitterDescription)
4. WHEN se renderiza la lista THEN el sistema SHALL filtrar automáticamente solo las calculadoras marcadas con `isAIPowered: true`
5. IF una calculadora tiene `isAIPowered: true` THEN el sistema SHALL mostrar un badge visual distintivo "IA" o "AI" según el idioma

### Requirement 4: Optimización SEO y Structured Data

**User Story:** Como propietario del sitio, quiero que la nueva sección de calculadoras con IA mejore el SEO del sitio, para atraer más tráfico orgánico de usuarios interesados en herramientas con inteligencia artificial.

#### Acceptance Criteria

1. WHEN se implementa la sección THEN el sistema SHALL usar etiquetas semánticas HTML5 apropiadas (section, h2, article)
2. WHEN se define el título de la sección THEN el sistema SHALL usar una etiqueta h2 con texto descriptivo que incluya palabras clave relevantes
3. WHEN se renderizan las cards THEN el sistema SHALL incluir atributos alt descriptivos en iconos y elementos visuales
4. WHEN se genera el contenido THEN el sistema SHALL mantener una jerarquía de encabezados lógica (h1 en hero, h2 en secciones principales, h3 en cards)
5. WHEN un usuario navega a una calculadora con IA THEN el sistema SHALL mantener las URLs amigables existentes (ej: /calculadoras/divisor-de-cuenta)

### Requirement 5: Consistencia Visual y UX

**User Story:** Como usuario del sitio, quiero que la nueva sección de calculadoras con IA se vea y se comporte de manera consistente con el resto del sitio, para tener una experiencia de usuario fluida y profesional.

#### Acceptance Criteria

1. WHEN se renderiza la sección THEN el sistema SHALL usar los mismos componentes UI existentes (Card, CardHeader, CardTitle, CardDescription, CardContent, Button)
2. WHEN se aplican estilos THEN el sistema SHALL mantener la misma paleta de colores, espaciados y tipografía del sitio
3. WHEN un usuario interactúa con las cards THEN el sistema SHALL aplicar los mismos efectos hover (shadow-xl, translate-y, scale) que las calculadoras populares
4. WHEN se muestra el badge "IA" THEN el sistema SHALL usar un diseño distintivo pero armonioso (ej: badge con gradiente o color accent)
5. WHEN la sección se carga THEN el sistema SHALL aplicar animaciones de entrada consistentes con las otras secciones (fade-in-up con delays)

### Requirement 6: Accesibilidad y Performance

**User Story:** Como usuario con necesidades de accesibilidad, quiero que la sección de calculadoras con IA sea completamente accesible mediante teclado y lectores de pantalla, para poder navegar y usar las herramientas sin barreras.

#### Acceptance Criteria

1. WHEN un usuario navega con teclado THEN el sistema SHALL permitir acceder a todas las cards y botones usando Tab y Enter
2. WHEN un lector de pantalla lee la sección THEN el sistema SHALL proporcionar descripciones claras y contextuales de cada calculadora
3. WHEN se cargan las imágenes/iconos THEN el sistema SHALL incluir atributos aria-label apropiados
4. WHEN se mide el performance THEN el sistema SHALL mantener un Lighthouse score similar al actual (no degradar performance)
5. WHEN se implementan animaciones THEN el sistema SHALL respetar la preferencia `prefers-reduced-motion` del usuario
