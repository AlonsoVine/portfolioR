export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://alonsovine.com").replace(/\/$/, "");
export const REPO_URL = "https://github.com/AlonsoVine/portfolioR";

export const OG_IMAGE = {
	url: `${SITE_URL}/assets/og-alonsovine.png`,
	width: 1200,
	height: 630,
	alt: "Alonso Viñé | DevOps Engineer · CI/CD & Release Automation",
};

/** Metadatos de una ruta interior: título, descripción y canónica propios (el layout raíz fija los de la portada). */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }) {
	const url = `${SITE_URL}${path}`;
	// Next sustituye openGraph y twitter enteros, no los fusiona: sin repetir la imagen, la ruta se comparte sin ella.
	return {
		title,
		description,
		alternates: { canonical: url },
		openGraph: { title: `${title} | Alonso Viñé`, description, url, images: [OG_IMAGE] },
		twitter: { card: "summary_large_image" as const, title: `${title} | Alonso Viñé`, description, images: [OG_IMAGE.url] },
	};
}
