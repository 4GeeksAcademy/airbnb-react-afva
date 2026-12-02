<!-- BEGIN:nextjs-agent-rules -->

## Esta no es la versión de Next.js que conoces

Esta versión incluye cambios incompatibles: las API, convenciones y estructura de archivos pueden diferir de lo que conoces. Antes de escribir código, lee la guía pertinente en `node_modules/next/dist/docs/` (resuelta desde el directorio de este archivo; en monorepos, el paquete `next` podría no estar visible desde la raíz del repositorio). Ten en cuenta los avisos de obsolescencia.

El comando `next dev` escribe y vuelve a añadir este bloque. Puedes comprobarlo en `node_modules/next/dist/server/lib/generate-agent-files.js`. Si lo eliminas del diff, volverá a aparecer como cambio sin confirmar; incluirlo con el resto de los cambios mantiene limpio el árbol de trabajo.

<!-- END:nextjs-agent-rules -->

## Instrucciones de desarrollo

- Sigue el flujo SDD por funcionalidad: Specify → Plan → Tasks → Implement → Validate. Completa cada fase de forma incremental y respeta las fases solicitadas por el usuario.
- Antes de realizar cambios, consulta `CONTEXT.md` y las especificaciones disponibles de la funcionalidad correspondiente en `specs/`; ten en cuenta el estado y la aprobación de cada fase.
- Antes de implementar funcionalidades, consulta el documento de especificaciones de la raíz: `context.md`. En este repositorio el archivo existente se llama `CONTEXT.md`; consúltalo mientras conserve ese nombre. No copies sus requisitos funcionales aquí.
- Respeta las especificaciones funcionales y visuales aprobadas. Si falta una definición necesaria, solicita aclaración antes de inventar requisitos.
- Trabaja de forma incremental: implementa y valida una funcionalidad cada vez.
- Mantén separadas las rutas (`/app`), los componentes reutilizables (`/components`), los tipos (`/types`) y los datos (`/data`, cuando corresponda).
- Prioriza la reutilización de componentes y evita duplicidades, abstracciones prematuras y complejidad innecesaria.
- Usa componentes de servidor (Server Components) por defecto. Usa componentes de cliente (Client Components) solo cuando se requieran interactividad, estado o efectos en el cliente.
- Utiliza TypeScript y Tailwind CSS, siguiendo la configuración existente del proyecto.
- Valida los cambios con ESLint, TypeScript (`npx tsc --noEmit`) y las pruebas funcionales pertinentes disponibles en el proyecto. Informa si alguna validación no está disponible.
- No añadas dependencias sin explicar su necesidad y obtener aprobación.
- No registres confirmaciones (commits) ni publiques cambios (push) sin autorización explícita.
- Al finalizar, informa de los archivos modificados, las decisiones tomadas y los resultados de las validaciones.
