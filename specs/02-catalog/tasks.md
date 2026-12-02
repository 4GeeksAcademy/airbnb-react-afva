# Tareas: 02-catalog

- [x] **C01. Datos y ruta**. Archivos: `app/catalog/page.tsx`. Dependencias: Foundation. Criterio: importa los datos existentes y compone la ruta como componente de servidor. Evidencia: `/catalog` responde HTTP 200 y renderiza los 20 registros.
- [ ] **C02. Ordenación**. Archivos: `components/catalog/PriceSortControl.tsx`, `components/catalog/CatalogContent.tsx`. Dependencia: C01. Criterio: selector accesible y `useState` ordenan una copia por precio ascendente o descendente.
- [ ] **C03. Listado y contador**. Archivos: `components/catalog/CatalogContent.tsx`, `components/accommodation/AccommodationCard.tsx` (reutilización). Dependencia: C02. Criterio: 20 tarjetas compartidas y contador coherente; enlaces internos por identificador.
- [ ] **C04. Mapa y responsive**. Archivos: `components/catalog/MapPlaceholder.tsx`, `components/catalog/CatalogContent.tsx`. Dependencia: C03. Criterio: texto «Mapa» debajo en móvil y a la derecha desde 768 px; sin mapa interactivo.
- [ ] **C05. Validación funcional y visual**. Archivos: este documento y `specs/00-foundation/tasks.md` para evidencias. Dependencia: C04. Criterio: comprobar ambos órdenes, contador, enlaces, imágenes y disposición a 375, 768 y 1440 px; registrar cualquier comprobación no disponible.
- [ ] **C06. Validación técnica**. Archivos: este documento. Dependencia: C05. Criterio: ESLint, TypeScript y compilación finales pasan; registrar resultados reales sin instalar dependencias.

## Evidencias y pendientes

- C02 a C04 están implementadas; el HTML inicial contiene 20 tarjetas con precios en orden ascendente y sus 20 destinos responden HTTP 200. La función real de ordenación se comprobó en ambos sentidos sin mutar el conjunto original; el cambio interactivo y la disposición responsive aún no se han comprobado en navegador.
- ESLint, TypeScript y compilación pasan. C05 y C06 permanecen abiertas porque no hay navegador automatizable instalado para completar sus dependencias visuales y funcionales.
