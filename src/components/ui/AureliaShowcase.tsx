"use client";

import Image from "next/image";
import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn, withBasePath } from "@/lib/utils";
import { cinzel } from "./aureliaFont";


export type AureliaArea = "routines" | "training" | "food" | "sleep";

export type AureliaCopy = {
	screens: Record<AureliaArea, string>;
	today: string;
	habits: { name: string; detail: string }[];
	tiles: { area: Exclude<AureliaArea, "routines">; title: string; todo: string; done: string; xp?: number }[];
	of: string;
	complete: string;
	seal: string;
	hint: string;
	inscription: string;
};

// Mismo trazado que la corona de la app (Corona.jsx) y de su web: dos ramas abiertas arriba y atadas abajo,
// nueve pares de hojas por rama (una hacia fuera y otra hacia dentro) que menguan hacia las puntas
const C = 120;
const R = 88;
const FROM = 16;
const TO = 132;
const PER_SIDE = 9;
export const LEAF = "M0,0 C9,-11.5 25,-12.5 37,0 C25,12.5 9,11.5 0,0Z";
export const VEIN = "M1.5,0 C12,-1 24,-1 33,0";
export const BOW = "M0,0 C-11,-10 -23,-8 -21,1 C-19,8 -8,6 0,0Z M0,0 C11,-10 23,-8 21,1 C19,8 8,6 0,0Z";
export const BOW_TAILS = "M-3,3 L-12,20 M3,3 L12,20";
export const BOW_AT = `translate(${C} ${C + R + 4})`;
const STEP_MS = 760;
const rad = (g: number) => (g * Math.PI) / 180;
const pos = (ang: number, r: number) => [C + r * Math.cos(rad(ang)), C + r * Math.sin(rad(ang))];
const place = (ang: number, r: number, turn: number, scale: number) => {
	const [x, y] = pos(ang, r);
	return `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn.toFixed(1)}) scale(${scale.toFixed(2)})`;
};

function stem(s: number) {
	const p: string[] = [];
	for (let a = FROM; a <= TO; a += 4) p.push(pos(90 + s * a, R).map((v) => v.toFixed(1)).join(","));
	return `M${p.join(" L")}`;
}

/** Pares de hojas de abajo arriba y alternando ramas; el último de cada rama lleva además la hoja de la punta. */
export const PAIRS = Array.from({ length: PER_SIDE * 2 }, (_, i) => {
	const s = i % 2 === 0 ? 1 : -1;
	const k = Math.floor(i / 2);
	const t = k / (PER_SIDE - 1);
	const ang = 90 + s * (FROM + 6 + t * (TO - FROM - 10));
	const scale = 1 - t * 0.42;
	const pair = [1, -1].map((out) =>
		place(ang, R + out * 2.5, ang + s * 90 + s * out * (out > 0 ? -42 : -30), scale * (out > 0 ? 1 : 0.74)),
	);
	if (k === PER_SIDE - 1) pair.push(place(90 + s * TO, R, 90 + s * TO + s * 90, 0.62));
	return pair;
});
export const STEMS = [stem(1), stem(-1)];

const SCREENS: AureliaArea[] = ["routines", "food", "training", "sleep"];
const SCREEN_FILE: Record<AureliaArea, string> = {
	routines: "hoy-2.webp",
	food: "comida.webp",
	training: "entreno-semana.webp",
	sleep: "sueno-sol.webp",
};

// Orden en que se marca el día, como una jornada cualquiera: la noche se apunta al despertar y el día se cierra leyendo.
// Los hábitos (h) doran la corona; las teselas (t) de entreno, sueño y comida suman aparte, como en la web.
type Step = { kind: "h" | "t"; index: number };
const STEPS: Step[] = [
	{ kind: "t", index: 1 },
	{ kind: "h", index: 0 },
	{ kind: "h", index: 1 },
	{ kind: "t", index: 2 },
	{ kind: "t", index: 0 },
	{ kind: "h", index: 2 },
	{ kind: "h", index: 3 },
];

function AreaIcon({ area }: { area: AureliaArea }) {
	const d = {
		routines: "M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4M12 8.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7",
		training: "M3 12h18M6 8v8M3.5 9.5v5M18 8v8M20.5 9.5v5",
		food: "M4 11h16a8 8 0 0 1-16 0M9 7c0-1.5 1-1.5 1-3M14 7c0-1.5 1-1.5 1-3",
		sleep: "M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z",
	}[area];
	return (
		<svg aria-hidden="true" viewBox="0 0 24 24" className="aurelia-area-icon">
			<path d={d} />
		</svg>
	);
}

/**
 * Escaparate de Aurelia: el móvil con la app y, al lado, la corona del día.
 * Las tareas de hoy se marcan solas, cada una de su zona (rutinas, entreno, comida, sueño): el móvil pasa a esa
 * pantalla y la corona dora sus hojas; con la última, «Dies perfectus» y vuelta a Hoy.
 * Corre al entrar en pantalla y empieza otro día al señalar la pieza.
 */
export function AureliaShowcase({ image, copy }: { image: string; copy: AureliaCopy }) {
	const ref = useRef<HTMLDivElement>(null);
	const inView = useInView(ref, { once: true, amount: 0.5 });
	const reduce = useReducedMotion();
	const [run, setRun] = useState(0);
	const [step, setStep] = useState(0);
	const total = copy.habits.length;
	const folder = image.slice(0, image.lastIndexOf("/") + 1);

	useEffect(() => {
		if (!inView) return;
		if (reduce) {
			const id = requestAnimationFrame(() => setStep(STEPS.length));
			return () => cancelAnimationFrame(id);
		}
		let n = 0;
		const id = window.setInterval(() => {
			n += 1;
			setStep(n);
			if (n >= STEPS.length) window.clearInterval(id);
		}, STEP_MS);
		return () => window.clearInterval(id);
	}, [inView, reduce, run]);

	const marked = STEPS.slice(0, step);
	const isDone = (kind: Step["kind"], index: number) => marked.some((m) => m.kind === kind && m.index === index);
	const done = marked.filter((m) => m.kind === "h").length;
	const complete = step >= STEPS.length;
	const gilded = Math.round((done / total) * PAIRS.length);
	const last = marked[marked.length - 1];
	const screen: AureliaArea = !last || complete || last.kind === "h" ? "routines" : copy.tiles[last.index].area;
	const replay = () => {
		if (reduce || !complete) return;
		setStep(0);
		setRun((r) => r + 1);
	};

	return (
		<div ref={ref} className="print-hide" onPointerEnter={replay}>
			<div className="aurelia-stage media-frame relative grid aspect-[16/11] w-full grid-cols-[minmax(0,1fr)] overflow-hidden sm:grid-cols-[38%_minmax(0,1fr)]">
				<svg aria-hidden="true" viewBox="0 0 240 240" className="aurelia-backdrop pointer-events-none absolute -right-[18%] -top-[22%] h-[130%]">
					{STEMS.map((d) => (
						<path key={d} d={d} />
					))}
					{PAIRS.flat().map((transform) => (
						<g key={transform} transform={transform}>
							<path d={LEAF} />
							<path d={VEIN} />
						</g>
					))}
				</svg>
				<div className="relative hidden sm:block">
					<div className="aurelia-phone absolute left-[16%] top-[9%] w-[78%] overflow-hidden">
						{SCREENS.map((area) => (
							<Image
								key={area}
								src={withBasePath(encodeURI(folder + SCREEN_FILE[area]))}
								alt={area === screen ? copy.screens[area] : ""}
								aria-hidden={area === screen ? undefined : true}
								width={780}
								height={1688}
								sizes="(min-width: 1024px) 18vw, 30vw"
								className={cn("aurelia-screen block h-auto w-full", area !== "routines" && "absolute inset-0", area === screen && "is-on")}
							/>
						))}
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
							{PAIRS.map((pair, i) => (
								<g key={pair[0]} className={cn("aurelia-leaf", i < gilded && "is-gold")} style={{ "--i": i % 8 } as CSSProperties}>
									{pair.map((transform) => (
										<g key={transform} transform={transform}>
											<path d={LEAF} />
											<path d={VEIN} className="aurelia-vein" />
										</g>
									))}
								</g>
							))}
							<g transform={BOW_AT} className="aurelia-bow">
								<path d={BOW} />
								<path d={BOW_TAILS} className="aurelia-bow-tails" />
								<circle r="3.4" />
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
							{copy.habits.map((habit, i) => (
								<li key={habit.name} className={cn("aurelia-habit", isDone("h", i) && "is-done")}>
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
							))}
						</ul>
						<ul className="mt-1 grid grid-cols-3 gap-1">
							{copy.tiles.map((tile, i) => {
								const on = isDone("t", i);
								return (
									<li key={tile.area} className={cn("aurelia-tile", on && "is-done")}>
										<span className="flex items-center justify-between gap-1">
											<AreaIcon area={tile.area} />
											{tile.xp ? <span aria-hidden="true" className="aurelia-xp tabular hidden sm:inline">+{tile.xp}</span> : null}
										</span>
										<b className={cn(cinzel.className, "aurelia-tile-title")}>{tile.title}</b>
										<span className="aurelia-tile-text hidden truncate sm:block">{on ? tile.done : tile.todo}</span>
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
