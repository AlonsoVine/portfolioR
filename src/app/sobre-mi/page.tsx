import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { SkillsGrid } from "@/components/sections/SkillsGrid";
import { Education } from "@/components/sections/Education";
import { Terminal } from "@/components/sections/Terminal";
import { CvPrintHeader } from "@/components/shared/CvPrintHeader";
import { NextStop } from "@/components/ui/NextStop";
import { ROUTES } from "@/data/portfolio";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
	title: "Sobre mí",
	description:
		"Trayectoria de Alonso Viñé: experiencia como Full Stack Developer y DevOps Engineer desde 2021, stack, formación y certificaciones.",
	path: ROUTES.about,
});

export default function AboutPage() {
	return (
		<>
			<CvPrintHeader />
			<About />
			<ExperienceTimeline />
			<SkillsGrid />
			<Education />
			<Terminal />
			<NextStop to={ROUTES.contact} />
		</>
	);
}
