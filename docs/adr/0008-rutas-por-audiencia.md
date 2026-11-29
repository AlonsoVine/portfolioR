# ADR-0008: De página única a rutas, con oferta de productos y servicios

- **Estado**: Accepted
- **Fecha**: 2026-11-28
- **Tags**: arquitectura, navegación, contenido
- **Modifica**: ADR-0005 (el sitemap y los metadatos pasan a ser por ruta)

## Contexto y problema

El portfolio era una sola página pensada para recruiters. Había crecido demasiado para leerse de un tirón y no decía en ningún sitio que también se ofrecen productos y servicios a clientes.

## Drivers

- Dos audiencias: clientes (qué ofrezco, cómo contratarlo) y recruiters (trayectoria, CV).
- Enlaces compartibles a cada parte (`/servicios/`, `/proyectos/`).
- Seguir en `output: "export"`, sin backend.
- Conservar el fondo y la estética.

## Opciones consideradas

### A — Pestañas dentro de la página única
- Pros: sin tocar el enrutado.
- Contras: sin URL propia por pestaña, peor SEO, y la página sigue cargándolo todo.

### B — Rutas estáticas del App Router
- Pros: una URL, un título y una canónica por parte; cada ruta carga solo lo suyo.
- Contras: cabecera, pie e índice lateral pasan al layout; las anclas antiguas (`/#projects`) hay que redirigirlas.

## Decisión

**B.** Cinco rutas: `/`, `/servicios/`, `/proyectos/`, `/sobre-mi/` y `/contacto/` (`ROUTES` en `src/data/portfolio.ts`).

- Cabecera, pie, índice lateral y fondo viven en `layout.tsx`; `template.tsx` anima la entrada de cada ruta.
- El fondo (`WaveField`) no se desmonta al navegar: cada ruta tiene una postura y la cinta viaja de una a otra.
- Lo `fixed` que dependa de una ruta se monta fuera de `main` (layout o `Portal`): la animación de entrada de `main` lo dejaría sin anclar a la ventana.
- Proyectos y Servicios muestran todos sus grupos seguidos; el selector junto al titular (y su barra fija) marca el que se ve y salta al otro.
- `LegacyAnchors` redirige en la portada las anclas de la página única a su ruta nueva.
- El idioma sigue sin estar en la URL (ADR-0003): los slugs van en español para los dos idiomas.

## Consecuencias

- El sitemap lista las cinco rutas y cada una fija sus metadatos con `pageMetadata`.
- La impresión en A4 ya no saca el CV entero desde una página: cada ruta imprime lo suyo. Pendiente de decidir desde dónde se genera.
- Añadir una ruta implica: `ROUTES`, `navLinks`, una postura en `WaveField`, sus secciones en `PAGE_SECTIONS` y sus textos en los dos diccionarios.
