"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ROUTES } from "@/data/portfolio";

/** Anclas de cuando el sitio era una sola página: los enlaces ya compartidos (`/#projects`) siguen llevando a su contenido. */
const MOVED: Record<string, string> = {
	"#about": ROUTES.about,
	"#experience": `${ROUTES.about}#experience`,
	"#skills": `${ROUTES.about}#skills`,
	"#education": `${ROUTES.about}#education`,
	"#terminal": `${ROUTES.about}#terminal`,
	"#projects": ROUTES.projects,
	"#projects-personal": `${ROUTES.projects}#projects-personal`,
	"#projects-professional": `${ROUTES.projects}#projects-professional`,
	"#contact": ROUTES.contact,
};

export function LegacyAnchors() {
	const router = useRouter();

	useEffect(() => {
		const target = MOVED[window.location.hash];
		if (target) router.replace(target);
	}, [router]);

	return null;
}
