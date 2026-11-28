"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n";
import { ROUTES } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { useScrollingDown } from "@/lib/useScrollingDown";

export function StickyContactCTA() {
	const { dict } = useLanguage();
	const label = dict.ui.contactCta;
	const [inRange, setShow] = useState(false);
	const reading = useScrollingDown();
	const onContact = usePathname().startsWith(ROUTES.contact.replace(/\/$/, ""));
	const show = inRange && !reading && !onContact;

	useEffect(() => {
		const onScroll = () => {
			const max = document.documentElement.scrollHeight - window.innerHeight;
			const pct = max > 0 ? window.scrollY / max : 0;
			// Aparece pasada la cabecera de la ruta y se retira al llegar al pie
			setShow(pct > 0.3 && pct < 0.9);
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<aside aria-label={label} className="hidden print:hidden sm:block lg:hidden">
			<Link
				href={ROUTES.contact}
				aria-hidden={show ? undefined : true}
				tabIndex={show ? undefined : -1}
				className={cn(
					"floating-ui btn btn-ink fixed bottom-[4.25rem] right-4 z-40 min-h-11 w-11 px-0 sm:bottom-5 sm:w-auto sm:px-4 text-[0.9rem] transition-[opacity,transform] duration-300 sm:right-[5.25rem]",
					show ? "translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-2 opacity-0",
				)}
			>
				<span aria-hidden="true" className="signal-dot hidden sm:inline-block" />
				<span aria-hidden="true" className="meta sm:hidden">@</span>
				<span className="sr-only sm:not-sr-only">{label}</span>
			</Link>
		</aside>
	);
}
