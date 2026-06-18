import { decks } from "@/data/decks";
import Link from "next/link";
import CardHoverPreview from "@/components/CardHoverPreview";

export default async function DeckPage({
    params,
}: {
    params: Promise<{ deckId: string }>;
}) {
    const { deckId } = await params;

    const deck = decks.find((d) => d.id === deckId);

    if (!deck) {
        return (
            <main className="p-8">
                <h1 className="text-3xl font-bold">Deck not found</h1>
                    <Link href="/decks" className="mt-4 inline-block underline">
                        Back to decks
                    </Link>
            </main>
        );
    }

    const totalCards = deck.cards.reduce(
        (total, card) => total + card.quantity,
        0
    );

    const landCount = deck.cards
        .filter((card) =>
            card.name.includes("Island") ||
            card.name.includes("Plains") ||
            card.name === "Command Tower" ||
            card.name === "Dark Depths" ||
            card.name === "Glacial Floodplain" ||
            card.name === "Prairie Stream" ||
            card.name === "Reliquary Tower" ||
            card.name === "Rogue's Passage" ||
            card.name === "Scrying Sheets" ||
            card.name === "Thespian's Stage"
        )
        .reduce((total, card) => total + card.quantity, 0);

    const nonLandCount = totalCards - landCount;
    const uniqueCards = deck.cards.length;

    const categories = [
        "Creature",
        "Artifact",
        "Instant",
        "Sorcery",
        "Enchantment",
        "Planeswalker",
        "Land",
    ] as const;

    return (
        <main className="p-8">
            <Link href="/decks" className="underline">
                ← Back to decks
            </Link>

            <h1 className="mt-6 text-4xl font-bold">{deck.name}</h1>
            <p className="mt-2 ">Commander: {deck.commander}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-4">
                <div className="rounded-lg border p-4">
                    <p className="text-sm opacity-70">Total Cards</p>
                    <p className="text-2xl font-bold">{totalCards}</p>
                </div>

                <div className="rounded-lg border p-4">
                    <p className="text-sm opacity-70">Unique Cards</p>
                    <p className="text-2xl font-bold">{uniqueCards}</p>
                </div>

                <div className="rounded-lg border p-4">
                    <p className="text-sm opacity-70">Lands</p>
                    <p className="text-2xl font-bold">{landCount}</p>
                </div>

                <div className="rounded-lg border p-4">
                    <p className="text-sm opacity-70">Nonlands</p>
                    <p className="text-2xl font-bold">{nonLandCount}</p>
                </div>
            </div>

            <div className="mt-8 space y-8">
                {categories.map((category) => {
                    const cardsInCategory = deck.cards.filter(
                        card => card.category === category
                    );
                    if (cardsInCategory.length === 0) return null;

                    const categoryCount = cardsInCategory.reduce(
                        (total, card) => total + card.quantity,
                        0
                    );

                    return (
                        <section key={category}>
                            <h2 className="text-2xl font-bold">
                                {category} ({categoryCount})
                            </h2>
                            
                            <ul className="mt-3 list-disc pl-6">
                                {cardsInCategory.map((card) => (
                                    <CardHoverPreview
                                        key={card.name}
                                        name={card.name}
                                        quantity={card.quantity}
                                    />
                                ))}
                            </ul>
                        </section>
                    );
                })}
            </div>
        </main>
    );
}