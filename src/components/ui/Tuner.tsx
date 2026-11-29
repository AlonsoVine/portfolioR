"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/siteActions";

const WIDTH = 220;
const MID = 10;

/**
 * Afinador bajo el título de la web de la violinista, como el de su pantalla de carga: en reposo, dos frecuencias
 * que baten entre sí; al señalar la fila se van acercando hasta quedar en una línea limpia a 440 Hz.
 */
export function Tuner({ note }: { note: string }) {
	const ref = useRef<HTMLParagraphElement>(null);

	useEffect(() => {
		const root = ref.current;
		const path = root?.querySelector("path");
		const hz = root?.querySelector<HTMLElement>("[data-hz]");
		const row = root?.closest("article");
		if (!root || !path || !hz || !row) return;

		const still = prefersReducedMotion();
		let detune = still ? 0 : 1;
		let target = detune;
		let visible = false;
		let raf = 0;

		const draw = (now: number) => {
			raf = 0;
			detune += (target - detune) * 0.07;
			if (Math.abs(target - detune) < 0.004) detune = target;
			const t = now / 1000;
			let d = `M0 ${MID}`;
			for (let x = 4; x <= WIDTH; x += 4) {
				const envelope = Math.sin((x / WIDTH) * Math.PI);
				const beat = Math.sin(x * 0.11 + t * 7) + Math.sin(x * (0.11 + detune * 0.05) + t * 7.9);
				d += ` L${x} ${(MID + beat * detune * 3.6 * envelope).toFixed(2)}`;
			}
			path.setAttribute("d", d);
			hz.textContent = String(440 - Math.round(detune * 6));
			root.dataset.tuned = detune < 0.05 ? "1" : "0";
			// Afinada y quieta no hay nada que pintar: el bucle se para hasta que cambie el objetivo
			if (visible && !still && (detune > 0 || target > 0)) raf = requestAnimationFrame(draw);
		};
		const wake = () => {
			if (!raf) raf = requestAnimationFrame(draw);
		};

		const onEnter = () => {
			target = 0;
			wake();
		};
		const onLeave = () => {
			if (still) return;
			target = 1;
			wake();
		};
		const io = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			if (visible) wake();
		});

		io.observe(root);
		row.addEventListener("pointerenter", onEnter);
		row.addEventListener("pointerleave", onLeave);
		row.addEventListener("focusin", onEnter);
		row.addEventListener("focusout", onLeave);
		return () => {
			cancelAnimationFrame(raf);
			io.disconnect();
			row.removeEventListener("pointerenter", onEnter);
			row.removeEventListener("pointerleave", onLeave);
			row.removeEventListener("focusin", onEnter);
			row.removeEventListener("focusout", onLeave);
		};
	}, []);

	return (
		<p ref={ref} aria-hidden="true" data-tuned="0" className="tuner meta print-hide flex items-center gap-4 text-subtle">
			<svg width={WIDTH} height={MID * 2} viewBox={`0 0 ${WIDTH} ${MID * 2}`} className="shrink overflow-visible">
				<path d={`M0 ${MID} L${WIDTH} ${MID}`} fill="none" strokeWidth="1.2" strokeLinecap="round" />
			</svg>
			<span className="tabular whitespace-nowrap">
				{note} · <span data-hz>440</span> Hz
			</span>
		</p>
	);
}
