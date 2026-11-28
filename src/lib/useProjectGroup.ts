"use client";

import { useSyncExternalStore } from "react";

export type ProjectGroupId = "personal" | "professional";

/** La pestaña de Proyectos vive en el hash: se puede enlazar (`/proyectos/#profesionales`) y sobrevive a recargar. */
export const GROUP_HASH: Record<ProjectGroupId, string> = { personal: "personales", professional: "profesionales" };

const CHANGE_EVENT = "portfolio-project-group";

function read(): ProjectGroupId {
	return window.location.hash === `#${GROUP_HASH.professional}` ? "professional" : "personal";
}

function subscribe(callback: () => void) {
	window.addEventListener("hashchange", callback);
	window.addEventListener(CHANGE_EVENT, callback);
	return () => {
		window.removeEventListener("hashchange", callback);
		window.removeEventListener(CHANGE_EVENT, callback);
	};
}

export function useProjectGroup(): ProjectGroupId {
	return useSyncExternalStore<ProjectGroupId>(subscribe, read, () => "personal");
}

export function setProjectGroup(group: ProjectGroupId) {
	history.replaceState(null, "", `#${GROUP_HASH[group]}`);
	window.dispatchEvent(new Event(CHANGE_EVENT));
}

export const projectAnchor = (group: ProjectGroupId, i: number) => `project-${group}-${i + 1}`;
