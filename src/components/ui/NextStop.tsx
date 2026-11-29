"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n";
import { ScrambleText } from "../shared/ScrambleText";

/** Cierre de cada ruta: la siguiente parada del recorrido, a un clic. */
export function NextStop({ to }: { to: string }) {
	const { dict } = useLanguage();
	const links = dict.nav.links;
	const i = links.findIndex((l) => l.href === to);
	if (i < 0) return null;

	return (
		<aside className="page print:hidden">
			<Link href={to} className="next-stop group block border-t border-rule pb-14 pt-6 lg:pb-20">
				<p className="meta next-stop-label flex items-baseline gap-3 text-muted">
					<span className="tabular text-mark">{String(i).padStart(2, "0")}</span>
					{dict.nav.next}
				</p>
				<p className="mt-3 flex items-baseline gap-[0.3em] font-display text-[clamp(2rem,4.2vw,3.25rem)] leading-none text-ink">
					<ScrambleText text={links[i].label} trigger="hover" duration={520} />
					<span aria-hidden="true" className="next-stop-arrow text-signal">→</span>
				</p>
			</Link>
		</aside>
	);
}
