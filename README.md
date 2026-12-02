# Estancias

Prototipo de alquiler vacacional inspirado en Airbnb, con alojamientos ficticios y datos locales. La reserva es una simulación: no hay backend ni pagos reales.

## Tecnologías

Next.js 16 con App Router, React, TypeScript y Tailwind CSS.

## Ejecución

```bash
npm ci
npm run dev
```

Abre `http://localhost:3000`. Para validar la aplicación:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Rutas

- `/`: búsqueda, categorías y alojamientos.
- `/catalog`: listado, ordenación por precio y mapa placeholder.
- `/rooms/[id]`: detalle, galería, servicios y reserva simulada.

Las imágenes y los datos de los 20 alojamientos son provisionales. Un identificador inexistente devuelve 404.

## Estructura

```text
app/         Rutas y estilos globales
components/  Componentes reutilizables y de cada vista
data/        Datos ficticios centralizados
types/       Modelos TypeScript compartidos
public/      Recursos locales
specs/       Especificaciones, planes y tareas SDD
docs/        Referencias visuales
context.md   Contexto y especificaciones visuales
```
