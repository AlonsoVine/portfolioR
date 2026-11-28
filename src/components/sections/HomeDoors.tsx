"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/i18n";
import { ROUTES } from "@/data/portfolio";
import { cn, revealWith, scrollRevealConfig } from "@/lib/utils";
import { RevealText } from "../shared/RevealText";
import { ScrambleText } from "../shared/ScrambleText";

/** Portada: las dos entradas del sitio (clientes y recruiters) y un adelanto de la oferta y del trabajo. */
export function HomeDoors() {
	const { dict } = useLanguage();
	const { doors, offer, work } = dict.home;
	const entries = [
		{ key: "client", href: ROUTES.offer, tone: "mark", index: "A", ...doors.client },
		{ key: "recruiter", href: ROUTES.about, tone: "signal", index: "B", ...doors.recruiter },
	] as const;
	const offerings = [
		...dict.offer.products.items.map((item) => ({ ...item, kind: "product" as const })),
		...dict.offer.services.items.map((item) => ({ ...item, kind: "service" as const })),
	];
	const selection = [...dict.projects.items, ...dict.projects.professionalItems].filter((p) => p.spotlight).slice(0, 4);

	return (
		<div className="page pb-24 pt-20 lg:pb-32 lg:pt-28">
			<p className="meta text-subtle">
				<ScrambleText text={doors.eyebrow} />
			</p>
			<div id="doors" className="mt-5 grid scroll-mt-24 gap-x-8 gap-y-10 md:grid-cols-2">
				{entries.map((door, i) => (
					<motion.div key={door.key} {...revealWith({ delay: 0.1 * i })}>
						<Link href={door.href} className={cn("door group", door.tone === "mark" ? "door-mark" : "door-signal")}>
							<p className="meta flex items-baseline justify-between gap-4 text-subtle">
								<span>{door.tag}</span>
								<span aria-hidden="true" className="door-index tabular">{door.index}</span>
							</p>
							<h2 className="mt-10 font-display text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.9] text-ink lg:mt-16">
								<RevealText text={door.title} />
							</h2>
							<p className="mt-5 max-w-[38ch] text-[1.0625rem] leading-relaxed text-muted">{door.body}</p>
							<p className="mt-8 inline-flex items-baseline gap-2 text-ink">
								<span className="door-cta">{door.cta}</span>
								<span aria-hidden="true" className="link-arrow">→</span>
							</p>
						</Link>
					</motion.div>
				))}
			</div>

			<div className="grid-page mt-24 gap-y-14 lg:mt-36">
				<motion.section {...scrollRevealConfig} id="home-offer" aria-labelledby="home-offer-title" className="col-span-4 scroll-mt-24 md:col-span-8 lg:col-span-6">
					<p className="meta text-subtle">{offer.eyebrow}</p>
					<h2 id="home-offer-title" className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[0.95] text-ink">
						{offer.title}
					</h2>
					<ul className="mt-8 border-t border-rule">
						{offerings.map((item) => (
							<li key={item.id} className="border-b border-rule">
								<Link href={`${ROUTES.offer}#${item.id}`} className="teaser-row group flex items-baseline gap-4 py-4">
									<span className={cn("meta w-20 shrink-0", item.kind === "product" ? "text-mark" : "text-signal")}>
										{dict.offer.kinds[item.kind]}
									</span>
									<span className="flex-1 text-[1.125rem] leading-snug text-ink">{item.title}</span>
									<span aria-hidden="true" className="link-arrow text-subtle">→</span>
								</Link>
							</li>
						))}
					</ul>
					<p className="mt-7">
						<Link href={ROUTES.offer} className="link-rule text-ink">
							{offer.more}
							<span aria-hidden="true" className="link-arrow">→</span>
						</Link>
					</p>
				</motion.section>

				<motion.section
					{...revealWith({ delay: 0.1 })}
					id="home-work"
					aria-labelledby="home-work-title"
					className="col-span-4 scroll-mt-24 md:col-span-8 lg:col-span-5 lg:col-start-8"
				>
					<p className="meta text-subtle">{work.eyebrow}</p>
					<h2 id="home-work-title" className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[0.95] text-ink">
						{work.title}
					</h2>
					<ul className="mt-8 border-t border-rule">
						{selection.map((project, i) => (
							<li key={project.title} className="border-b border-rule">
								<Link href={ROUTES.projects} className="teaser-row group flex items-baseline gap-4 py-4">
									<span className="meta w-8 shrink-0 text-mark tabular">{String(i + 1).padStart(2, "0")}</span>
									<span className="flex-1">
										<span className="block text-[1.125rem] leading-snug text-ink">{project.title}</span>
										<span className="meta mt-1 block text-subtle">{project.tech.slice(0, 3).join(" · ")}</span>
									</span>
									<span aria-hidden="true" className="link-arrow text-subtle">→</span>
								</Link>
							</li>
						))}
					</ul>
					<p className="mt-7">
						<Link href={ROUTES.projects} className="link-rule text-ink">
							{work.more}
							<span aria-hidden="true" className="link-arrow">→</span>
						</Link>
					</p>
				</motion.section>
			</div>
		</div>
	);
}
