"use client";

import { useEffect } from "react";
import { useLanguage } from "@/i18n";
import { CONTACT_EMAIL } from "@/data/portfolio";
import { hasCvPrintRequest, takeCvPrintRequest } from "@/lib/siteActions";

const PRINT_DELAY = 500;

/** Cabecera del CV impreso (nombre y contacto). También dispara la impresión pedida desde otra ruta. */
export function CvPrintHeader() {
	const { dict } = useLanguage();
	const { title, role, location } = dict.hero;

	useEffect(() => {
		if (!hasCvPrintRequest()) return;
		// La petición se consume al disparar, no al montar: en StrictMode el primer efecto se cancela y el segundo aún la encuentra
		const id = window.setTimeout(() => {
			if (takeCvPrintRequest()) window.print();
		}, PRINT_DELAY);
		return () => window.clearTimeout(id);
	}, []);

	return (
		<header className="print-only cv-print-head page hidden">
			<p className="font-display text-[30pt] leading-none text-ink">{title}</p>
			<p className="meta mt-[2mm] text-ink">
				{role} · {location}
			</p>
			<p className="mt-[1.5mm] text-sm text-muted">
				<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
				{dict.socialLinks.map((social) => (
					<span key={social.href}>
						{" · "}
						<a href={social.href}>{social.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a>
					</span>
				))}
			</p>
		</header>
	);
}
