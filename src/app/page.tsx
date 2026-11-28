import { Hero } from "@/components/sections/Hero";
import { HomeDoors } from "@/components/sections/HomeDoors";
import { LegacyAnchors } from "@/components/shared/LegacyAnchors";
import { NextStop } from "@/components/ui/NextStop";
import { ROUTES } from "@/data/portfolio";

export default function Home() {
	return (
		<>
			<LegacyAnchors />
			<Hero />
			<HomeDoors />
			<NextStop to={ROUTES.offer} />
		</>
	);
}
