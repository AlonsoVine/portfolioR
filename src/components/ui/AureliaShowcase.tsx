"use client";

import Image from "next/image";
import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn, withBasePath } from "@/lib/utils";
import { cinzel } from "./aureliaFont";


export type AureliaCopy = {
	phoneAlt: string;
	today: string;
	habits: { name: string; detail: string }[];
	of: string;
	complete: string;
	seal: string;
	hint: string;
	inscription: string;
};

// Mismo trazado que la corona de la app (Corona.jsx) y de su web: dos ramas abiertas arriba y atadas abajo
const C = 120;
const R = 92;
const PER_SIDE = 11;
export const LEAF = "M0,0 L4,0 C10,-9 23,-10 34,0 C23,10 10,9 4,0Z";
export const VEIN = "M4,0 L29,0";
const STEP_MS = 620;
const rad = (g: number) => (g * Math.PI) / 180;

function stem(s: number) {
	const p: string[] = [];
	for (let a = 12; a <= 156; a += 6) {
		const g = 90 + s * a;
		p.push(`${(C + R * Math.cos(rad(g))).toFixed(1)},${(C + R * Math.sin(rad(g))).toFixed(1)}`);
	}
	return `M${p.join(" L")}`;
}

export const LEAVES = Array.from({ length: PER_SIDE * 2 }, (_, i) => {
	const s = i % 2 === 0 ? 1 : -1;
	const k = Math.floor(i / 2);
	const t = k / (PER_SIDE - 1);
	const ang = 90 + s * (16 + t * 138);
	const out = k % 2 === 0 ? 1 : -1;
	const r = R + out * 1.5;
	const x = C + r * Math.cos(rad(ang));
	const y = C + r * Math.sin(rad(ang));
	const turn = ang + s * 90 + s * out * -44;
	return `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn.toFixed(1)}) scale(${(1 - t * 0.3).toFixed(2)})`;
});
export const STEMS = [stem(1), stem(-1)];

/**
 * Escaparate de Aurelia: la pantalla Hoy en el móvil y, al lado, la tablilla de su web.
 * Los hábitos del día se marcan solos y cada uno dora hojas de la corona de laurel; con el último, «Dies perfectus».
 * Corre al entrar en pantalla y empieza otro día al señalar la pieza.
 */
export function AureliaShowcase({ image, copy }: { image: string; copy: AureliaCopy }) {
	const ref = useRef<HTMLDivElement>(null);
	const inView = useInView(ref, { once: true, amount: 0.5 });
	const reduce = useReducedMotion();
	const [run, setRun] = useState(0);
	const [done, setDone] = useState(0);
	const total = copy.habits.length;

	useEffect(() => {
		if (!inView) return;
		if (reduce) {
			const id = requestAnimationFrame(() => setDone(total));
			return () => cancelAnimationFrame(id);
		}
		let n = 0;
		const id = window.setInterval(() => {
			n += 1;
			setDone(n);
			if (n >= total) window.clearInterval(id);
		}, STEP_MS);
		return () => window.clearInterval(id);
	}, [inView, reduce, run, total]);

	const complete = done >= total;
	const gilded = Math.round((done / total) * LEAVES.length);
	const replay = () => {
		if (reduce || !complete) return;
		setDone(0);
		setRun((r) => r + 1);
	};

	return (
		<div ref={ref} className="print-hide" onPointerEnter={replay}>
			<div className="aurelia-stage media-frame relative grid aspect-[16/11] w-full grid-cols-[minmax(0,1fr)] overflow-hidden sm:grid-cols-[38%_minmax(0,1fr)]">
				<svg aria-hidden="true" viewBox="0 0 240 240" className="aurelia-backdrop pointer-events-none absolute -right-[18%] -top-[22%] h-[130%]">
					{STEMS.map((d) => (
						<path key={d} d={d} />
					))}
					{LEAVES.map((transform) => (
						<g key={transform} transform={transform}>
							<path d={LEAF} />
							<path d={VEIN} />
						</g>
					))}
				</svg>
				<div className="relative hidden sm:block">
					<div className="aurelia-phone absolute left-[16%] top-[9%] w-[78%] overflow-hidden">
						<Image
							src={withBasePath(encodeURI(image))}
							alt={copy.phoneAlt}
							width={780}
							height={1688}
							sizes="(min-width: 1024px) 18vw, 30vw"
							className="block h-auto w-full"
						/>
					</div>
				</div>
				<div className="relative grid grid-cols-[44%_minmax(0,1fr)] items-center gap-x-[4%] px-[5%] sm:grid-cols-1 sm:content-center sm:justify-items-center sm:gap-y-[4%] sm:px-[8%]">
					<figure className={cn("aurelia-crown relative aspect-square w-full sm:w-[48%]", complete && "is-complete")}>
						<svg viewBox="0 0 240 240" aria-hidden="true" className="h-full w-full overflow-visible">
							<defs>
								<linearGradient id="aurelia-gold" x1="0" y1="0" x2="1" y2="1">
									<stop offset="0" className="aurelia-stop-hi" />
									<stop offset="0.55" className="aurelia-stop-mid" />
									<stop offset="1" className="aurelia-stop-lo" />
								</linearGradient>
							</defs>
							{STEMS.map((d) => (
								<path key={d} d={d} className="aurelia-stem" />
							))}
							{LEAVES.map((transform, i) => (
								<g
									key={transform}
									transform={transform}
									className={cn("aurelia-leaf", i < gilded && "is-gold")}
									style={{ "--i": i % 8 } as CSSProperties}
								>
									<path d={LEAF} />
									<path d={VEIN} className="aurelia-vein" />
								</g>
							))}
							<g transform={`translate(${C} ${C + R + 2})`} className="aurelia-bow">
								<path d="M-3,0 C-14,-9 -24,-2 -16,5 C-11,8 -6,4 -3,0Z M3,0 C14,-9 24,-2 16,5 C11,8 6,4 3,0Z" />
								<circle r="3.2" />
							</g>
						</svg>
						<figcaption className="absolute inset-0 grid place-content-center text-center">
							<span className={cn(cinzel.className, "aurelia-count tabular")}>{done}</span>
							<span className="aurelia-of">{complete ? copy.complete : copy.of.replace("{n}", String(total))}</span>
						</figcaption>
						<span aria-hidden="true" className={cn(cinzel.className, "aurelia-seal")}>
							{copy.seal}
						</span>
					</figure>
					<div className="w-full">
						<p className={cn(cinzel.className, "aurelia-today mb-1.5")}>{copy.today}</p>
						<ul className="grid gap-1">
							{copy.habits.map((habit, i) => {
								const on = done > i;
								return (
									<li key={`${habit.name}-${i}`} className={cn("aurelia-habit", on && "is-done")}>
										<span aria-hidden="true" className="aurelia-check">
											<svg viewBox="0 0 24 24">
												<path d="M5 12.5l4.5 4.5L19 7.5" />
											</svg>
										</span>
										<span className="min-w-0 truncate">
											{habit.name}
											<small className="aurelia-detail hidden sm:inline"> · {habit.detail}</small>
										</span>
										<span aria-hidden="true" className="aurelia-xp tabular hidden sm:inline">+10</span>
									</li>
								);
							})}
						</ul>
					</div>
				</div>
			</div>
			<p className="meta prensa-hint mt-3 text-subtle">{copy.hint}</p>
		</div>
	);
}
