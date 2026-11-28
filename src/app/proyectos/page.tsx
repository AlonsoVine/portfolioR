import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { NextStop } from "@/components/ui/NextStop";
import { ROUTES } from "@/data/portfolio";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
	title: "Proyectos",
	description: "Proyectos personales de código abierto y webs hechas por encargo para negocios reales.",
	path: ROUTES.projects,
});

export default function ProjectsPage() {
	return (
		<>
			<ProjectsGrid />
			<NextStop to={ROUTES.about} />
		</>
	);
}
