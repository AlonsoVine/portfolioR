"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE_OUT_EXPO, cn } from "@/lib/utils";
import { Portal } from "../shared/Portal";
import { ScrambleText } from "../shared/ScrambleText";

type Option = { id: string; label: string };

type Props = {
	/** Prefijo único de los subrayados animados. */
	name: string;
	label: string;
	options: Option[];
	value: string;
	/** `pinned`: la elección viene de la barra fija, con la cabecera de la página ya fuera de pantalla. */
	onSelect: (id: string, pinned: boolean) => void;
	/** Pestañas reales (cambian el contenido) o enlaces de salto dentro de la página. */
	tabs?: { controls: string };
	pageIndex: string;
	pageLabel: string;
};

/**
 * Selector de grupo junto al titular de la ruta. Cuando el titular sale de pantalla, el mismo selector
 * reaparece en una barra fija bajo la cabecera, así queda a mano en móvil y tablet, donde no hay índice lateral.
 */
export function GroupSwitch({ name, label, options, value, onSelect, tabs, pageIndex, pageLabel }: Props) {
	const ref = useRef<HTMLDivElement>(null);
	const [pinned, setPinned] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(
			([entry]) => setPinned(!entry.isIntersecting && entry.boundingClientRect.top < 120),
			{ rootMargin: "-57px 0px 0px 0px" },
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);

	const list = (where: "inline" | "bar") => (
		<div role={tabs ? "tablist" : "group"} aria-label={label} className="flex items-center gap-6">
			{options.map((option) => {
				const on = option.id === value;
				return (
					<button
						key={option.id}
						type="button"
						role={tabs ? "tab" : undefined}
						aria-selected={tabs ? on : undefined}
						aria-controls={tabs?.controls}
						aria-current={!tabs && on ? "true" : undefined}
						onClick={() => onSelect(option.id, where === "bar")}
						className={cn(
							"relative min-h-11 whitespace-nowrap text-[0.95rem]",
							where === "inline" ? "sm:text-[1.0625rem]" : "",
							// Junto al titular basta un filete ámbar; el descifrado se reserva para las barras de navegación
							where === "inline" && !on ? "switch-fill" : "",
							on ? "text-ink" : "text-muted hover:text-ink",
						)}
					>
						{where === "bar" ? <ScrambleText text={option.label} trigger="hover" duration={420} /> : option.label}
						{on ? (
							<motion.span
								layoutId={`${name}-${where}`}
								aria-hidden="true"
								className="absolute inset-x-0 bottom-1.5 h-px bg-signal"
								transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
							/>
						) : null}
					</button>
				);
			})}
		</div>
	);

	return (
		<>
			<div ref={ref} className="print-hide shrink-0">
				{list("inline")}
			</div>
			{/* Fuera de `main`: su animación de entrada dejaría la barra sin anclar a la ventana */}
			<Portal>
				<div className={cn("subnav print:hidden", pinned && "is-on")} inert={!pinned}>
					<div className="page flex h-11 items-center justify-between gap-6">
						<p className="meta flex items-baseline gap-3 text-subtle">
							<span className="tabular text-mark">{pageIndex}</span>
							<span className="hidden sm:inline">{pageLabel}</span>
						</p>
						{list("bar")}
					</div>
				</div>
			</Portal>
		</>
	);
}
