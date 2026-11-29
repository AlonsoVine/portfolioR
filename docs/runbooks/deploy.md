# Runbook: deploy a GitHub Pages

## Trigger normal

```powershell
git commit -m "deploy: <razón>"
git push origin main
```

El workflow `.github/workflows/deploy.yml`:
1. `npm ci` y `npm run build` sin `basePath`, con `NEXT_PUBLIC_SITE_URL=https://alonsovine.com`.
2. Sube `out/` como artefacto y lo publica en GitHub Pages.

El dominio propio se configura en GitHub → Settings → Pages → Custom domain (`alonsovine.com`), no con un archivo `CNAME`. Con él puesto, `alonsovine.github.io/portfolioR/*` redirige solo al dominio.

## Trigger manual

GitHub → Actions → Deploy → Run workflow → branch `main`.

## Probar en local como en producción

```powershell
npm run build
npm run serve:out
```

Abre `http://127.0.0.1:4400/`.

## Cómo verificar tras deploy

1. URL pública: `https://alonsovine.com/` (y que `www.` redirige).
2. Hard refresh (Ctrl+F5).
3. Comprobar:
   - Hero carga con imagen de avatar.
   - Cambio de idioma y de tema.
   - Formulario de contacto envía.
   - `https://alonsovine.com/robots.txt` y `/sitemap.xml` responden.
   - `https://alonsovine.github.io/portfolioR/` redirige al dominio.
4. DevTools Network: ningún 404.

## DNS (Cloudflare, solo DNS)

Todos los registros en **nube gris** (DNS only). DNSSEC activado. El dominio está verificado en GitHub → Settings → Pages, así que solo esta cuenta puede publicar Pages en `*.alonsovine.com`. Con nube naranja las visitas vuelven a pasar por IPs de Cloudflare y la web cae en España los días de partido (ver ADR-0009).

| Tipo | Nombre | Valor |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `alonsovine.github.io` |
| CNAME | `prensa` | `alonsovine.github.io` (repo `prensa-web`) |
| CNAME | `liberty` | `alonsovine.github.io` (repo `liberty`) |
| CNAME | `photodaterenamer` | `alonsovine.github.io` (repo `PhotoDateRenamer`) |
| CNAME | `jardin-digital` | `alonsovine.github.io` (repo `jardin-digital`) |
| CNAME | `spaceinvaders` | `alonsovine.github.io` (repo `spaceInvaders`) |
| CNAME | `belen-perez` | `alonsovine.github.io` (repo `belen-perez`) |
| TXT | `_github-pages-challenge-AlonsoVine` | verificación del dominio en GitHub (no borrar) |
| TXT | `@` | `v=spf1 -all` (el dominio no envía correo) |
| TXT | `_dmarc` | `v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s` |

## Rollback

Revertir el commit y hacer un nuevo `deploy: revert ...`, o relanzar a mano (Run workflow) el último run bueno de Actions.

## Si algo está roto

- **La web no carga en España en día de partido**: comprobar en Cloudflare → DNS que los registros siguen en nube gris.
- **Error de certificado en `alonsovine.com`**: GitHub emite el certificado cuando el DNS ya apunta a Pages; puede tardar hasta una hora. Después, activar «Enforce HTTPS» en Settings → Pages.
- **Formulario contacto no envía**: secretos EmailJS no inyectados, o `alonsovine.com` no está en los orígenes permitidos de EmailJS.
- **Página en blanco**: revisar consola; suele ser un client component leyendo `window` en render.
