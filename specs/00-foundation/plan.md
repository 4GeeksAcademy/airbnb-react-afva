# Plan técnico: 00-foundation

**Fase:** Implementación de foundation autorizada. Decisiones aprobadas: 20 alojamientos ficticios centralizados, placeholders locales, EUR por noche, valoración obligatoria, huéspedes de 1 a la capacidad, identidad blanca y coral con tarjetas redondeadas, Tailwind y adaptación desde 375 px y 768 px. No se implementan las vistas de Home, Catálogo ni Detalle.

## 1. Objetivo y límites

Preparar la arquitectura, los modelos, los datos simulados y las piezas visuales compartidas necesarias para las funcionalidades posteriores. La ejecución se limita a foundation: las interacciones y composiciones de Home, Catálogo y Detalle se implementarán en sus propias fases SDD.

Los requisitos académicos prevalecen frente a detalles adicionales observados en las capturas. No implementar backend, pagos, reservas reales, autenticación, mapas interactivos, favoritos, reseñas, calendario o descargas de aplicación por inferencia visual. No incorporar dependencias sin justificar su necesidad y obtener aprobación.

## 2. Arquitectura y estructura

Mantener App Router, TypeScript, Tailwind y el alias `@/*`. El código compartido reside fuera de las rutas; los componentes son funciones definidas con `const`, de servidor por defecto y de cliente solo cuando requieran estado, efectos o interactividad. La navegación interna usa `Link`. Consultar la documentación instalada de Next.js pertinente antes de escribir código, incluida la convención vigente de parámetros dinámicos para la futura vista de detalle.

Estructura propuesta para la ejecución posterior; los archivos señalados como futuros no se crean durante PLAN ni TASKS:

```text
app/
	layout.tsx                    # existente: composición global
	globals.css                   # existente: estilos globales aprobados
	page.tsx                      # existente: Home, fuera de esta implementación
components/
	accommodation/
		AccommodationCard.tsx       # futura pieza compartida
	ui/
		LoadingState.tsx            # opcional, solo si se aprueba su reutilización
types/
	accommodation.ts              # futuros modelos compartidos
data/
	categories.ts                 # futuras categorías simuladas
	accommodations.ts             # futuros alojamientos simulados
public/
	images/                       # recursos autorizados, si se aprueba su uso local
```

Los contratos compartidos están aprobados; los nombres y la división de archivos son una organización técnica que puede ajustarse sin duplicar datos. No crear `app/catalog/page.tsx` ni `app/rooms/[id]/page.tsx` en foundation; pertenecen a sus funcionalidades. El mapa reservado pertenece a Catálogo, sin proveedor de mapas. `LoadingState` y otros componentes comunes, como búsqueda o navegación, solo se crearán si se aprueban y existe un contrato compartido real; no anticipar experiencias, pie de página o controles adicionales.

## 3. Modelos TypeScript

Contratos compartidos aprobados, sin duplicar el origen de datos:

```ts
interface Category {
	id: string;
	label: string;
}

interface AccommodationImage {
	src: string;
	alt: string;
}

interface Host {
	name: string;
	description?: string;
	avatarUrl?: string;
}

interface Amenity {
	id: string;
	label: string;
}

interface Accommodation {
	id: string;
	title: string;
	location: string;
	categoryIds: string[];
	pricePerNight: number;
	rating: number;
	images: AccommodationImage[];
	description: string;
	host: Host;
	amenities: Amenity[];
	guestCapacity: number;
}
```

El alojamiento es la fuente compartida para tarjeta y detalle. `pricePerNight` representa EUR por noche y `rating` es obligatorio; el mínimo de huéspedes es 1 y el máximo es `guestCapacity`. No añadir fechas disponibles ni favoritos como requisito funcional.

## 4. Datos simulados y recursos

Crear categorías y 20 alojamientos ficticios tipados y centralizados en `/data`, sin API ni backend: identificadores únicos y estables, categorías referenciadas existentes, ubicaciones y precios distintos y varias imágenes para permitir futuras comprobaciones de filtro, ordenación y galería. Los registros incluyen anfitrión, servicios, valoración y capacidad.

Usar placeholders locales creados para el proyecto en `public/images/`; no copiar fotografías de las capturas ni depender de imágenes externas. Las futuras rutas resolverán el detalle por el mismo identificador que usa la tarjeta; no se implementa todavía la resolución de rutas ni la carga simulada. Home y Detalle definirán la duración y presentación de su carga en sus propias especificaciones.

## 5. Componentes compartidos

`AccommodationCard` es la pieza de reutilización exigida para Home y Catálogo: mostrará los campos del modelo y recursos visuales que se aprueben, recibirá datos tipados y no tendrá estado de favoritos ni comportamiento adicional no aprobado. La navegación interna, si se incluye en su contrato aprobado, utilizará `Link`. Su inclusión efectiva en las dos vistas se verificará al implementar esas funcionalidades.

Una presentación de carga común para Home y Detalle es opcional y requiere aprobación; no introducirla si no hay un contrato compartido. La búsqueda, categorías, navegación, mapa reservado y demás piezas se decidirán en las funcionalidades correspondientes, evitando duplicación cuando haya una necesidad real. No crear componentes meramente para reflejar la estructura observada en las capturas.

## 6. Identidad visual y responsive

Las capturas móviles muestran fondo claro, texto oscuro y secundario gris, divisores discretos, imágenes prominentes y controles redondeados. Se aprueban fondo blanco, acentos coral, tipografía limpia, tarjetas redondeadas y Tailwind CSS. Declarar los valores compartidos en `app/globals.css` sin copiar activos ni ampliar interacciones.

Trabajar mobile-first desde 375 px y adaptar desde 768 px. Comprobar que los componentes implementados sean legibles, usables y no provoquen solapamientos ni desbordamiento horizontal de página; el desplazamiento horizontal intencional de filas no es un defecto. La composición exacta de escritorio, el diseño del anfitrión, la reserva y el mapa requieren referencias o criterios aprobados. No imponer columnas ni posiciones fijas basadas únicamente en capturas móviles.

## 7. Orden de ejecución futuro

1. Resolver aprobaciones de modelos, datos, recursos e identidad visual; documentar las decisiones sin ampliar el alcance.
2. Consultar documentación instalada de Next.js, revisar configuración existente y confirmar los límites entre servidor y cliente.
3. Implementar los modelos aprobados; después, preparar datos y recursos autorizados coherentes con ellos.
4. Aplicar los estilos globales aprobados e implementar la tarjeta compartida; incluir carga compartida solo si se aprueba y se justifica.
5. Validar tipos, datos, renderizado y responsive de las piezas implementadas; reservar la validación de integración e interacciones de las tres vistas a sus fases correspondientes.

## 8. Estrategia de validación futura

- Ejecutar `npm run lint`, `npx tsc --noEmit` y `npm run build`; corregir errores del cambio e informar problemas ajenos.
- Revisar que los identificadores de alojamientos sean únicos, las categorías referenciadas existan, los precios sean numéricos y el detalle utilice el mismo identificador; contrastar los registros con los contratos aprobados.
- Verificar en navegador los componentes realmente implementados a 375 px y 768 px y comprobar ausencia de solapamiento y desbordamiento involuntario. Sin vistas implementadas, no declarar validada su integración.
- Ejecutar las pruebas funcionales pertinentes disponibles; si no existen, informar la ausencia y realizar comprobaciones manuales de los elementos implementados. La integración de tarjeta, filtros, ordenación, galería y carga se validará en cada funcionalidad.
- Confirmar que no se han añadido dependencias no autorizadas ni código fuera de foundation y registrar archivos modificados, decisiones y resultados.

## 9. Bloqueos y decisiones

Las decisiones de foundation enumeradas al inicio están aprobadas. La composición concreta de escritorio y el diseño de anfitrión, reserva y mapa se resolverán en las funcionalidades correspondientes. La ampliación de filtros al Catálogo y los elementos adicionales observados quedan fuera hasta su aprobación. La validación visual de componentes que todavía no estén integrados en una vista queda pendiente.
