"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback } from "react";
import { ROUTES } from "@/data/portfolio";
import { requestCvPrint } from "./siteActions";

const trim = (path: string) => path.replace(/\/+$/, "");

/** Imprime el CV desde cualquier ruta: el CV es «Sobre mí», así que fuera de ella se navega allí y `CvPrintHeader` imprime al montarse. */
export function usePrintCv() {
	const router = useRouter();
	const pathname = usePathname();

	return useCallback(() => {
		if (trim(pathname) === trim(ROUTES.about)) {
			window.print();
			return;
		}
		requestCvPrint();
		router.push(ROUTES.about);
	}, [pathname, router]);
}
