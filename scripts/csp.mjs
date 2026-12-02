// GitHub Pages no deja poner cabeceras HTTP (ADR-0009): la política de seguridad va en un <meta> al principio
// del <head> de cada página exportada, con el hash de cada script en línea que mete el build. Así no hace falta
// 'unsafe-inline' en scripts y cualquier script inyectado que no sea de este build queda bloqueado.
// Los estilos sí llevan 'unsafe-inline': el HTML exportado trae atributos style (framer-motion, next/image).
import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const OUT = "out";
const GA = ["https://*.googletagmanager.com", "https://*.google-analytics.com", "https://*.analytics.google.com"];
const EMAILJS = "https://api.emailjs.com";

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((e) => {
      const p = join(dir, e.name);
      if (e.isDirectory()) return htmlFiles(p);
      return e.name.endsWith(".html") ? [p] : [];
    }),
  );
  return nested.flat();
}

const sha = (s) => `'sha256-${createHash("sha256").update(s, "utf8").digest("base64")}'`;

for (const file of await htmlFiles(OUT)) {
  const html = await readFile(file, "utf8");
  if (html.includes('http-equiv="Content-Security-Policy"')) continue;
  const inline = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).filter(Boolean);
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${GA[0]} ${[...new Set(inline.map(sha))].join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob: ${GA.join(" ")}`,
    "font-src 'self'",
    `connect-src 'self' ${EMAILJS} ${GA.join(" ")}`,
    "media-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy}"/>`;
  // Detrás del charset: el navegador solo lo busca en los primeros 1024 bytes
  const anchor = html.match(/<meta charSet="utf-8"\/>/i)?.[0] ?? (html.includes("<head>") ? "<head>" : null);
  if (!anchor) throw new Error(`${file}: sin <head>`);
  await writeFile(file, html.replace(anchor, `${anchor}${meta}`), "utf8");
  console.log(`CSP: ${file} (${inline.length} scripts en línea)`);
}
