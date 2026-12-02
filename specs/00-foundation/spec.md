# Especificación: base técnica compartida

**Fase:** Implementación de foundation autorizada. Las decisiones aprobadas a continuación sustituyen las propuestas anteriores que entren en conflicto.

**Decisiones aprobadas:** modelos TypeScript compartidos sin duplicidades; conjunto centralizado de 20 alojamientos ficticios; imágenes placeholder locales en `public/images/`; precio por noche `pricePerNight` en EUR (€); valoración obligatoria; mínimo de un huésped y máximo según capacidad; fondo blanco, acentos coral, tipografía limpia y tarjetas redondeadas inspirados en las capturas; diseño mobile-first desde 375 px y escritorio desde 768 px con Tailwind CSS. Sin dependencias adicionales ni funcionalidades fuera de alcance.

**Fuentes:** `CONTEXT.md`, `AGENTS.md` y las capturas `airbnb_home.jpg`, `airbnb_catalogo.jpg` y `airbnb_habitaciones.jpg` de `docs/references/airbnb/`. Los requisitos funcionales y restricciones académicas de `CONTEXT.md` prevalecen sobre los elementos adicionales observados en las capturas. Las propuestas de componentes y tipos del contexto no son requisitos aprobados por sí mismas.

## 1. Objetivo

Definir una base de frontend y datos simulados coherente y reutilizable para Home (`/`), Catálogo (`/catalog`) y Detalle (`/rooms/[id]`), sin adelantar la implementación de esas funcionalidades ni incorporar servicios externos.

## 2. Alcance y exclusiones

**Requisitos existentes:**

- Organizar rutas, componentes reutilizables, tipos y datos por separado, con Next.js 16, App Router, TypeScript y Tailwind CSS.
- Preparar modelos y datos simulados que permitan desarrollar las tres vistas descritas en `CONTEXT.md` sin backend.
- Compartir la representación de alojamientos y sus tarjetas entre Home y Catálogo; mantener una identidad visual y una adaptación responsive coherentes.
- Mantener la navegación interna mediante `Link` y la validación con ESLint, TypeScript y pruebas funcionales pertinentes cuando estén disponibles.

**Fuera del alcance:** implementar las vistas Home, Catálogo o Detalle, instalar paquetes o realizar commits. Foundation no sustituye las especificaciones ni la implementación incremental de esas vistas. Quedan fuera backend, reservas reales, autenticación, pagos e integración de mapas; el mapa requerido en Catálogo es un espacio reservado.

**Observaciones, no requisitos funcionales:** experiencias, favoritos, reseñas, calendario, descarga de aplicación, pie de página y elección de habitación aparecen en las capturas o en las propuestas visuales, pero su funcionalidad no está aprobada por el alcance académico. No deben añadirse por inferencia.

## 3. Arquitectura y organización

**Requisitos existentes:**

- `/app` aloja las rutas y sus composiciones; `/components` aloja piezas reutilizables; `/types` contiene modelos compartidos; `/data`, cuando sea necesaria, contiene datos simulados. `/public` contiene recursos estáticos.
- Utilizar componentes de servidor por defecto y componentes de cliente únicamente para interactividad, estado o efectos. Los componentes funcionales se definen mediante `const`.
- Mantener responsabilidad única, evitar duplicaciones y abstracciones prematuras, y respetar el alias existente `@/*`.
- Antes de escribir código, consultar la guía pertinente de la versión instalada de Next.js y sus avisos de obsolescencia.

**Propuesta pendiente de aprobación:** organizar componentes por dominio (`layout`, alojamiento y elementos de interfaz) solo cuando existan piezas efectivamente compartidas; la división exacta y los nombres se definirán en la planificación.

## 4. Modelos de datos compartidos

**Requisitos existentes:** los modelos deben estar tipados en TypeScript y representar información suficiente para las funcionalidades académicas, sin depender de un backend. Home y Catálogo necesitan datos compatibles con una tarjeta reutilizable; Detalle necesita información del alojamiento, anfitrión, imágenes, servicios y datos para el selector de huéspedes.

**Modelos compartidos aprobados:**

| Modelo | Datos mínimos propuestos | Necesidad que cubre |
|---|---|---|
| Categoría | Identificador y etiqueta. | Filtro por categoría en Home. |
| Imagen | Fuente y texto alternativo. | Tarjeta y galería navegable. |
| Anfitrión | Nombre y, si está disponible, información descriptiva e imagen. | Información de anfitrión en Detalle. |
| Servicio | Identificador y etiqueta. | Lista de servicios en Detalle. |
| Alojamiento | Identificador estable, título, ubicación, categorías, `pricePerNight` numérico en EUR, valoración obligatoria, imágenes, descripción, anfitrión, servicios y capacidad de huéspedes. | Búsqueda, filtrado, ordenación, tarjeta y detalle. |

El mismo modelo es la fuente de tarjeta y detalle. El mínimo del selector es 1 y el máximo es la capacidad de cada alojamiento. Los contratos anteriores de `CONTEXT.md` que usan precio total o valoración opcional se sustituyen para foundation por estas decisiones aprobadas; no se duplican datos.

## 5. Datos simulados para las tres vistas

**Requisitos existentes:** los datos serán simulados y no dependerán de servicios de backend. Deben permitir el filtrado en tiempo real y por categorías en Home, listar y ordenar por precio en Catálogo, y mostrar galería, alojamiento, anfitrión, servicios y selector de huéspedes en Detalle. Home y Detalle requieren simular carga; la duración no está definida.

**Aprobado:** un conjunto centralizado de 20 alojamientos ficticios con identificadores únicos y referencias de categoría coherentes; categorías, ubicaciones y precios distintos y varias imágenes placeholder locales para permitir futuras comprobaciones. Cada alojamiento se relaciona con su detalle mediante el mismo identificador. No reutilizar fotografías de las capturas.

El precio es por noche en EUR y el selector admite de 1 huésped hasta la capacidad del alojamiento. Las fechas y la reserva operativa no forman parte de foundation.

## 6. Identidad visual y responsive

**Requisitos existentes:** diseño mobile-first desde 375 px y adaptación a escritorio desde 768 px, siguiendo las especificaciones visuales aprobadas. La adaptación debe mantener legibles los contenidos y accesibles los controles.

**Observado en las referencias móviles:** fondos mayormente blancos, texto oscuro y secundario gris, divisores sutiles, fotografías prominentes, controles redondeados y acentos de color. Home y Catálogo muestran buscador y categorías superiores, secciones de tarjetas en filas horizontales y navegación inferior. Detalle muestra una imagen principal a ancho completo, controles superpuestos y contenido organizado verticalmente.

**Límites de la referencia:** las tres capturas son móviles; no establecen distribución de escritorio, tipografía exacta ni medidas. La captura de Detalle contiene zonas superpuestas o repetidas y no permite inferir con seguridad todo el orden o comportamiento. El diseño visual del anfitrión y del espacio de mapa de Catálogo tampoco se aprecia claramente.

**Aprobado:** fondo blanco, acentos coral, tipografía limpia, tarjetas redondeadas y Tailwind CSS, con enfoque mobile-first desde 375 px y adaptación a escritorio desde 768 px. Las composiciones concretas de las vistas y los elementos adicionales observados se resuelven en sus respectivas funcionalidades.

## 7. Reutilización de componentes

**Requisitos existentes:** componentes con responsabilidad única, reutilizables y sin duplicaciones; la misma tarjeta de alojamiento se utilizará en Home y Catálogo. Las rutas pueden recibir datos compartidos sin copiar su definición.

La tarjeta compartida se implementa en foundation. Una presentación compartida de carga y piezas comunes para búsqueda, categorías o navegación se evaluarán en sus funcionalidades, cuando exista un contrato compartido. Reutilizar un espacio reservado no implica integrar un mapa interactivo.

## 8. Restricciones técnicas

- Next.js 16 y App Router; React, TypeScript y Tailwind CSS con la configuración existente. No agregar una biblioteca de componentes preconstruidos.
- Datos simulados sin backend; navegación interna mediante `Link`; componentes funcionales definidos con `const`.
- `useState` y `useEffect` donde corresponda, sin introducir estado o efectos innecesarios. Server Components por defecto; Client Components para interactividad, estado o efectos.
- Mantener las rutas, componentes, tipos y datos separados. No incorporar dependencias adicionales sin justificar su necesidad y obtener aprobación.
- Validar con ESLint, `npx tsc --noEmit` y pruebas funcionales pertinentes disponibles; informar las validaciones no disponibles. No efectuar commits ni push sin autorización.
- Consultar `CONTEXT.md` y las especificaciones de la funcionalidad antes de modificar el proyecto; seguir Specify → Plan → Tasks → Implement → Validate.

## 9. Criterios de aceptación verificables

**Para aprobar este documento en Specify:**

1. Este documento identifica alcance, exclusiones, organización, modelos, datos, diseño, reutilización, restricciones y decisiones pendientes sin sustituir el contenido de `CONTEXT.md`.
2. Los requisitos académicos están diferenciados de observaciones visuales y propuestas pendientes; no se exige una funcionalidad adicional solo porque aparece en una captura.
3. Las fases `plan.md` y `tasks.md` no se completan y no se modifica código de aplicación, ni se instalan dependencias o crean commits en esta fase.

**Para validar la implementación de foundation:**

1. La inspección del repositorio confirma la separación de rutas, componentes, tipos y datos; los modelos y datos simulados cumplen los contratos aprobados y compilan con TypeScript.
2. Los datos aprobados permiten identificar alojamientos y sus detalles, comprobar categorías y comparar precios numéricos; la misma estructura de tarjeta puede servir a Home y Catálogo sin duplicar su modelo.
3. La base respeta los puntos de referencia de 375 px y 768 px sin desbordamiento horizontal involuntario ni solapamiento de contenido; las filas horizontales deliberadas no cuentan como desbordamiento de página.
4. ESLint y `npx tsc --noEmit` finalizan sin errores; se ejecutan las pruebas funcionales pertinentes disponibles y se informan las que no existan.
5. No se incorporan backend, bibliotecas de componentes ni dependencias sin aprobación; no se implementan como requisitos nuevas interacciones inferidas únicamente de las capturas.

Los criterios de interacción propios de Home, Catálogo y Detalle se verificarán en sus respectivas funcionalidades, no como condición de entrega de esta fase documental.

## 10. Dependencias, contradicciones y decisiones pendientes

### Dependencias

- Las especificaciones de Home, Catálogo y Detalle dependerán de los contratos de tipos, datos e identidad visual de foundation.
- La verificación visual de escritorio requiere referencias o criterios aprobados; las capturas actuales solo muestran móvil.
- Las imágenes placeholder locales se crean para este proyecto; los precios, la moneda y los límites de huéspedes ya están aprobados.

### Contradicciones o ambigüedades

- El contexto académico exige contador, ordenación y espacio de mapa en Catálogo, aunque no se aprecian en su captura; prevalecen los requisitos académicos.
- Detalle requiere información del anfitrión, pero la referencia es de un hotel y no presenta claramente un módulo de anfitrión; no se puede deducir su diseño.
- `CONTEXT.md` propone `RoomPage` con `params: { id: string }`, pero la firma real debe contrastarse con la documentación de la versión instalada de Next.js 16 antes de implementarla; no asumir que la propuesta sea válida.
- El contexto cita `context.md`, pero el archivo existente se llama `CONTEXT.md`. Consultar este último mientras conserve ese nombre.

### Pendientes de aprobación

1. Concretar en las funcionalidades correspondientes las composiciones de escritorio y el diseño de anfitrión, reserva y mapa; no bloquean los modelos ni la tarjeta de foundation.
2. Los elementos adicionales observados, como favoritos, experiencias, reseñas y calendario, quedan fuera del alcance actual.
3. La ampliación de búsqueda y categorías a Catálogo no está aprobada; el filtrado explícito corresponde a Home.
