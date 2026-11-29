# ADR-0009: Hosting en GitHub Pages por los bloqueos de LaLiga a Cloudflare

- **Estado**: Accepted
- **Fecha**: 2026-11-29
- **Tags**: despliegue, dominio
- **Sustituye**: ADR-0007 en la parte de hosting (el dominio sigue en Cloudflare)

## Contexto y problema

Durante los partidos de LaLiga, las operadoras españolas bloquean rangos de IPs de Cloudflare por orden judicial. Son IPs compartidas, así que `alonsovine.com`, servido desde Cloudflare Workers, deja de cargar en España mientras dura el bloqueo. Ningún ajuste del plan gratuito lo evita: un Worker siempre se sirve desde esas IPs, y las IPs dedicadas solo existen en Enterprise.

Lo mismo afectaría a los futuros subdominios `prensa.alonsovine.com` y `liberty.alonsovine.com`.

## Drivers

- Que la web cargue en España también los días de partido.
- Hosting gratis y sin marcas del proveedor en la web.
- Mantener el dominio, el disparador `deploy:` y el build en GitHub Actions.
- Poder añadir subdominios para otros proyectos sin coste.

## Opciones consideradas

### A — Seguir en Cloudflare con IPs dedicadas
- Pros: sin migración.
- Contras: solo en Enterprise; coste desproporcionado.

### B — Vercel (plan Hobby)
- Pros: muy sencillo, buen CDN.
- Contras: el plan gratuito prohíbe el uso comercial; una web que capta clientes queda en zona gris.

### C — Netlify (plan gratuito)
- Pros: gratis, lee `_headers`, un sitio por proyecto.
- Contras: se probó y en los sitios nuevos del plan gratuito inyecta un comentario en el `<head>` de cada página (rompe la hidratación de React, error #418) y un distintivo «Powered by Netlify» que solo se quita pagando.

### D — GitHub Pages con dominio propio, desplegado desde GitHub Actions
- Pros: gratis, no modifica el HTML, ya se usaba antes; con el dominio configurado, `alonsovine.github.io/portfolioR` redirige solo a `alonsovine.com`; cada proyecto puede tener su repositorio y su subdominio.
- Contras: no permite cabeceras propias (adiós a `_headers`: caché larga de `/_next/static/` y cabeceras de seguridad); el repositorio tiene que ser público.

## Decisión

**Opción D.** El workflow construye igual que antes y publica `out/` con `actions/upload-pages-artifact` y `actions/deploy-pages`. El dominio sigue registrado y con el DNS en Cloudflare, pero los registros de `alonsovine.com` y `www` pasan a **solo DNS** (nube gris) apuntando a GitHub Pages, para que las visitas no pasen por IPs de Cloudflare. Se eliminan `wrangler.jsonc`, `public/_headers` y el Worker `portfolio`, y el job que publicaba la página de redirección.

## Consecuencias

### Positivas
- Los bloqueos a Cloudflare ya no tumban la web.
- Sin cuentas ni secretos nuevos: el despliegue usa los permisos del propio workflow.

### Negativas / trade-offs
- GitHub Pages tampoco es inmune: si un bloqueo alcanzara sus IPs, habría que revisar esta decisión.
- Cualquier backend que usen los proyectos futuros y que esté detrás de Cloudflare puede seguir fallando en partido.
- Los assets con hash de `/_next/static/` se sirven con la caché corta por defecto de GitHub Pages (10 minutos) en vez de un año.

### Implicaciones futuras
- Si hicieran falta cabeceras propias o backend, revisar Netlify de pago u otro hosting con DNS en nube gris; el build no depende del proveedor.

## Referencias

- ADR-0007 (dominio propio).
- `docs/runbooks/deploy.md`.
