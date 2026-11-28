"use client";

import { useEffect, useSyncExternalStore } from "react";

/** Parámetro con el que «Me interesa» abre Contacto: `/contacto/?interes=<id de la oferta>`. */
export const INTEREST_PARAM = "interes";

let current = "";
let clearTimer = 0;
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
	listeners.add(callback);
	return () => {
		listeners.delete(callback);
	};
}

// En memoria para la navegación interna (la URL aún no ha cambiado cuando Contacto se pinta) y, al cargar
// la página directamente, desde el parámetro de la dirección.
function read() {
	return current || new URLSearchParams(window.location.search).get(INTEREST_PARAM) || "";
}

export function setContactInterest(id: string) {
	window.clearTimeout(clearTimer);
	current = id;
	listeners.forEach((listener) => listener());
}

/** Id de la oferta por la que se llegó a Contacto; se olvida al salir para no reaparecer en otra visita. */
export function useContactInterest() {
	useEffect(() => {
		window.clearTimeout(clearTimer);
		return () => {
			// Diferido: en desarrollo React desmonta y vuelve a montar al instante, y eso no es salir de la página
			clearTimer = window.setTimeout(() => setContactInterest(""), 0);
		};
	}, []);
	return useSyncExternalStore(subscribe, read, () => "");
}
