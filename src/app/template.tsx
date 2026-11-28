/** Se vuelve a montar en cada cambio de ruta: el contenido entra y un barrido cian-ámbar cruza bajo la cabecera. */
export default function Template({ children }: { children: React.ReactNode }) {
	return (
		<>
			<div aria-hidden="true" className="route-sweep print:hidden" />
			<main id="main-content" tabIndex={-1} className="route-in outline-none">
				{children}
			</main>
		</>
	);
}
