# ADR-0010: Seguridad del sitio sin cabeceras HTTP propias

- **Estado**: Accepted
- **Fecha**: 2026-12-02
- **Tags**: seguridad, despliegue

## Contexto y problema

GitHub Pages no permite cabeceras propias (ADR-0009), así que el sitio no envía CSP, HSTS ni protección contra iframes. Pasar `alonsovine.com` por el proxy de Cloudflare las añadiría con una Transform Rule, pero devolvería la web a las IPs de Cloudflare que se bloquean en España durante los partidos de LaLiga.

## Drivers

- Que la web siga cargando en España los días de partido.
- Bloquear scripts inyectados y limitar a qué dominios habla la página.
- Que el despliegue no pueda alterarse moviendo la etiqueta de una acción de terceros.

## Opciones consideradas

### A — Proxy de Cloudflare con Transform Rule de cabeceras
- Pros: todas las cabeceras (HSTS, `frame-ancestors`, `X-Frame-Options`, `Permissions-Policy`).
- Contras: vuelve a exponer la web a los bloqueos de LaLiga.

### B — CSP en `<meta>` generada en el build, DNS en nube gris
- Pros: no depende del hosting; bloquea scripts no firmados por el build.
- Contras: una `<meta>` no admite `frame-ancestors` ni sustituye a HSTS o `X-Frame-Options`.

## Decisión

**Opción B.** `scripts/csp.mjs` se ejecuta tras `next build`: calcula el hash de cada script en línea de cada HTML exportado e inserta la política detrás del `<meta charset>`. Los scripts solo pueden venir del propio sitio, de Google Tag Manager o de esos hashes; las conexiones, del sitio, EmailJS y Google Analytics. La configuración de GA pasa de script en línea a `public/ga-init.js` para no depender de un hash que Next genera en tiempo de ejecución. Los estilos llevan `'unsafe-inline'` porque el HTML exportado trae atributos `style`.

Además:
- El workflow fija las acciones por SHA, empieza con `permissions: {}`, no guarda credenciales en el checkout y pasa `npm audit --omit=dev` y lint antes del build.
- Dependabot vigila npm y las acciones cada semana.
- `/.well-known/security.txt` indica cómo avisar de fallos.

## Consecuencias

### Positivas
- Un script inyectado (XSS, extensión comprometida en el build) no se ejecuta.
- La web sigue fuera de las IPs de Cloudflare.

### Negativas / trade-offs
- Sin HSTS ni protección contra iframes (clickjacking). El riesgo es bajo: el sitio no tiene sesión ni acciones sensibles.
- Añadir un servicio externo exige ampliar la política en `scripts/csp.mjs`, o fallará en producción.

### Implicaciones futuras
- Si el hosting permitiera cabeceras, mover la política a cabecera y añadir `frame-ancestors 'none'`, HSTS y `Permissions-Policy`.

## Referencias

- ADR-0009 (hosting en GitHub Pages).
