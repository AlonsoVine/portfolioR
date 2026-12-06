"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n";
import { CONTACT_EMAIL } from "@/data/portfolio";
import { useIsClient } from "@/lib/useIsClient";
import { usePrintCv } from "@/lib/usePrintCv";
import { BuildStamp } from "../ui/BuildStamp";
import { DeployPipeline } from "../ui/DeployPipeline";
import { RevealText } from "../shared/RevealText";
import { SocialIcon } from "../shared/SocialIcon";
import { ScrambleText } from "../shared/ScrambleText";

function madridTime(locale: string) {
	return new Intl.DateTimeFormat(locale, {
		hour: "2-digit",
		minute: "2-digit",
		timeZone: "Europe/Madrid",
	}).format(new Date());
}

function MadridClock({ label, locale }: { label: string; locale: string }) {
	const isClient = useIsClient();
	const [, setTick] = useState(0);

	useEffect(() => {
		const id = window.setInterval(() => setTick((t) => t + 1), 30_000);
		return () => window.clearInterval(id);
	}, []);

	return (
		<p className="meta flex items-baseline gap-2 text-subtle">
			<span>{label}</span>
			<span className="text-ink tabular">{isClient ? madridTime(locale) : "--:--"}</span>
		</p>
	);
}

export function Footer() {
	const { dict } = useLanguage();
	const printCv = usePrintCv();
	const year = new Date().getFullYear();
	const navLinks = dict.nav.links;
	const { role, location, title } = dict.hero;
	const [firstName, ...rest] = title.split(/\s+/);

	return (
		<footer className="print:hidden">
			<div className="page">
				<div aria-hidden="true" className="h-px bg-rule-strong" />
				<div className="grid-page gap-y-12 pt-10 pb-14 lg:pt-14 lg:pb-20">
					<div className="col-span-4 md:col-span-8 lg:col-span-6">
						<p aria-hidden="true" className="font-display text-[clamp(4rem,12vw,9.5rem)] leading-[0.82] tracking-[-0.03em] text-ink">
							<RevealText text={firstName} initial="a" />{" "}
							<span className="italic">
								<RevealText text={rest.join(" ")} initial="v" />
							</span>
						</p>
						<p className="meta mt-6 text-muted">
							{role} · {location}
						</p>
					</div>

					<nav aria-label={dict.ui.a11y.footerNav} className="col-span-2 md:col-span-3 lg:col-span-2 lg:col-start-8">
						<ul className="flex flex-col gap-1">
							{navLinks.map((link) => (
								<li key={link.href}>
									<Link href={link.href} className="inline-block py-1 text-muted hover:text-ink">
										<ScrambleText text={link.label} trigger="hover" duration={420} />
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<div className="col-span-2 flex flex-col gap-1 md:col-span-3 lg:col-span-3 lg:col-start-10">
						<a href={`mailto:${CONTACT_EMAIL}`} className="inline-block py-1 text-ink hover:text-muted">
							{/* Si no cabe, el correo se parte por la arroba y no a mitad del dominio */}
							{CONTACT_EMAIL.split("@")[0]}
							<wbr />@{CONTACT_EMAIL.split("@")[1]}
						</a>
						{dict.socialLinks.map((social) => (
							<a
								key={social.href}
								href={social.href}
								target="_blank"
								rel="noreferrer"
								className="social-link inline-flex items-center gap-2 py-1 text-muted hover:text-ink"
							>
								<SocialIcon id={social.icon} className="text-[0.9rem]" />
								{social.label}
								<span aria-hidden="true" className="link-arrow text-sm">↗</span>
							</a>
						))}
						<div className="mt-5">
							<MadridClock label={dict.ui.madridTime} locale={dict.ui.locale} />
						</div>
					</div>
				</div>

				<div className="border-t border-rule py-8">
					<DeployPipeline />
				</div>

				<div className="grid-page gap-y-4 border-t border-rule pt-6 pb-20 sm:pb-6">
					<p className="meta col-span-4 text-subtle md:col-span-2 lg:col-span-3">© {year} Alonso Viñé Barrancos</p>
					<p className="col-span-4 text-[0.85rem] leading-snug text-subtle md:col-span-6 lg:col-span-4">{dict.ui.colophon}</p>
					<div className="col-span-4 flex flex-wrap items-center gap-x-6 gap-y-2 md:col-span-8 lg:col-span-5 lg:justify-end">
						<BuildStamp />
						<button
							type="button"
							onClick={printCv}
							title={dict.ui.print.hint}
							className="meta link-rule py-3 text-ink"
						>
							{dict.ui.print.label}
						</button>
					</div>
				</div>
			</div>
		</footer>
	);
}
