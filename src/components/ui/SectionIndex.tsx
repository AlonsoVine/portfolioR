"use client";

import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/i18n";
import { useActiveSection } from "@/lib/useActiveSection";
import { cn } from "@/lib/utils";
import { PAGE_SECTIONS, ROUTES } from "@/data/portfolio";
import { projectAnchor, useProjectGroup } from "@/lib/useProjectGroup";

type Section = { id: string; index: string; label?: string };

const trim = (path: string) => path.replace(/\/+$/, "") || "/";

const BY_ROUTE: Record<string, ReadonlyArray<Section>> = {
	[trim(ROUTES.home)]: PAGE_SECTIONS.home,
	[trim(ROUTES.offer)]: PAGE_SECTIONS.offer,
	[trim(ROUTES.about)]: PAGE_SECTIONS.about,
	[trim(ROUTES.contact)]: PAGE_SECTIONS.contact,
};
const NONE: ReadonlyArray<Section> = [];
const PROJECTS_PATH = trim(ROUTES.projects);

/**
 * Índice marginal desde 1280 px, siempre a la vista: lista las secciones de la ruta actual y un filete crece hasta la activa.
 * En Proyectos lista los proyectos de la pestaña elegida.
 * Vive en el layout, fuera de `main`: la animación de entrada de la ruta lo dejaría de anclar a la ventana.
 * En portátiles (1280–1519 px) va compacto para caber en el margen; el nombre aparece al pasar o enfocar.
 */
export function SectionIndex() {
	const { dict } = useLanguage();
	const path = trim(usePathname());
	const group = useProjectGroup();
	const { items, professionalItems } = dict.projects;
	const sections = useMemo<ReadonlyArray<Section>>(() => {
		if (path !== PROJECTS_PATH) return BY_ROUTE[path] ?? NONE;
		return (group === "personal" ? items : professionalItems).map((project, i) => ({
			id: projectAnchor(group, i),
			index: String(i + 1).padStart(2, "0"),
			label: project.title,
		}));
	}, [path, group, items, professionalItems]);
	const ids = useMemo(() => sections.map((s) => s.id), [sections]);
	const active = useActiveSection(ids);
	const activeIndex = sections.findIndex((s) => s.id === active);
	const listRef = useRef<HTMLOListElement>(null);
	const [fill, setFill] = useState(0);

	useEffect(() => {
		const list = listRef.current;
		if (!list) return;
		const measure = () => {
			const nodes = list.querySelectorAll<HTMLElement>("[data-node]");
			const target = nodes[Math.max(0, activeIndex)];
			if (!nodes[0] || !target) return;
			setFill(target.getBoundingClientRect().top - nodes[0].getBoundingClientRect().top);
		};
		measure();
		const ro = new ResizeObserver(measure);
		ro.observe(list);
		return () => ro.disconnect();
	}, [activeIndex, sections]);

	if (!sections.length) return null;

	return (
		<nav
			aria-label={dict.ui.sectionNav}
			className="floating-ui fixed left-3 top-1/2 z-40 hidden -translate-y-1/2 xl:block min-[1520px]:left-5 print:hidden"
		>
			{/* Grafo de commits: el tronco se rellena hasta la sección activa y los nodos ya visitados quedan llenos */}
			<div className="relative">
				<span aria-hidden="true" className="absolute bottom-3.5 left-[4.5px] top-3.5 w-px bg-rule-strong" />
				<span
					aria-hidden="true"
					className="absolute left-[4.5px] top-3.5 w-px bg-signal transition-[height] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
					style={{ height: fill }}
				/>
				<ol ref={listRef} className="relative flex flex-col gap-1">
					{sections.map((section, i) => {
						const isActive = i === activeIndex;
						const passed = i < activeIndex;
						return (
							<li key={section.id}>
								<a
									href={`#${section.id}`}
									aria-current={isActive ? "true" : undefined}
									className="group relative flex min-h-7 items-center gap-2 min-[1520px]:gap-2.5"
								>
									<span
										aria-hidden="true"
										data-node
										className={cn(
											"block h-2.5 w-2.5 shrink-0 rounded-full border transition-colors duration-500",
											isActive ? "border-signal bg-signal" : passed ? "border-signal bg-paper" : "border-rule-strong bg-paper group-hover:border-ink",
										)}
									/>
									<span className={cn("meta tabular", isActive ? "text-ink" : "text-muted group-hover:text-ink")}>
										{section.index}
									</span>
									<span
										className={cn(
											"meta pointer-events-none absolute left-full top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap bg-paper px-1.5 py-0.5 text-ink transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100",
											isActive ? "opacity-0 min-[1600px]:opacity-100" : "opacity-0",
										)}
									>
										{section.label ?? dict.nav.sections[section.id] ?? section.id}
									</span>
								</a>
							</li>
						);
					})}
				</ol>
			</div>
		</nav>
	);
}
