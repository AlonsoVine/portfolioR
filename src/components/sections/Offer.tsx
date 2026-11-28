"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/i18n";
import { PAGE_SECTIONS, ROUTES } from "@/data/portfolio";
import { EASE_OUT_EXPO, cn, revealWith, scrollRevealConfig } from "@/lib/utils";
import { goToSection } from "@/lib/siteActions";
import { GROUP_HASH } from "@/lib/useProjectGroup";
import { INTEREST_PARAM, setContactInterest } from "@/lib/contactInterest";
import { useActiveSection } from "@/lib/useActiveSection";
import { GroupSwitch } from "../ui/GroupSwitch";
import { SectionHeading } from "../shared/SectionHeading";
import { SectionShell } from "../shared/SectionShell";

const pad = (n: number) => String(n).padStart(2, "0");
const [PRODUCTS, SERVICES, PROCESS] = PAGE_SECTIONS.offer;
const SWITCH_IDS = [PRODUCTS.id, SERVICES.id, PROCESS.id];

function GroupHead({ index, label, description }: { index: string; label: string; description: string }) {
	return (
		<motion.div {...scrollRevealConfig} className="grid-page gap-y-3 pb-8 pt-16 lg:pb-10 lg:pt-24">
			<p className="meta col-span-4 flex items-baseline gap-3 text-subtle md:col-span-2 lg:col-span-3">
				<span aria-hidden="true" className="text-signal">└</span>
				<span className="tabular text-ink">{index}</span>
			</p>
			<div className="col-span-4 md:col-span-6 lg:col-span-9">
				<h2 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[0.95] text-ink">{label}</h2>
				<p className="mt-3 max-w-[52ch] text-[1.0625rem] leading-relaxed text-muted">{description}</p>
			</div>
		</motion.div>
	);
}

/** Productos en ámbar (lo ya empaquetado) y servicios en cian (lo que se hace a medida). */
export function Offer() {
	const { dict } = useLanguage();
	const { offer } = dict;
	// En «Cómo trabajo» no queda ninguna opción marcada: ya no se está ni en productos ni en servicios
	const active = useActiveSection(SWITCH_IDS) ?? PRODUCTS.id;
	const pageLabel = dict.nav.links.find((l) => l.href === ROUTES.offer)?.label ?? offer.title;

	return (
		<SectionShell id="offer" className="pt-28 pb-16 sm:pt-36 lg:pt-44 lg:pb-24">
			<SectionHeading
				sectionId="offer"
				index="01"
				as="page"
				eyebrow={offer.eyebrow}
				title={offer.title}
				description={offer.description}
				aside={
					<GroupSwitch
						name="offer-switch"
						label={dict.ui.sectionNav}
						options={[
							{ id: PRODUCTS.id, label: offer.products.label },
							{ id: SERVICES.id, label: offer.services.label },
						]}
						value={active}
						onSelect={(id) => goToSection(id)}
						pageIndex="01"
						pageLabel={pageLabel}
					/>
				}
			/>

			<div id={PRODUCTS.id} className="scroll-mt-24">
				<GroupHead index={PRODUCTS.index} label={offer.products.label} description={offer.products.description} />
				{offer.products.items.map((item, i) => (
					<motion.article
						key={item.id}
						id={item.id}
						{...revealWith({ delay: 0.06 * i })}
						className="offer-row offer-row-mark grid-page scroll-mt-20 gap-y-6 border-t border-rule py-10 lg:py-14"
					>
						<div className="col-span-4 flex items-baseline justify-between gap-4 md:col-span-2 lg:col-span-3 lg:flex-col lg:justify-start">
							<p className="meta tabular text-mark">P/{pad(i + 1)}</p>
							<p className="status-pill meta lg:mt-4">
								<span aria-hidden="true" className="status-dot" />
								{item.status}
							</p>
						</div>
						<div className="col-span-4 md:col-span-6 lg:col-span-5">
							<h3 className="offer-title font-display text-[clamp(2.25rem,4.6vw,4rem)] leading-[0.92] text-ink">{item.title}</h3>
							<p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-muted">{item.summary}</p>
						</div>
						<div className="col-span-4 md:col-span-6 md:col-start-3 lg:col-span-4 lg:col-start-9">
							<ul className="flex flex-col gap-2.5">
								{item.points.map((point) => (
									<li key={point} className="flex gap-3 text-ink">
										<span aria-hidden="true" className="font-mono text-mark">+</span>
										{point}
									</li>
								))}
							</ul>
							<p className="mt-7">
								<Link
									href={`${ROUTES.contact}?${INTEREST_PARAM}=${item.id}`}
									onClick={() => setContactInterest(item.id)}
									className="link-rule text-ink"
								>
									{offer.interest}
									<span aria-hidden="true" className="link-arrow">→</span>
								</Link>
							</p>
						</div>
					</motion.article>
				))}
				<div aria-hidden="true" className="h-px bg-rule" />
			</div>

			<div id={SERVICES.id} className="scroll-mt-24">
				<GroupHead index={SERVICES.index} label={offer.services.label} description={offer.services.description} />
				<div className="grid gap-x-8 md:grid-cols-2">
					{offer.services.items.map((item, i) => (
						<motion.article
							key={item.id}
							id={item.id}
							{...revealWith({ delay: 0.06 * (i % 2) })}
							className="offer-card scroll-mt-20 py-9 lg:py-11"
						>
							<p className="meta tabular text-signal">S/{pad(i + 1)}</p>
							<h3 className="offer-title mt-4 font-display text-[clamp(1.9rem,3vw,2.75rem)] leading-[0.95] text-ink">{item.title}</h3>
							<p className="mt-4 max-w-[44ch] text-[1.0625rem] leading-relaxed text-muted">{item.summary}</p>
							<ul className="meta mt-6 flex flex-wrap gap-x-5 gap-y-2 text-subtle">
								{item.points.map((point) => (
									<li key={point} className="flex items-baseline gap-2">
										<span aria-hidden="true" className="text-signal">/</span>
										{point}
									</li>
								))}
							</ul>
							<p className="mt-7 flex flex-wrap gap-x-7 gap-y-3">
								<Link
									href={`${ROUTES.contact}?${INTEREST_PARAM}=${item.id}`}
									onClick={() => setContactInterest(item.id)}
									className="link-rule text-ink"
								>
									{offer.interest}
									<span aria-hidden="true" className="link-arrow">→</span>
								</Link>
								{item.proof ? (
									<Link href={`${ROUTES.projects}#${GROUP_HASH.professional}`} className="link-rule text-muted hover:text-ink">
										{offer.proof}
										<span aria-hidden="true" className="link-arrow">→</span>
									</Link>
								) : null}
							</p>
						</motion.article>
					))}
				</div>
				<div aria-hidden="true" className="h-px bg-rule" />
			</div>

			<div id={PROCESS.id} className="scroll-mt-24">
				<GroupHead index={PROCESS.index} label={offer.process.label} description={offer.process.description} />
				<div className="relative">
					<motion.span
						aria-hidden="true"
						className="process-line absolute inset-x-0 top-[5px] hidden h-px origin-left md:block"
						initial={{ scaleX: 0 }}
						whileInView={{ scaleX: 1 }}
						viewport={{ once: true, amount: 0.6 }}
						transition={{ duration: 1.6, ease: EASE_OUT_EXPO }}
					/>
					<ol className="grid gap-x-8 gap-y-10 md:grid-cols-4">
						{offer.process.steps.map((step, i) => (
							<motion.li key={step.title} {...revealWith({ delay: 0.14 * i })} className="relative">
								<span
									aria-hidden="true"
									className={cn("relative block h-[11px] w-[11px] rounded-full", i % 2 ? "bg-mark" : "bg-signal")}
								/>
								<p className="meta mt-5 tabular text-subtle">{pad(i + 1)}</p>
								<h3 className="mt-2 font-display text-[1.9rem] leading-none text-ink">{step.title}</h3>
								<p className="mt-3 max-w-[30ch] text-[1.0625rem] leading-relaxed text-muted">{step.body}</p>
							</motion.li>
						))}
					</ol>
				</div>
			</div>
		</SectionShell>
	);
}
