# Plan técnico: 01-home

**Estado:** PLAN. Preparado para la futura implementación de `spec.md`; no se implementa código en esta fase. El usuario ha aprobado `LoadingState` compartido para Home y Detalle.

## Arquitectura y jerarquía

```text
HomePage (servidor: app/page.tsx)
└── HomeContent (cliente: estado y efecto)
	├── HomeHeader
	│   ├── Logo (Link a /)
	│   ├── SearchBar
	│   └── UserMenu
	├── CategoryFilterBar
	└── main
		├── LoadingState, mientras carga
		└── AccommodationGrid, cuando termina la carga
			├── AccommodationCard por resultado
			└── estado vacío, si no hay resultados
```

`HomePage` obtiene los datos locales de Foundation y los pasa como props serializables a `HomeContent`; no necesita estado ni efectos. `HomeContent` es el límite de cliente (`"use client"`) porque controla búsqueda, categoría y carga. Los componentes que importe desde ese límite se incorporan al grafo de cliente aunque no declaren su propia directiva; `AccommodationCard` sigue siendo compatible con servidor en otros usos y no se debe describir como renderizado exclusivamente en servidor dentro de Home. No introducir una directiva de cliente en cada archivo por defecto.

El encabezado contiene el logo enlazado a `/`, el buscador y el menú de usuario. El menú es un control de apertura y cierre accesible; no crear sesiones, rutas de autenticación ni acciones simuladas. El contenido concreto no debe prometer funciones no implementadas.

## Archivos previstos

| Archivo | Acción y responsabilidad |
|---|---|
| `app/page.tsx` | Sustituir la página inicial de Next.js por la composición de Home en servidor. |
| `components/home/HomeContent.tsx` | Límite de cliente, estado, efecto y composición. |
| `components/home/filterAccommodations.ts` | Filtrado puro por texto y categoría, sin duplicar datos. |
| `components/home/HomeHeader.tsx` | Logo, buscador y menú de usuario. |
| `components/home/SearchBar.tsx` | Campo controlado de búsqueda con etiqueta accesible. |
| `components/home/UserMenu.tsx` | Apertura y cierre accesibles del menú, sin autenticación. |
| `components/home/CategoryFilterBar.tsx` | Controles de categorías e iconos. |
| `components/home/AccommodationGrid.tsx` | Cuadrícula de tarjetas existentes y estado vacío. |
| `components/ui/LoadingState.tsx` | Presentación compartida de carga, independiente de temporizadores y datos. |
| `components/accommodation/AccommodationCard.tsx` | Reutilizar; modificar solo si la integración demuestra una necesidad compartida, por ejemplo ajustar `sizes` de imagen al ancho real de la cuadrícula. |
| `app/globals.css` | Reutilizar variables y estilos existentes; modificar solo si la composición aprobada lo necesita. |
| `specs/00-foundation/tasks.md` | Registrar evidencia de F08 y la parte de F11 comprobada en Home, sin marcar como completadas verificaciones pendientes de Catálogo o Detalle. |

No crear archivos de rutas de Catálogo o Detalle. Los nombres de componentes y archivos pueden ajustarse si se mantiene la responsabilidad única y los contratos descritos.

## Contratos de props

Los tipos `Accommodation` y `Category` se importan de `@/types/accommodation`; los datos se importan de `@/data/accommodations` y `@/data/categories`. No se añade un modelo paralelo de resumen ni se duplican datos.

| Componente | Props | Responsabilidad |
|---|---|---|
| `HomePage` | Sin props de ruta. | Obtener datos locales y componer la página. |
| `HomeContent` | `accommodations: Accommodation[]`; `categories: Category[]`. | Controlar filtros y carga; derivar resultados y componer la vista. |
| `HomeHeader` | `query: string`; `onQueryChange: (value: string) => void`. | Agrupar logo, buscador y menú. |
| `SearchBar` | `value: string`; `onChange: (value: string) => void`. | Campo controlado, con etiqueta accesible. |
| `UserMenu` | Sin props necesarias. | Control accesible de apertura y cierre; no autentica. |
| `CategoryFilterBar` | `categories: Category[]`; `selectedId: string \| null`; `onSelect: (id: string \| null) => void`. | Mostrar «Todas» (`null`), categorías e iconos; indicar selección. |
| `AccommodationGrid` | `accommodations: Accommodation[]`. | Reutilizar `AccommodationCard` o presentar estado vacío. |
| `AccommodationCard` | `accommodation: Accommodation` (existente). | Mostrar un alojamiento y su enlace. |
| `LoadingState` | `label: string`. | Mostrar un mensaje de carga con `role="status"`; no administra estado ni duración. |

Los iconos de categoría se resuelven por `Category.id` dentro de la capa de presentación, con alternativa genérica para identificadores desconocidos. No modificar el modelo compartido solo para añadir iconos ni instalar una biblioteca; usar recursos o símbolos locales accesibles y propios.

## Estados, efectos y eventos

- `query: string`, inicialmente `""`, se actualiza con `useState` en cada cambio del campo. Comparar `title` y `location` tras recortar y normalizar mayúsculas y tildes; no almacenar una copia de resultados en estado.
- `selectedCategoryId: string | null`, inicialmente `null`, representa «Todas». Al pulsar una categoría se actualiza con `useState`; un resultado coincide si pertenece a la categoría seleccionada y satisface el texto, simultáneamente.
- `isLoading: boolean`, inicialmente `true`, se desactiva con `useEffect` y `setTimeout`. Propuesta técnica: 600 ms para hacer visible el estado; no representa latencia real ni modifica los datos. El efecto limpia el temporizador al desmontar, también bajo la ejecución repetida de efectos en desarrollo.
- Mientras `isLoading` sea verdadero se muestra `LoadingState`; al terminar se muestran los resultados derivados o el estado vacío. Cambiar filtros durante la carga debe reflejarse cuando termine.
- El control de usuario puede usar `<details>/<summary>` o estado local para apertura y cierre, con teclado y foco visible. Sin acciones de cuenta, favoritos ni enlaces a rutas inexistentes.

## Distribución y diseño

Aplicar Tailwind y las variables de Foundation: blanco, texto oscuro, coral y tarjetas redondeadas. En móvil desde 375 px, permitir que el encabezado se reorganice, mantener categorías en una fila con desplazamiento horizontal y usar una cuadrícula de dos columnas si el contenido cabe sin solaparse. Desde 768 px, ampliar la cuadrícula a tres columnas y ajustar a cuatro en pantallas amplias si hay espacio suficiente; estos valores son decisiones técnicas de Home, no observaciones de la captura.

Los iconos deben tener tamaño estable, las imágenes una relación de aspecto estable y los títulos envolver el texto. Mantener el foco visible, controles etiquetados y selección accesible mediante `aria-pressed` u otra semántica equivalente. El único desplazamiento horizontal previsto es el de la fila de categorías; comprobar que no exista desbordamiento de página.

## Estrategia de validación

1. Comprobar que los 20 registros se muestren tras la carga y que el indicador sea visible antes; verificar limpieza del temporizador al desmontar.
2. Comprobar búsqueda inmediata por título y ubicación, mayúsculas y tildes, categorías, intersección, «Todas», estado vacío y recuperación. Verificar menú y filtros con teclado.
3. En navegador a 375 px y 768 px, revisar encabezado, carga, imágenes, cuadrícula, foco, legibilidad, solapamientos y ancho de página; comprobar desplazamiento intencional de categorías. Registrar la parte de F11 de Foundation que se resuelva en Home.
4. Verificar que la tarjeta use el mismo identificador en `href`; no dar por probada la navegación efectiva a Detalle ni la reutilización en Catálogo mientras no existan esas vistas. `LoadingState` se reutilizará en Detalle cuando se implemente.
5. Ejecutar `npm run lint`, `npx tsc --noEmit` y `npm run build`; ejecutar pruebas funcionales pertinentes existentes y, si no hay automatización disponible, documentar la comprobación manual. No crear pruebas nuevas salvo solicitud explícita.

## Dependencias y límites

La implementación depende de los modelos, datos, imágenes locales y tarjeta de Foundation ya disponibles. La integración de Home no exige completar Catálogo ni Detalle. F08 de Foundation puede cerrarse cuando `LoadingState` esté implementado y verificado; F11 y F12 permanecen abiertos hasta resolver también sus comprobaciones trasladadas a Catálogo y Detalle. La ruta de Detalle ausente es una limitación conocida, no se sustituye por una ruta temporal.
