# Plan técnico: 02-catalog

## Arquitectura

`app/catalog/page.tsx` es un componente de servidor que importa los alojamientos y los pasa a `CatalogContent`, límite de cliente con `useState` para el orden. El listado deriva una copia ordenada con `pricePerNight`; el contador se deriva de la longitud. `AccommodationCard` es compartida con Home y pasa al grafo de cliente al importarse desde `CatalogContent`.

```text
CatalogPage (servidor)
└── CatalogContent (cliente)
	├── navegación a Home (Link)
	├── encabezado, contador y PriceSortControl
	└── listado y MapPlaceholder
		└── AccommodationCard por alojamiento
```

## Archivos y contratos

| Archivo | Props / responsabilidad |
|---|---|
| `app/catalog/page.tsx` | Sin props; importa los datos simulados y compone la ruta. |
| `components/catalog/CatalogContent.tsx` | `accommodations: Accommodation[]`; controla orden y disposición. |
| `components/catalog/sortAccommodations.ts` | Ordenación pura por precio sobre una copia de los datos. |
| `components/catalog/PriceSortControl.tsx` | `value: "asc" \| "desc"`; `onChange: (value: "asc" \| "desc") => void`; selector etiquetado. |
| `components/catalog/MapPlaceholder.tsx` | Sin props; muestra «Mapa», sin integración externa. |
| `components/accommodation/AccommodationCard.tsx` | Se reutiliza con `accommodation: Accommodation`. |

Los datos y tipos permanecen en `data/` y `types/`; sin dependencias adicionales. La disposición es una columna en móvil y dos regiones desde `md` (768 px), con el mapa a la derecha. Las tarjetas conservan dimensiones adaptables.

## Validación

Comprobar el contador, ambos órdenes, que el array original no cambia, enlaces y mapa. Revisar 375, 768 y 1440 px en navegador si está disponible; comprobar imágenes, consola y ausencia de desbordamientos. Ejecutar ESLint, TypeScript y compilación en la validación final, sin repetirlas innecesariamente. Registrar límites reales si el entorno no dispone de navegador.
