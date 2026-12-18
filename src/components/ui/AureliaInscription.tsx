"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { cinzel } from "./aureliaFont";
import { BOW, BOW_AT, LEAF, PAIRS, STEMS } from "./AureliaShowcase";

const MONTHS = ["IAN.", "FEB.", "MART.", "APR.", "MAI.", "IVN.", "IVL.", "AVG.", "SEPT.", "OCT.", "NOV.", "DEC."];

function roman(n: number) {
	const table: [number, string][] = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
	let s = "";
	for (const [v, r] of table) {
		while (n >= v) {
			s += r;
			n -= v;
		}
	}
	return s;
}

/** La fecha al modo romano, contando hacia atrás hasta las kalendas, nonas o idus, como en la cabecera de la web de Aurelia. */
function romanDate(d: Date) {
	const day = d.getDate();
	const m = d.getMonth();
	const y = d.getFullYear();
	const long = [2, 4, 6, 9].includes(m);
	const nones = long ? 7 : 5;
	const ides = long ? 15 : 13;
	const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
	const before = (n: number, mark: string) => (n === 1 ? mark : n === 2 ? `PRID. ${mark}` : `A. D. ${roman(n)} ${mark}`);
	let text: string;
	if (day === 1) text = `KAL. ${MONTHS[m]}`;
	else if (day <= nones) text = before(nones - day + 1, `NON. ${MONTHS[m]}`);
	else if (day <= ides) text = before(ides - day + 1, `ID. ${MONTHS[m]}`);
	else {
		const next = MONTHS[(m + 1) % 12];
		let base = new Date(y, m + 1, 0).getDate();
		if (m === 1 && leap) {
			if (day === 24) return `A. D. BIS VI KAL. ${next} ${roman(y)}`;
			base = day >= 25 ? 29 : 28;
		}
		text = before(base - day + 2, `KAL. ${next}`);
	}
	return `${text} ${roman(y)}`;
}

/** Laurel en trazo junto al título de Aurelia, el mismo de la app: al señalar la fila se dora par a par. */
export function AureliaLaurel() {
	return (
		<svg aria-hidden="true" viewBox="18 18 204 216" className="aurelia-inscription-laurel ml-[0.24em] inline-block h-[1.08em] w-[1.02em] overflow-visible align-[-0.16em]">
			{STEMS.map((d) => (
				<path key={d} d={d} className="aurelia-inscription-stem" />
			))}
			{PAIRS.map((pair, i) => (
				<g key={pair[0]} className="aurelia-inscription-leaf" style={{ "--i": i } as CSSProperties}>
					{pair.map((transform) => (
						<path key={transform} d={LEAF} transform={transform} />
					))}
				</g>
			))}
			<path d={BOW} transform={BOW_AT} className="aurelia-inscription-leaf" style={{ "--i": PAIRS.length } as CSSProperties} />
		</svg>
	);
}

/** Inscripción bajo el título de Aurelia: la fecha de hoy al modo romano; al señalar la fila se dora y aparece la fecha en cristiano. */
export function AureliaInscription({ label, locale }: { label: string; locale: string }) {
	const [date, setDate] = useState<{ roman: string; plain: string } | null>(null);

	// La fecha es la del visitante, no la del build: se calcula tras montar
	useEffect(() => {
		const now = new Date();
		const id = requestAnimationFrame(() =>
			setDate({
				roman: romanDate(now),
				plain: label.replace("{date}", new Intl.DateTimeFormat(locale, { day: "numeric", month: "long" }).format(now)),
			}),
		);
		return () => cancelAnimationFrame(id);
	}, [label, locale]);

	return (
		<p className="aurelia-inscription meta print-hide flex items-center gap-3 text-subtle">
			<span className={cn(cinzel.className, "aurelia-inscription-roman whitespace-nowrap")} title={date?.plain}>
				{date?.roman ?? "AVRELIA"}
			</span>
			{date ? <span className="aurelia-inscription-plain truncate">{date.plain}</span> : null}
		</p>
	);
}
