export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://alonsovine.com").replace(/\/$/, "");
export const REPO_URL = "https://github.com/AlonsoVine/portfolioR";

/** Metadatos de una ruta interior: título, descripción y canónica propios (el layout raíz fija los de la portada). */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }) {
	const url = `${SITE_URL}${path}`;
	return {
		title,
		description,
		alternates: { canonical: url },
		openGraph: { title: `${title} | Alonso Viñé`, description, url },
		twitter: { title: `${title} | Alonso Viñé`, description },
	};
}
