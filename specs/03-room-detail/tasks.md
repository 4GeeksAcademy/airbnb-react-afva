# Tareas: 03-room-detail

- [x] **R01. Datos compartidos**. Archivos: `types/room-detail.ts`, `app/rooms/[id]/page.tsx`, `public/images/placeholder-host.svg`. Dependencias: Foundation. Criterio: cada detalle deriva del alojamiento centralizado valoración, reseñas ficticias y anfitrión con avatar y años tipados, sin modificar los archivos de `data/` excluidos por el editor. Evidencia: TypeScript pasa, los campos aparecen en la respuesta y el avatar local responde HTTP 200.
- [x] **R02. Ruta dinámica**. Archivo: `app/rooms/[id]/page.tsx`. Dependencia: R01. Criterio: espera `params`, resuelve el ID y devuelve 404 para inexistentes. Evidencia: los 20 IDs válidos responden HTTP 200 y un ID desconocido responde HTTP 404 en producción.
- [ ] **R03. Carga e información**. Archivos: `components/room/RoomContent.tsx`, `components/room/HostInformation.tsx`, `components/ui/LoadingState.tsx` (reutilización). Dependencia: R02. Criterio: carga simulada con limpieza e información del alojamiento y anfitrión.
- [ ] **R04. Galería**. Archivo: `components/room/RoomGallery.tsx`. Dependencia: R03. Criterio: anterior y siguiente actualizan imagen y contador, con navegación circular accesible.
- [ ] **R05. Servicios**. Archivo: `components/room/AmenitiesList.tsx`. Dependencia: R03. Criterio: etiquetas e iconos se obtienen del alojamiento sin datos duplicados.
- [ ] **R06. Reserva simulada**. Archivo: `components/room/ReservationCard.tsx`. Dependencia: R03. Criterio: precio en EUR, huéspedes entre 1 y capacidad, confirmación sin transacción.
- [ ] **R07. Validación funcional y visual**. Archivos: este documento y `specs/00-foundation/tasks.md` para evidencias. Dependencias: R04, R05 y R06. Criterio: comprobar carga, galería, límites, enlaces, 404, imágenes y diseño a 375, 768 y 1440 px; registrar limitaciones reales.
- [ ] **R08. Validación técnica**. Archivo: este documento. Dependencia: R07. Criterio: ESLint, TypeScript y compilación finales pasan; registrar resultados sin dependencias nuevas.

## Evidencias y pendientes

- R03 a R06 están implementadas; el HTML inicial contiene el indicador de carga y los datos derivados. Los cálculos reales de navegación circular y límites de huéspedes se comprobaron en ambos extremos; la interacción visual de los controles no se ha ejecutado en navegador.
- **Contador de huéspedes (2026-12-02):** comprobación manual mediante un script que simula el estado y ejecuta los controladores reales de `ReservationCard` para capacidades de 1, 2, 3, 4, 5 y 6. El contador comienza en 1, no baja del mínimo ni supera la capacidad, deshabilita el botón correspondiente en cada extremo y vuelve a 1 al decrementar. No se detectaron defectos; no se ha verificado la interacción en un navegador.
- ESLint, TypeScript y compilación pasan. R07 y R08 permanecen abiertas por falta de navegador automatizable para verificar interacción, imágenes y tamaños responsive.
