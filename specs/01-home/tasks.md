# Tareas: 01-home

**Estado:** implementación realizada; validaciones funcionales y visuales de navegador pendientes. No se han añadido dependencias ni se han realizado commits.

## Condiciones

- Seguir las dependencias y las instrucciones de `AGENTS.md`, `context.md`, `spec.md`, `plan.md` y Foundation. Consultar las guías pertinentes de Next.js instaladas antes de escribir código.
- Priorizar los requisitos académicos sobre elementos adicionales de la captura. No añadir autenticación, favoritos, experiencias o reservas por inferencia.
- Ejecutar verificaciones pertinentes tras cada cambio. No crear pruebas nuevas salvo solicitud explícita; usar pruebas funcionales existentes o comprobaciones manuales y registrar sus resultados.
- `LoadingState` compartido está aprobado. La ruta `/rooms/[id]` se implementa en Detalle; su navegación interactiva debe verificarse en la integración.

## Checklist

### H01. Revisar configuración y contratos

- [x] **Dependencias:** ninguna.
- **Archivos afectados:** ninguno previsto; consultar `app/page.tsx`, `types/accommodation.ts`, datos, `AccommodationCard.tsx`, estilos y documentación local de Next.js.
- **Trabajo:** confirmar contratos de Foundation, categorías, alias, límites de servidor/cliente y recursos disponibles.
- **Aceptación:** la implementación prevista utiliza los modelos y los 20 registros existentes, identifica las rutas futuras ausentes y no requiere dependencias nuevas.
- **Evidencia:** modelos, datos, tarjeta y guía local de Next.js revisados; no se han añadido dependencias.

### H02. Crear el indicador compartido de carga

- [x] **Dependencias:** H01.
- **Archivos afectados:** `components/ui/LoadingState.tsx`.
- **Trabajo:** implementar la presentación aprobada con `label: string` y semántica de estado accesible; sin temporizador propio.
- **Aceptación:** el componente acepta una etiqueta, informa el estado de carga y puede utilizarse desde Home y Detalle sin duplicar lógica o datos.
- **Evidencia:** `LoadingState` se reutiliza en ambas vistas y sus respuestas iniciales contienen el estado de carga; TypeScript y ESLint pasan.

### H03. Crear el encabezado y el buscador

- [ ] **Dependencias:** H01.
- **Archivos afectados:** `components/home/HomeHeader.tsx`, `components/home/SearchBar.tsx` y `components/home/UserMenu.tsx`.
- **Trabajo:** componer logo enlazado a `/`, entrada controlada y menú de usuario accesible que abre y cierra sin simular autenticación.
- **Aceptación:** el campo está etiquetado y comunica cada cambio por callback; el logo usa `Link`; el menú se opera con teclado y no promete rutas o acciones de cuenta inexistentes.
- **Estado:** implementado; falta comprobar la interacción por teclado en navegador.

### H04. Crear el filtro de categorías

- [ ] **Dependencias:** H01.
- **Archivos afectados:** `components/home/CategoryFilterBar.tsx` y, solo si se necesitan recursos propios, archivos locales bajo `public/`.
- **Trabajo:** representar las categorías de Foundation con iconos, etiqueta y opción «Todas»; permitir selección y desplazamiento horizontal en móvil.
- **Aceptación:** cada selección emite el identificador correcto o `null`, la categoría activa es visible y accesible, los iconos no duplican etiquetas y no se añaden dependencias.
- **Estado:** implementado; falta comprobar la interacción y su presentación visual en navegador.

### H05. Crear la cuadrícula reutilizando tarjetas

- [ ] **Dependencias:** H01.
- **Archivos afectados:** `components/home/AccommodationGrid.tsx`; `components/accommodation/AccommodationCard.tsx` solo si la integración revela un ajuste compartido necesario.
- **Trabajo:** representar cada alojamiento con la tarjeta existente y mostrar un estado vacío cuando no haya resultados.
- **Aceptación:** los resultados usan `AccommodationCard`, muestran imágenes y campos de Foundation y mantienen el identificador en el enlace; no se duplica el componente ni se implementa la ruta de Detalle.
- **Estado:** implementado; la tarjeta compartida se verifica en Catálogo y los 20 destinos responden HTTP 200. Falta comprobar la cuadrícula de Home tras la carga en navegador.

### H06. Integrar estado, filtros y carga

- [ ] **Dependencias:** H02, H03, H04 y H05.
- **Archivos afectados:** `components/home/HomeContent.tsx`.
- **Trabajo:** implementar `useState` para texto y categoría; derivar intersección por título y ubicación normalizados; simular la carga con `useEffect`, `setTimeout` y limpieza al desmontar.
- **Aceptación:** la búsqueda se actualiza al escribir, «Todas» restablece categoría, los filtros se combinan, el estado vacío se recupera y `LoadingState` se muestra durante la espera; el temporizador no queda activo al desmontar.
- **Estado:** implementado; el estado inicial de carga aparece en la respuesta HTTP. Las transiciones de estado y la limpieza efectiva requieren navegador.
- **Evidencia parcial:** la función de filtrado real se ejecutó con los 20 registros; se comprobaron búsqueda `CADIZ`, categoría playa, intersección y resultado vacío.

### H07. Componer la ruta Home

- [ ] **Dependencias:** H06.
- **Archivos afectados:** `app/page.tsx`; `app/globals.css` solo si se requiere un ajuste global justificado.
- **Trabajo:** sustituir la plantilla inicial por un componente de servidor que importe categorías y alojamientos existentes y pase datos serializables a `HomeContent`.
- **Aceptación:** `/` presenta la Home después de la carga con los 20 alojamientos sin filtros; no se crean rutas adicionales ni se duplican datos.
- **Estado:** la ruta responde HTTP 200 y muestra la carga inicial; la cuadrícula tras la carga queda pendiente de verificación en navegador.

### H08. Verificar los flujos funcionales

- [ ] **Dependencias:** H07.
- **Archivos afectados:** solo componentes de Home si se corrigen defectos; registrar evidencias en este archivo.
- **Trabajo:** comprobar carga visible, búsqueda por título y ubicación, mayúsculas y tildes, categorías, filtros combinados, estado vacío, recuperación y controles mediante teclado.
- **Aceptación:** `cadiz` encuentra Cádiz, «Todas» restablece categoría, las combinaciones devuelven únicamente coincidencias, el menú abre/cierra y no hay errores de temporizador al desmontar. Registrar método y resultados reales.
- **Pendiente:** no hay navegador ni herramientas de automatización instaladas; no se han ejecutado estas interacciones.

### H09. Verificar responsive e integración de Foundation

- [ ] **Dependencias:** H07 y H08.
- **Archivos afectados:** componentes o estilos de Home solo si requieren corrección; registrar evidencias en este archivo y en `specs/00-foundation/tasks.md`.
- **Trabajo:** comprobar en navegador a 375 px y 768 px el encabezado, carga, categorías, imágenes y cuadrícula; comprobar foco, solapamientos, ancho de página y enlaces de las tarjetas.
- **Aceptación:** no hay solapamientos ni desbordamiento horizontal involuntario; las categorías se desplazan cuando es necesario, las imágenes cargan y cada enlace contiene el identificador correcto. Registrar evidencia de la parte de F11 resuelta en Home, sin afirmar que funcionen Detalle o Catálogo.
- **Pendiente:** no se han podido inspeccionar las vistas a 375 px y 768 px. Los recursos locales responden HTTP 200, pero eso no sustituye la revisión visual.

### H10. Ejecutar validaciones técnicas

- [ ] **Dependencias:** H08 y H09.
- **Archivos afectados:** archivos de Home o Foundation solo si se corrigen errores del cambio; registrar resultados en este archivo.
- **Trabajo:** ejecutar `npm run lint`, `npx tsc --noEmit` y `npm run build`, además de las pruebas funcionales pertinentes disponibles.
- **Aceptación:** los tres comandos terminan correctamente; se registran pruebas realizadas, pruebas no disponibles y cualquier error ajeno al alcance. No instalar paquetes para resolver validaciones sin aprobación.
- **Evidencia parcial:** `npm run lint`, `npx tsc --noEmit` y `npm run build` pasan. La tarea queda abierta porque dependen de H08 y H09.

### H11. Cerrar la funcionalidad y actualizar Foundation

- [ ] **Dependencias:** H02, H09 y H10.
- **Archivos afectados:** `specs/01-home/tasks.md` y `specs/00-foundation/tasks.md`.
- **Trabajo:** registrar resultados y decisiones; cerrar F08 cuando se verifique el componente compartido y actualizar parcialmente F11 con las evidencias de Home.
- **Aceptación:** las tareas solo se marcan tras comprobar sus criterios; F11 y F12 de Foundation no se cierran hasta completar las comprobaciones correspondientes a Catálogo y Detalle. Se informa la limitación actual del enlace a Detalle y no se crean commits.

## Trazabilidad

| Requisito | Tareas |
|---|---|
| Logo, buscador y menú de usuario | H03, H06, H07, H08 |
| Categorías, iconos y filtrado combinado | H04, H06, H08 |
| Carga simulada y componente compartido | H02, H06, H08, H11 |
| Cuadrícula y reutilización de tarjetas | H05, H07, H09 |
| Responsive de 375 px y 768 px | H09 |
| Validaciones y pendientes de Foundation | H01, H09, H10, H11 |

**Total:** 11 tareas; H01 y H02 verificadas, H03 a H11 implementadas o pendientes de validación según se indica arriba.
