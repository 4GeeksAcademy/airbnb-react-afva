# Tareas: 00-foundation

**Fase:** Implementación de foundation realizada; validaciones visuales de integración pendientes. Aprobados modelos compartidos, 20 alojamientos ficticios, placeholders locales, precio por noche en EUR, valoración obligatoria, huéspedes de 1 a la capacidad y estilo blanco/coral responsive con Tailwind. No implementar las vistas completas en foundation ni añadir dependencias.

## Condiciones de ejecución

- Seguir el orden de dependencias, trabajar de forma incremental y validar cada cambio pertinente. Los puntos de aprobación no se resuelven por inferencia: solicitar las decisiones que falten antes de implementar los elementos bloqueados.
- Respetar `AGENTS.md`, `context.md`, `spec.md` y `plan.md`; consultar la documentación instalada de Next.js antes de escribir código.
- No añadir dependencias sin aprobación ni implementar backend, pagos, reservas reales o interacciones inferidas solo de las capturas. No crear pruebas nuevas salvo solicitud explícita; ejecutar las pruebas pertinentes disponibles y comunicar su ausencia.
- Las tareas describen la futura implementación y no autorizan crear commits o ejecutar cambios fuera de foundation.

## Checklist de ejecución

### F01. Resolver decisiones previas

- [x] **Dependencias:** ninguna.
- **Archivos afectados:** `specs/00-foundation/spec.md` y `specs/00-foundation/plan.md`, únicamente si se documentan decisiones aprobadas.
- **Trabajo:** registrar las decisiones aprobadas en `spec.md` y `plan.md`: modelos compartidos, 20 alojamientos, placeholders locales, precio por noche en EUR, valoración obligatoria, capacidad, identidad visual y responsive. Mantener fuera las funciones adicionales no aprobadas.
- **Aceptación:** las decisiones necesarias para las tareas desbloqueadas están registradas y son coherentes entre especificación y plan; los puntos aún no aprobados permanecen explícitamente bloqueados.
- **Evidencia:** decisiones aprobadas registradas en `spec.md`, `plan.md` y este archivo; las decisiones propias de las vistas futuras permanecen pendientes.

### F02. Comprobar la configuración y documentación de Next.js

- [x] **Dependencias:** ninguna; antes de escribir código.
- **Archivos afectados:** ninguno previsto; consulta de `AGENTS.md`, `package.json`, `tsconfig.json` y la documentación pertinente en `node_modules/next/dist/docs/`.
- **Trabajo:** verificar alias, herramientas disponibles, límites servidor/cliente y convención vigente de parámetros dinámicos para la futura ruta de detalle.
- **Aceptación:** la ejecución posterior usa las convenciones de la versión instalada y conserva el alias `@/*`; cualquier incompatibilidad se documenta sin crear rutas de funcionalidad en esta fase.
- **Evidencia:** alias confirmado en `tsconfig.json`; documentación instalada consultada sobre componentes de servidor, `Link`, imágenes y rutas dinámicas. Los ejemplos de Next.js 16 emplean `params: Promise<...>`, a diferencia de la propuesta previa de `context.md`.

### F03. Definir los modelos compartidos

- [x] **Dependencias:** F01 para contratos de modelos; F02.
- **Archivos afectados:** `types/accommodation.ts` (propuesto).
- **Trabajo:** definir con TypeScript los modelos aprobados de categoría, imagen, anfitrión, servicio y alojamiento, con los campos y relaciones acordados.
- **Aceptación:** los modelos compilan, expresan los datos necesarios para las tres vistas y no duplican el origen de datos entre resumen y detalle; no se introducen campos funcionales no aprobados.
- **Evidencia:** `types/accommodation.ts` define los contratos compartidos; `npx tsc --noEmit` terminó sin errores.

### F04. Preparar categorías y alojamientos simulados

- [x] **Dependencias:** F01 para datos, precios y huéspedes; F03.
- **Archivos afectados:** `data/categories.ts` y `data/accommodations.ts` (propuestos).
- **Trabajo:** añadir registros tipados aprobados con identificadores estables, categorías coherentes, precios numéricos, anfitriones, servicios y capacidad; incluir la variedad de datos e imágenes aprobada para futuras verificaciones.
- **Aceptación:** todos los registros satisfacen los contratos aprobados; los identificadores son únicos, las categorías referenciadas existen y los datos permiten comprobar las funcionalidades previstas sin backend.
- **Evidencia:** 20 alojamientos y cuatro categorías; comprobación ejecutada de identificadores únicos, categorías, precios, valoraciones y capacidades, además de TypeScript sin errores.

### F05. Preparar recursos visuales autorizados

- [x] **Dependencias:** F01 para procedencia y derechos; F04 para las referencias definitivas de imágenes.
- **Archivos afectados:** `public/images/` y, si corresponde, referencias en `data/accommodations.ts`.
- **Trabajo:** incorporar únicamente imágenes autorizadas o configurar las referencias aprobadas, sin copiar las capturas como activos del producto.
- **Aceptación:** cada referencia de imagen aprobada se puede cargar en su entorno previsto, tiene texto alternativo en los datos y cuenta con procedencia autorizada; no se instalan dependencias.
- **Evidencia:** dos SVG placeholder creados para el proyecto, referenciados localmente con texto alternativo; ambos se renderizaron con `sharp` a 800 × 600. Sin dependencias nuevas.

### F06. Aplicar la base visual aprobada

- [x] **Dependencias:** F01 para identidad visual y criterios responsive; F02.
- **Archivos afectados:** `app/globals.css` y, solo si la composición global aprobada lo exige, `app/layout.tsx`.
- **Trabajo:** definir valores comunes aprobados de color, tipografía y espaciado con Tailwind y estilos globales; conservar el enfoque mobile-first.
- **Aceptación:** los valores aplicados corresponden a la identidad aprobada y no imponen una composición de escritorio no definida ni implementan una vista funcional.
- **Evidencia:** `app/globals.css` establece fondo blanco, texto oscuro, acento coral y tipografía Geist; se eliminó el cambio automático a fondo oscuro. No se modificaron páginas.

### F07. Implementar la tarjeta compartida

- [x] **Dependencias:** F01 para el contrato visual y de datos; F03, F04, F05 y F06.
- **Archivos afectados:** `components/accommodation/AccommodationCard.tsx` (propuesto).
- **Trabajo:** crear una tarjeta de responsabilidad única con props tipadas según el modelo aprobado; usar `Link` para cualquier navegación interna aprobada y componentes de servidor por defecto.
- **Aceptación:** la misma tarjeta acepta datos compatibles de Home y Catálogo, presenta los campos y recursos aprobados y no incluye favoritos u otras interacciones no aprobadas. Su integración en ambas vistas queda para sus fases respectivas.
- **Evidencia:** tarjeta de servidor con props `Accommodation`; renderizado aislado verificado con título, enlace, imagen, valoración y precio por noche. TypeScript y ESLint pasan. La ruta de detalle aún no existe y su navegación efectiva se validará en esa funcionalidad.
- **Comprobación adicional (2026-12-02):** renderizado aislado de las 20 tarjetas; cada resultado incluye la referencia de imagen, el enlace con su identificador, la valoración y la etiqueta de precio por noche. No equivale a una comprobación visual en navegador.

### F08. Evaluar la presentación compartida de carga

- [x] **Dependencias:** F01 para aprobar o descartar la propuesta; F06 si se implementa.
- **Archivos afectados:** `components/ui/LoadingState.tsx` solo si se aprueba y existe un contrato compartido.
- **Trabajo:** decidir si Home y Detalle necesitan realmente una presentación común; si se aprueba, implementar la pieza visual sin adelantar los efectos de carga de las vistas.
- **Aceptación:** existe una decisión registrada; si se implementa, la pieza es reutilizable y no fija duración ni lógica no aprobadas; si se descarta, no se crea el archivo.
- **Evidencia:** `LoadingState` fue aprobado y se reutiliza en Home y Detalle. Sus respuestas iniciales incluyen el indicador de carga; el componente no administra temporizadores ni datos.

### F09. Comprobar integridad de modelos y datos

- [x] **Dependencias:** F03, F04 y F05.
- **Archivos afectados:** `types/accommodation.ts`, `data/categories.ts`, `data/accommodations.ts` y recursos aprobados, solo si se corrigen defectos detectados.
- **Trabajo:** inspeccionar unicidad de identificadores, referencias a categorías e imágenes, precios numéricos y correspondencia entre alojamiento y detalle.
- **Aceptación:** se documenta el resultado de cada comprobación y los datos cumplen los contratos aprobados; no se afirma que las rutas futuras estén implementadas.
- **Evidencia:** comprobación ejecutada: 20 identificadores únicos, categorías existentes, precios positivos, valoraciones entre 0 y 5, capacidades enteras de al menos 1 y dos imágenes locales con texto alternativo por alojamiento. El identificador de tarjeta se deriva del mismo alojamiento; la ruta de detalle sigue pendiente.
- **Nueva comprobación (2026-12-02):** los 20 registros siguen cumpliendo estas condiciones. Node mostró un aviso sobre el tipo de módulo al ejecutar el script de comprobación, sin afectar al resultado.

### F10. Validar ESLint y TypeScript

- [x] **Dependencias:** F03 a F07 y F08 cuando se implemente; F09.
- **Archivos afectados:** solo los archivos de foundation que requieran corregir errores; no modificar configuración ni dependencias sin justificación y aprobación cuando corresponda.
- **Trabajo:** ejecutar `npm run lint`, `npx tsc --noEmit` y `npm run build` sobre los cambios finales.
- **Aceptación:** los tres comandos terminan sin errores, o se informa claramente de cada bloqueo y de los errores ajenos que no puedan resolverse dentro del alcance.
- **Evidencia:** `npm run lint`, `npx tsc --noEmit` y `npm run build` terminaron correctamente. La compilación solo incluye la ruta existente `/` y `/_not-found`.
- **Nueva validación (2026-12-02):** los tres comandos volvieron a finalizar sin errores; la compilación sigue incluyendo solo `/` y `/_not-found`.
- **Cierre técnico (2026-12-02):** `npm run lint`, `npx tsc --noEmit` y `npm run build` vuelven a finalizar correctamente tras la revisión de las tareas pendientes. El script de renderizado aislado mostró un aviso no bloqueante de Node sobre el tipo de módulo.
- **Integración:** ESLint y TypeScript pasan; la compilación final genera Home, Catálogo y 20 rutas de Detalle. Para devolver HTTP 404 real en producción se desactivó Cache Components y se limitaron los parámetros a los IDs generados.

### F11. Validar responsive y funcionalidad disponible

- [ ] **Dependencias:** F07, F08 si se implementa, y F10.
- **Archivos afectados:** componentes y estilos de foundation afectados, solo si necesitan corrección.
- **Trabajo:** comprobar en navegador las piezas realmente disponibles a 375 px y 768 px, sin crear vistas de producto fuera de alcance; ejecutar las pruebas funcionales pertinentes existentes y revisar carga de imágenes y navegación aprobada, si están disponibles.
- **Aceptación:** no hay solapamientos ni desbordamiento horizontal involuntario de página en las piezas comprobadas; se registran resultados, pruebas no disponibles y cualquier verificación bloqueada. Las vistas e interacciones futuras no se dan por validadas.
- **Estado:** la tarjeta está integrada en Home y Catálogo; no se han creado rutas temporales. La comprobación visual en navegador sigue pendiente y no se identificaron pruebas funcionales configuradas en los scripts del proyecto.
- **Traslado a las vistas:** en Home, comprobar tarjeta, imágenes, legibilidad y ausencia de solapamiento o desbordamiento involuntario a 375 px y 768 px; en Catálogo, repetir la comprobación de la tarjeta reutilizada; en Detalle, comprobar la navegación interactiva desde cada tarjeta.
- **Integración parcial:** Catálogo renderiza 20 tarjetas y sus 20 destinos de Detalle responden HTTP 200; un ID inexistente devuelve HTTP 404 en producción. La inspección visual y la navegación interactiva siguen pendientes por falta de navegador automatizable instalado.

### F12. Cerrar y transferir la base

- [ ] **Dependencias:** F08, F09, F10 y F11.
- **Archivos afectados:** especificaciones de foundation únicamente si hay decisiones o resultados aprobados que registrar; no alterar `context.md` sin necesidad.
- **Trabajo:** revisar alcance, reutilización prevista, ausencia de dependencias no autorizadas y decisiones pendientes; informar archivos modificados, resultados y condiciones para Home, Catálogo y Detalle.
- **Aceptación:** el informe distingue tareas completadas, descartadas y bloqueadas; no declara implementadas las vistas ni realizadas validaciones que no se ejecutaron.
- **Estado:** F08 está resuelta; F11 y el cierre final permanecen pendientes de las comprobaciones visuales y de interacción en navegador. Las tres vistas y sus documentos SDD están implementados.

## Trazabilidad

| Especificación | Tareas |
|---|---|
| Organización y arquitectura | F02, F03, F04, F07, F12 |
| Modelos y datos simulados | F01, F03, F04, F05, F09 |
| Identidad visual y responsive | F01, F05, F06, F07, F11 |
| Componentes compartidos | F07, F08 |
| Restricciones y validación | F02, F09, F10, F11, F12 |
| Decisiones pendientes | F01, F08, F12 |

**Total:** 12 tareas, incluida una condicional. Las decisiones de foundation indicadas al inicio están aprobadas; la validación visual que requiera vistas todavía no implementadas permanece pendiente.
