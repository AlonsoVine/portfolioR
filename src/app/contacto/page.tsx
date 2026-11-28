import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { ROUTES } from "@/data/portfolio";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
	title: "Contacto",
	description: "Escribe a Alonso Viñé: ofertas, proyectos a medida o una pregunta técnica. Formulario y correo directo.",
	path: ROUTES.contact,
});

export default function ContactPage() {
	return <Contact />;
}
