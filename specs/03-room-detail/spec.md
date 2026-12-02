# Especificación: 03-room-detail

## Objetivo y alcance

La ruta `/rooms/[id]` muestra un alojamiento ficticio identificado por su ID. Usa los datos compartidos, una carga simulada con indicador, galería navegable, información del alojamiento y anfitrión, servicios y tarjeta de reserva sin transacción. Incluye un enlace al Catálogo y una respuesta 404 para IDs inexistentes.

## Requisitos

- Resolver el identificador de ruta con la convención vigente de Next.js 16 y buscarlo en el conjunto centralizado. Un ID inexistente presenta la página 404, sin error interno.
- Mostrar `LoadingState` durante una carga simulada con `useEffect` y `setTimeout`, cancelando el temporizador al desmontar.
- La galería usa `useState`, botones anterior/siguiente accesibles, contador e imágenes locales; al llegar a un extremo continúa por el otro.
- Mostrar título, valoración, número de reseñas ficticio y ubicación. Mostrar avatar local, nombre y años ficticios del anfitrión.
- Presentar los servicios en una cuadrícula con iconos y etiquetas; precio por noche en EUR y selector de huéspedes controlado con `useState`, entre 1 y `guestCapacity`.
- La acción de reserva proporciona una confirmación simulada, sin backend, pago ni transacción real. El regreso a `/catalog` utiliza `Link`.
- Extender el modelo compartido únicamente con el número de reseñas y los datos de avatar y antigüedad requeridos; son valores ficticios derivados del registro centralizado, sin modificar los archivos de datos excluidos por el editor. No añadir calendario funcional, favoritos ni autenticación.

## Referencia y responsive

La captura de `airbnb_habitaciones.jpg` muestra una galería principal, información, servicios y reserva en una composición móvil, pero contiene secciones solapadas o repetidas. Los requisitos académicos prevalecen; no reproducir solapamientos ni funcionalidades adicionales observadas. Desde 375 px los bloques se apilan; desde 768 px la información y reserva pueden ocupar columnas separadas. Usar la identidad visual de Foundation y los placeholders locales existentes.

## Criterios de aceptación

1. Un ID válido muestra el alojamiento correspondiente después de la carga; un ID desconocido responde con 404.
2. Los botones de galería cambian la imagen y el contador en ambos sentidos, incluidos los extremos; los recursos locales cargan.
3. La valoración, cantidad de reseñas, ubicación, anfitrión, avatar, años, servicios y precio coinciden con los datos del alojamiento.
4. El selector nunca baja de 1 ni supera `guestCapacity`; la reserva no realiza ninguna operación económica ni petición de backend.
5. El enlace de regreso usa `Link`. A 375, 768 y 1440 px no hay solapamientos ni desbordamiento de página involuntario.
6. La carga, controles, navegación e imágenes se validan en navegador cuando esté disponible; ESLint, TypeScript y compilación pasan. Registrar las verificaciones no disponibles.
