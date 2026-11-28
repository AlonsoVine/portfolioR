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
			<Link href={to} className="next-stop group block border-t border-rule-strong pb-20 pt-6 lg:pb-28">
				<p className="meta flex items-baseline gap-3 text-subtle">
					<span className="tabular text-mark">{String(i).padStart(2, "0")}</span>
					{dict.nav.next}
				</p>
				<p className="mt-5 flex items-baseline gap-[0.25em] font-display text-[clamp(3.25rem,11vw,9rem)] leading-[0.86] tracking-[-0.03em] text-ink">
					<ScrambleText text={links[i].label} trigger="hover" duration={520} />
					<span aria-hidden="true" className="next-stop-arrow text-signal">→</span>
				</p>
			</Link>
		</aside>
	);
}
