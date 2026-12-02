# Especificación: 01-home

**Estado:** Specify. La presente solicitud aprueba los requisitos de Home y la creación de `LoadingState` compartido; no autoriza implementar código en esta fase.

## Objetivo y alcance

Crear la página `/` para explorar y filtrar los alojamientos ficticios de Foundation, con una presentación inspirada en la referencia móvil de Airbnb. La página incluirá barra de navegación con logo, buscador y menú de usuario; categorías horizontales con iconos y estado activo; cuadrícula responsive de tarjetas; carga simulada e indicador visible. Reutilizará `AccommodationCard`, los modelos y los datos existentes.

No incluye implementar Catálogo o Detalle, autenticación, reservas, favoritos, experiencias, reseñas, selección de fechas, backend ni dependencias adicionales. El menú de usuario no debe fingir autenticación ni enlazar a rutas inexistentes.

## Requisitos funcionales

1. La barra muestra el logo enlazado a `/` mediante `Link`, un buscador etiquetado y un control de menú de usuario accesible. El menú se abre y cierra; no se presupone que existan cuentas o acciones de autenticación.
2. El buscador usa `useState` y actualiza los resultados al escribir, sin envío de formulario. La búsqueda compara título y ubicación, sin distinguir mayúsculas ni tildes; una consulta vacía no restringe resultados.
3. Las categorías proceden de `categories` de Foundation. Cada categoría tiene un icono y una etiqueta; una opción «Todas» restablece el filtro. La categoría activa se distingue visualmente y se comunica a tecnologías de asistencia.
4. Búsqueda y categoría se aplican conjuntamente. Si no hay coincidencias, se muestra un estado vacío legible, sin tarjetas anteriores residuales.
5. Se presenta una cuadrícula de alojamientos que reutiliza `AccommodationCard` y el conjunto centralizado existente, sin duplicar registros. Cada tarjeta conserva imagen, título, ubicación, precio por noche en EUR y valoración.
6. La carga inicial se simula con `useEffect` y `setTimeout`; durante la espera se muestra `LoadingState`, aprobado como componente visual reutilizable entre Home y Detalle. Al concluir se muestran los resultados. El temporizador se limpia al desmontar y no se simula una petición de red.
7. El logo utiliza `Link` para la navegación interna; la tarjeta existente enlaza a `/rooms/[id]`. La ruta de Detalle todavía no existe: en Home se comprueba el destino del enlace, no la navegación efectiva al alojamiento.
8. Los controles deben funcionar con teclado, tener nombres accesibles y mostrar foco visible. Los iconos decorativos no duplican su etiqueta accesible.

## Diseño y responsive

**Referencia observada:** en `docs/references/airbnb/airbnb_home.jpg`, el buscador y las categorías están arriba; las categorías y secciones de imágenes se desplazan horizontalmente en móvil; el fondo es claro, la tipografía oscura y las imágenes tienen bordes redondeados. La captura también muestra experiencias, favoritos, navegación inferior y pie de página, que no se convierten en alcance funcional por aparecer en la imagen.

**Requisitos prioritarios:** fondo blanco, acentos coral, tipografía limpia y tarjetas redondeadas de Foundation. Desde 375 px, el encabezado debe adaptarse sin solaparse y las categorías permiten desplazamiento horizontal intencionado. La cuadrícula se adapta al espacio disponible; desde 768 px se dispone para escritorio. El número exacto de columnas es una decisión técnica del plan, no algo deducido de la captura. No debe existir desbordamiento horizontal involuntario de la página.

Los placeholders locales actuales son imágenes provisionales; no copiar imágenes ni marcas protegidas de las capturas. El logo es un identificador visual del prototipo y no implica usar el logotipo oficial de Airbnb.

## Criterios de aceptación verificables

- Al abrir `/`, se muestra un indicador de carga y, al terminar la espera simulada, se presentan los 20 alojamientos cuando no hay filtros activos.
- Escribir `cadiz` muestra alojamientos de Cádiz sin recargar; modificar o borrar el texto actualiza inmediatamente los resultados.
- Seleccionar una categoría muestra solo alojamientos que la incluyen; «Todas» elimina ese filtro. Con texto y categoría activos, se cumple la intersección de ambos criterios.
- Una búsqueda sin coincidencias muestra un estado vacío. Un cambio posterior que sí coincida vuelve a mostrar tarjetas.
- La categoría activa es visualmente distinguible y accesible; buscador, categorías y menú de usuario se manejan con teclado.
- Cada resultado reutiliza `AccommodationCard`, muestra precio por noche y valoración, y contiene el enlace correspondiente a su identificador. No se afirma que la ruta de Detalle funcione todavía.
- A 375 px y 768 px, el encabezado, indicador, categorías y tarjetas son legibles y no se solapan; no hay desbordamiento horizontal de la página. El desplazamiento deliberado de categorías sí está permitido.
- El temporizador se cancela al desmontar. `npm run lint`, `npx tsc --noEmit` y `npm run build` finalizan sin errores; se ejecutan las pruebas funcionales pertinentes disponibles y se informan las que no existan.

## Dependencias y pendientes

- Foundation proporciona `Accommodation`, `Category`, 20 registros, categorías, imágenes placeholder, estilos base y `AccommodationCard`. `LoadingState` está aprobado por esta solicitud y se implementará durante Home.
- La integración y revisión responsive de la tarjeta y sus imágenes resuelven la parte de F11 de Foundation correspondiente a Home. La reutilización en Catálogo y la navegación efectiva a Detalle siguen pendientes de sus respectivas vistas.
- La captura no define escritorio ni el contenido funcional del menú de usuario; el plan debe mantener el menú dentro del alcance aprobado. No hay un bloqueo para redactar las fases de Home.
