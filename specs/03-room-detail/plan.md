# Plan técnico: 03-room-detail

## Arquitectura

`app/rooms/[id]/page.tsx` es un componente de servidor con `params: Promise<{ id: string }>`; espera los parámetros, busca el alojamiento por ID y llama a `notFound()` si no existe. Pasa el alojamiento válido a `RoomContent`, límite de cliente que controla la carga simulada y reutiliza `LoadingState`.

```text
RoomPage (servidor)
└── RoomContent (cliente)
	├── Link a Catálogo
	├── RoomGallery
	├── información y HostInformation
	├── AmenitiesList
	└── ReservationCard
		└── selector de huéspedes
```

## Archivos y contratos

| Archivo | Props / responsabilidad |
|---|---|
| `app/rooms/[id]/page.tsx` | `params: Promise<{ id: string }>`; busca el alojamiento o devuelve 404. |
| `components/room/RoomContent.tsx` | `accommodation: Accommodation`; gestiona carga y disposición. |
| `components/room/RoomGallery.tsx` | `images: AccommodationImage[]`; controla imagen activa con `useState`. |
| `components/room/HostInformation.tsx` | `host: Host`; muestra avatar, nombre y años. |
| `components/room/AmenitiesList.tsx` | `amenities: Amenity[]`; cuadrícula de servicios. |
| `components/room/ReservationCard.tsx` | `pricePerNight: number`; `guestCapacity: number`; controla huéspedes y confirmación simulada. |
| `components/room/controls.ts` | Cálculos puros de navegación circular y límites de huéspedes. |
| `types/room-detail.ts` | Extiende los modelos compartidos con `reviewCount`, `avatarUrl` y `yearsHosting` sin duplicar la definición de alojamiento. |
| `app/rooms/[id]/page.tsx` | Deriva los valores ficticios adicionales del registro existente al resolverlo; no modifica ni duplica el conjunto centralizado. |
| `public/images/placeholder-host.svg` | Avatar local original y provisional. |
| `components/ui/LoadingState.tsx` | Reutilización sin cambios de lógica. |

Los datos ficticios deben ser coherentes y tipados, sin duplicar la fuente. Los archivos existentes de `data/` están excluidos por la configuración del editor y no se modifican; los campos adicionales se derivan en la ruta a partir del alojamiento encontrado. La galería usa índices acotados y navegación circular. El selector deshabilita decremento en 1 e incremento en capacidad; no requiere fechas ni pago. La confirmación es local y efímera.

## Validación

Comprobar respuesta de IDs válidos e inexistentes, carga, limpieza, galería, límites, presentación de datos y enlace a Catálogo. Revisar 375, 768 y 1440 px, imágenes y consola en navegador si está disponible. Ejecutar validaciones técnicas finales y registrar cualquier limitación del entorno; no instalar dependencias ni crear rutas temporales.
