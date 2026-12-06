type Props = {
	word: string;
	tone: "a" | "v";
};

/** La inicial en el color de su letra del monograma (A cian, V ámbar), como en el favicon. */
export function BrandInitial({ word, tone }: Props) {
	return (
		<>
			<span className={tone === "a" ? "brand-a" : "brand-v"}>{word.charAt(0)}</span>
			{word.slice(1)}
		</>
	);
}
