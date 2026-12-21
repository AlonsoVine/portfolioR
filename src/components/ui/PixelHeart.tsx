import type { CSSProperties } from "react";

/** El dibujo de partida de la CPU de juguete de «Del electrón al píxel», fila a fila como bytes. */
const HEART = [0x00, 0x66, 0xff, 0xff, 0x7e, 0x3c, 0x18, 0x00];

/** Pantalla de 8 × 8 junto al título: en reposo espera con el cursor; al señalar la fila ejecuta el corazón píxel a píxel. */
export function PixelHeart() {
	return (
		<svg aria-hidden="true" viewBox="-0.85 -0.85 9.7 9.7" className="pixel-heart ml-[0.28em] inline-block h-[0.82em] w-[0.82em] align-[-0.02em]">
			<rect x="-0.7" y="-0.7" width="9.4" height="9.4" rx="1.1" className="pixel-heart-case" />
			<g className="pixel-heart-art">
				{HEART.flatMap((row, r) =>
					Array.from({ length: 8 }, (_, c) => {
						const on = (row >> (7 - c)) & 1;
						return (
							<rect
								key={`${r}-${c}`}
								x={c + 0.1}
								y={r + 0.1}
								width="0.8"
								height="0.8"
								rx="0.16"
								className="pixel-heart-px"
								data-on={on ? "" : undefined}
								style={{ "--i": r * 8 + c } as CSSProperties}
							/>
						);
					}),
				)}
			</g>
			<rect x="0.1" y="0.1" width="0.8" height="0.8" rx="0.16" className="pixel-heart-cursor" />
		</svg>
	);
}
