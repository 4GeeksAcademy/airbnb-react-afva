Vamos a desarrollar un prototipo de una plataforma de alquiler vacacional inspirado en Airbnb, siguiendo una metodología Spec-Driven Development.

El proyecto ya está configurado con Next.js 16, React, TypeScript, Tailwind CSS y App Router.

Crea un archivo `context.md` en la raíz del proyecto que recoja:

**1. Contexto de negocio**
- Descripción del proyecto.
- Objetivo del prototipo.
- Usuarios objetivo y sus necesidades.

**2. Alcance funcional**

Home (`/`):
- Barra de navegación.
- Buscador con filtrado en tiempo real.
- Filtros por categorías.
- Tarjetas de alojamientos.
- Simulación de carga de datos.

Catálogo (`/catalog`):
- Listado de alojamientos.
- Número de resultados.
- Ordenación por precio ascendente y descendente.
- Reutilización de las tarjetas de Home.
- Espacio reservado para el mapa.

Detalle del alojamiento (`/rooms/[id]`):
- Galería de imágenes con navegación.
- Información del alojamiento.
- Información del anfitrión.
- Servicios disponibles.
- Tarjeta de reserva con selector de huéspedes.
- Simulación de carga de datos.

**3. Restricciones técnicas**
- Componentes funcionales definidos mediante `const`.
- TypeScript para los modelos de datos.
- Tailwind CSS para los estilos.
- Navegación interna mediante `Link`.
- Diseño mobile-first desde 375 px y adaptación a escritorio desde 768 px.
- Datos simulados, sin backend.
- Componentes reutilizables con responsabilidad única.
- Uso de `useState` y `useEffect` donde corresponda.

**4. Especificaciones visuales**
- Reserva una sección para cada vista.
- Estas secciones se completarán posteriormente mediante el análisis de capturas reales de Airbnb utilizando Vision.

## 5. Especificaciones derivadas de las capturas

### Criterio de lectura

- Las secciones funcionales anteriores siguen siendo la fuente de requisitos aprobados.
- En esta sección, **Observado** describe únicamente lo visible en `docs/references/airbnb/airbnb_home.jpg`, `airbnb_catalogo.jpg` y `airbnb_habitaciones.jpg`. Un control visible no implica que su comportamiento forme parte del alcance.
- Los nombres y contratos de componentes siguientes son una propuesta de descomposición para las vistas, no una implementación.
- Las tres capturas muestran vistas estrechas de móvil. No permiten especificar una composición de escritorio concreta. Se mantiene el requisito mobile-first desde 375 px y adaptación desde 768 px; columnas, posiciones fijas y distribución exacta en escritorio quedan pendientes de una referencia aprobada.

### Tipos de datos compartidos propuestos

Estos contratos describen los datos que necesitan los componentes; no crean todavía archivos ni modelos de aplicación.

```ts
interface CategoryOption {
	id: string;
	label: string;
	icon?: string;
}

interface AccommodationSummary {
	id: string;
	title: string;
	imageUrl: string;
	datesLabel: string;
	totalPrice: number;
	currency: string;
	rating?: number;
	badgeLabel?: string;
	hostLabel?: string;
}

interface ImageItem {
	src: string;
	alt: string;
}

interface HostSummary {
	name: string;
	avatarUrl?: string;
	description?: string;
}

interface AmenityItem {
	id: string;
	label: string;
	icon?: string;
}

interface RoomOption {
	id: string;
	name: string;
	imageUrl: string;
	description: string;
	totalPrice: number;
	currency: string;
}
```

Los nombres exactos de las propiedades pueden ajustarse al consolidar los datos simulados. No deben añadirse datos de backend.

### Home (`/`)

**Observado en la captura:** buscador y categorías en la parte superior; carruseles horizontales de experiencias, alojamientos y hoteles, con título y flecha por sección; imágenes con distintivo y favorito superpuestos; información breve bajo cada imagen; navegación inferior fija; bloque de inspiración y pie de página. Las secciones de experiencias, hoteles, inspiración y pie son elementos visuales de la referencia y no amplían por sí solos el alcance funcional definido.

**Jerarquía propuesta:**

```text
HomePage (Server Component; app/page.tsx)
└── HomeContent (Client Component)
		├── ExploreHeader
		│   ├── SearchBar
		│   └── CategoryFilterBar
		├── ExperienceRail (observado; alcance funcional pendiente)
		│   └── ExperienceCard
		├── AccommodationRail (repetible)
		│   └── AccommodationCard
		├── InspirationSection (observado; alcance funcional pendiente)
		├── MobileBottomNavigation
		└── SiteFooter
```

| Componente | Responsabilidad | Props necesarias |
|---|---|---|
| `HomePage` | Componer la ruta y pasar datos simulados a la vista. | Ninguna prop de ruta. |
| `HomeContent` | Coordinar búsqueda, categoría seleccionada, contenido y estado de carga de Home. | `categories: CategoryOption[]`; `accommodations: AccommodationSummary[]`; `experienceCards: ExperienceCardData[]`. |
| `ExploreHeader` | Agrupar la búsqueda y los filtros visibles; también se usa en Catálogo. | `query: string`; `categories: CategoryOption[]`; `selectedCategoryId: string`; `onQueryChange: (query: string) => void`; `onCategoryChange: (categoryId: string) => void`. |
| `SearchBar` | Mostrar y editar el texto de búsqueda. | `query: string`; `onQueryChange: (query: string) => void`; `placeholder: string`. |
| `CategoryFilterBar` | Presentar las categorías como controles seleccionables. | `categories: CategoryOption[]`; `selectedId: string`; `onSelect: (categoryId: string) => void`. |
| `ExperienceRail` | Presentar la sección horizontal de experiencias observada. | `title: string`; `cards: ExperienceCardData[]`. |
| `ExperienceCard` | Mostrar imagen y nombre de una experiencia. | `item: ExperienceCardData`. |
| `AccommodationRail` | Mostrar un título y una fila horizontal de alojamientos. Se comparte con Catálogo. | `title: string`; `subtitle?: string`; `items: AccommodationSummary[]`. |
| `AccommodationCard` | Mostrar imagen, título, fecha, precio, valoración y distintivo opcional. Se comparte con Catálogo. | `accommodation: AccommodationSummary`; `onFavoriteToggle?: () => void`. |
| `InspirationSection` | Presentar las pestañas de inspiración y los destinos observados. | `categories: string[]`; `destinations: DestinationLink[]`. |
| `MobileBottomNavigation` | Mostrar las entradas inferiores visibles en móvil. También se usa en Catálogo. | `activeItem: string`; `items: NavigationItem[]`. La navegación de Favoritos e Inicio de sesión no está definida en el alcance funcional actual. |
| `SiteFooter` | Agrupar enlaces informativos, idioma, moneda y enlaces legales observados al final de la página. | `groups: FooterLinkGroup[]`; `localeLabel: string`; `currencyLabel: string`. |

`ExperienceCardData`, `DestinationLink`, `NavigationItem` y `FooterLinkGroup` son tipos de datos propuestos que deberán definirse si se implementan esas secciones visuales.

**Responsive:** en la captura móvil, la búsqueda y las categorías se apilan y las categorías pueden desbordarse horizontalmente; los carruseles muestran tarjetas en una fila con desplazamiento horizontal; la navegación inferior permanece fija; inspiración y pie se apilan en bloques estrechos. En escritorio se debe conservar el orden semántico y adaptar el ancho sin fijar todavía el número de columnas.

**Estado y efectos:** `HomeContent` necesita `query`, `selectedCategoryId` e `isLoading`. Los resultados filtrados se derivan de la búsqueda y categoría actuales, sin estado duplicado. La carga simulada requerida se puede representar con `useEffect` y una limpieza al desmontar; la duración no está especificada. El comportamiento de favoritos y flechas de carrusel se ve en la imagen, pero no está definido como requisito funcional.

### Catálogo (`/catalog`)

**Observado en la captura:** franja para descargar la aplicación; buscador y categorías; títulos de secciones por destino y carruseles de alojamientos; navegación inferior fija y pie de página. La captura no muestra claramente contador de resultados, ordenación ni mapa; estos tres elementos sí forman parte del alcance funcional escrito y deben mantenerse en la vista aunque su aspecto no pueda deducirse de esta imagen.

**Jerarquía propuesta:**

```text
CatalogPage (Server Component; app/catalog/page.tsx)
├── AppDownloadBanner
├── ExploreHeader
└── CatalogContent (Client Component)
		├── CatalogToolbar
		│   ├── ResultCount
		│   └── PriceSortControl
		├── CatalogListings
		│   └── AccommodationRail
		│       └── AccommodationCard
		├── MapPlaceholder
		├── MobileBottomNavigation
		└── SiteFooter
```

| Componente | Responsabilidad | Props necesarias |
|---|---|---|
| `CatalogPage` | Componer la ruta y proporcionar los datos simulados. | Ninguna prop de ruta. |
| `AppDownloadBanner` | Mostrar la invitación a abrir o descargar la aplicación que aparece en las capturas de Catálogo y Detalle. | Ninguna para el contenido estático; callbacks opcionales solo si se aprueba el comportamiento de cerrar o abrir. |
| `CatalogContent` | Coordinar el listado, la ordenación y el mapa reservado. | `sections: CatalogSection[]`; `mapLabel: string`. |
| `CatalogToolbar` | Agrupar el contador y el control de ordenación. | `resultCount: number`; `sortOrder: "price-asc" | "price-desc"`; `onSortChange: (sortOrder: "price-asc" | "price-desc") => void`. |
| `ResultCount` | Mostrar el número de alojamientos disponibles tras aplicar los criterios vigentes. | `count: number`. |
| `PriceSortControl` | Permitir seleccionar precio ascendente o descendente. | `value: "price-asc" | "price-desc"`; `onChange: (value: "price-asc" | "price-desc") => void`. |
| `CatalogListings` | Agrupar las secciones de resultados del catálogo. | `sections: CatalogSection[]`. |
| `MapPlaceholder` | Reservar el espacio de mapa solicitado sin integrar un proveedor de mapas. | `label: string`. |

`CatalogSection` agrupa `title`, `subtitle?` y `items: AccommodationSummary[]`. `ExploreHeader`, `AccommodationRail`, `AccommodationCard`, `MobileBottomNavigation` y `SiteFooter` se reutilizan según la jerarquía indicada en Home.

**Responsive:** la referencia muestra encabezado, secciones y carruseles apilados, con tarjetas desplazables horizontalmente y navegación fija inferior. El mapa no se aprecia en la captura. La ubicación y visibilidad del espacio de mapa en móvil y escritorio quedan por definir visualmente; no asumir que abre un mapa interactivo.

**Estado y efectos:** `sortOrder` es estado local; los alojamientos ordenados y `resultCount` se calculan a partir de los datos, sin duplicarlos en estado. La ordenación se actualiza al seleccionar ascendente o descendente. No se requiere `useEffect` para ordenar datos locales. La búsqueda y las categorías aparecen visualmente, pero la aplicación de esos filtros al Catálogo no está especificada por separado en los requisitos funcionales; confirmar antes de ampliar ese comportamiento.

### Detalle (`/rooms/[id]`)

**Observado en la captura:** franja de descarga de la aplicación; galería a todo el ancho, controles superpuestos y contador de imágenes; resumen de precio y fechas; llamada a elegir habitación; textos destacados; selector/calendario de fechas y viajeros; tarjetas de opciones de habitación; información descriptiva; mosaico de imágenes; servicios; ubicación con espacio de mapa; valoraciones y reseñas; información normativa; enlaces a destinos y pie. La captura corresponde a un hotel y no muestra un bloque de anfitrión claramente diferenciado.

**Jerarquía propuesta:**

```text
RoomPage (Server Component; app/rooms/[id]/page.tsx)
├── AppDownloadBanner
└── RoomContent (Client Component)
		├── RoomGallery
		├── ReservationPanel
		│   └── GuestSelector
		├── PropertyHighlights (observado; visual)
		├── RoomOptionsList (observado; interacción no definida)
		├── HostInformation (requisito funcional; aspecto no verificable en la captura)
		├── PropertyDescription
		├── PhotoGrid
		├── AmenitiesList
		├── LocationSection
		│   └── MapPlaceholder
		├── ReviewsSection (observado; fuera del alcance funcional actual)
		├── HouseRulesSection (observado; fuera del alcance funcional actual)
		└── SiteFooter
```

| Componente | Responsabilidad | Props necesarias |
|---|---|---|
| `RoomPage` | Resolver el identificador de ruta, obtener el alojamiento simulado y componer la vista. | `params: { id: string }` según la convención vigente de Next.js 16. |
| `RoomContent` | Coordinar galería, información, reserva y estado de carga. | `room: RoomDetailData`. |
| `RoomGallery` | Presentar imágenes, imagen activa, contador y controles visibles. | `images: ImageItem[]`; `activeIndex: number`; `onIndexChange: (index: number) => void`. Los callbacks de compartir y favorito quedan fuera del comportamiento definido. |
| `ReservationPanel` | Presentar precio y selector de huéspedes requerido por el alcance funcional. | `totalPrice: number`; `currency: string`; `guestCount: number`; `onGuestCountChange: (count: number) => void`. Las fechas mostradas en la captura pueden recibirse como etiquetas estáticas; su selección no está especificada. |
| `GuestSelector` | Incrementar o reducir el número de huéspedes dentro de los límites proporcionados. | `value: number`; `min: number`; `max: number`; `onChange: (value: number) => void`. Los límites deben proceder de los datos y no inventarse. |
| `PropertyHighlights` | Mostrar los resúmenes con icono y texto observados sobre ubicación o características. | `items: PropertyHighlight[]`. Son contenido visual de referencia, no requisitos funcionales adicionales. |
| `RoomOptionsList` | Mostrar las opciones de habitación representadas en la captura. | `options: RoomOption[]`. La selección y reserva de habitaciones no están descritas en el alcance actual. |
| `HostInformation` | Presentar la información del anfitrión requerida funcionalmente. | `host: HostSummary`. El diseño concreto queda pendiente porque la captura no muestra un módulo equivalente inequívoco. |
| `PropertyDescription` | Mostrar el nombre y la descripción del alojamiento. | `title: string`; `description: string`. |
| `PhotoGrid` | Presentar imágenes adicionales del alojamiento en mosaico. | `images: ImageItem[]`. |
| `AmenitiesList` | Mostrar los servicios disponibles requeridos. | `items: AmenityItem[]`. El botón de expandir se observa, pero el alcance no define el comportamiento de expandir/contraer. |
| `LocationSection` | Mostrar dirección y el espacio reservado para ubicación. | `address: string`; `mapLabel: string`. |
| `ReviewsSection` | Representar la puntuación y reseñas visibles en la captura. | `rating: number`; `reviewCount: number`; `reviews: ReviewSummary[]`. Esta sección es solo observada y no está en el alcance funcional actual. |
| `HouseRulesSection` | Agrupar la información normativa observada. | `groups: HouseRuleGroup[]`. Solo observación visual. |

`RoomDetailData` agrupa los datos del alojamiento y sus secciones. `PropertyHighlight`, `ReviewSummary` y `HouseRuleGroup` son tipos propuestos y solo se definen si esas secciones visuales se aprueban.

**Responsive:** la captura móvil usa una galería de ancho completo con controles superpuestos y contador; el contenido fluye en una columna; las habitaciones aparecen en tarjetas apiladas; servicios, reseñas y normas también se apilan. En escritorio se debe conservar el orden y permitir una distribución más amplia, pero no se especifican columnas ni una tarjeta de reserva fija porque no hay captura de escritorio.

**Estado y efectos:** `RoomContent` necesita `isLoading` para la carga simulada requerida; puede gestionarse con `useEffect` y limpieza al desmontar, sin fijar una duración no aprobada. `RoomGallery` mantiene `activeIndex` para la navegación entre imágenes y `GuestSelector` actualiza `guestCount`. El calendario, la elección de habitación, expansión de servicios, reseñas, compartir y favorito son elementos o controles observados; sus transiciones y efectos no forman parte del alcance actual. No añadir estado para ellos hasta aprobar su comportamiento.

### Componentes compartidos y límites

- `ExploreHeader`, `SearchBar` y `CategoryFilterBar`: Home y Catálogo. El filtrado en tiempo real está definido para Home; no extenderlo automáticamente a Catálogo sin confirmación.
- `AccommodationRail` y `AccommodationCard`: Home y Catálogo. La reutilización de las tarjetas está definida funcionalmente.
- `AppDownloadBanner`: observado en Catálogo y Detalle; su acción no está especificada.
- `MobileBottomNavigation`: observado en Home y Catálogo; destinos y navegación de Favoritos e Inicio de sesión no están definidos.
- `SiteFooter`: observado en las tres capturas; sus enlaces son referencia visual, no alcance funcional aprobado.
- `MapPlaceholder`: reutilizable donde el contexto solicita un espacio para el mapa; no implica integración de mapas.
- `LoadingState`: puede compartir la presentación de carga de Home y Detalle, cuyos estados de carga simulada sí están en el alcance funcional.

Antes de implementar interacciones observadas pero no definidas funcionalmente, solicita aprobación y actualiza este documento. No añadas dependencias de interfaz, mapas, calendarios o carruseles por inferencia de las capturas.

No inventes requisitos adicionales ni implementes componentes todavía. Genera únicamente el archivo `context.md` para su revisión.