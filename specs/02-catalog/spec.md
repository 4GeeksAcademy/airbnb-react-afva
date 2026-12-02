# Especificación: 02-catalog

## Objetivo y alcance

La ruta `/catalog` muestra los 20 alojamientos ficticios de Foundation, su número de resultados y un selector de ordenación por precio por noche ascendente o descendente. Reutiliza `AccommodationCard` y proporciona un espacio reservado identificado con el texto «Mapa», sin mapa interactivo. La navegación interna usa `Link`.

El mapa se sitúa debajo del listado en móvil y a su derecha desde 768 px. No se implementan filtros adicionales de catálogo, backend, favoritos, autenticación ni mapas reales.

## Referencia y prioridades

La captura `docs/references/airbnb/airbnb_catalogo.jpg` muestra secciones móviles con tarjetas horizontales, búsqueda y categorías; no muestra claramente contador, ordenación ni mapa. Los requisitos académicos y la distribución de mapa indicada por el usuario prevalecen frente a la captura. La identidad blanca, coral, tipografía limpia y tarjetas redondeadas deriva de Foundation.

## Requisitos funcionales

- El listado usa el modelo `Accommodation` y los datos centralizados existentes, sin duplicarlos ni mutarlos.
- El contador indica el número de alojamientos mostrados; con los datos actuales son 20.
- Un control accesible actualiza mediante `useState` el orden numérico de `pricePerNight`, ascendente o descendente, sin modificar el conjunto original.
- Cada tarjeta utiliza `AccommodationCard` y conserva su enlace interno a `/rooms/[id]`; `Link` permite volver a Home.
- El espacio de mapa tiene el texto visible «Mapa» y se dispone conforme al ancho indicado; no carga servicios externos.
- La interfaz mantiene legibilidad, foco y ausencia de desbordamiento de página desde 375 px.

## Criterios de aceptación

1. `/catalog` responde y muestra 20 resultados y 20 tarjetas del conjunto compartido.
2. Seleccionar precio ascendente produce una secuencia no decreciente; descendente produce una secuencia no creciente. Cambiar de orden no altera los datos de Foundation.
3. La etiqueta del contador coincide con el número de tarjetas y los enlaces usan el identificador de cada alojamiento.
4. A 375 px el mapa aparece después del listado; a 768 px y 1440 px aparece a su derecha, sin solapamientos ni desbordamiento horizontal.
5. Inicio y tarjetas usan navegación interna mediante `Link`; la navegación efectiva a Detalle se verifica cuando exista la ruta.
6. ESLint, TypeScript y compilación pasan; las comprobaciones visuales y funcionales ejecutadas se registran en tareas.
