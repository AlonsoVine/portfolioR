import type { Metadata } from "next";
import { Offer } from "@/components/sections/Offer";
import { NextStop } from "@/components/ui/NextStop";
import { ROUTES } from "@/data/portfolio";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
	title: "Productos y servicios",
	description:
		"Qué ofrece Alonso Viñé: productos ya montados con agentes de IA y servicios a medida de desarrollo web, automatización y CI/CD.",
	path: ROUTES.offer,
});

export default function OfferPage() {
	return (
		<>
			<Offer />
			<NextStop to={ROUTES.projects} />
		</>
	);
}
