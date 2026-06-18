import { decks } from "@/data/decks";
import Link from "next/link";

export default function DecksPage() {
    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold">
                My Decks
            </h1>
            <div className="mt-6 space-y-4">
                {decks.map((deck) => {
                    const totalCards = deck.cards.reduce(
                        (total, card) => total + card.quantity,
                        0
                    );

                    return (
                        <Link
                            key={deck.id}
                            href={`/decks/${deck.id}`}
                            className="block rounded-lg border p-4 hover:bg-white/10"
                        >
                            <h2 className="text-2xl font-semibold">{deck.name}</h2>
                            <p className="mt-1">Commander: {deck.commander}</p>
                            <p className="mt-1">Total Cards: {totalCards}</p>
                        </Link>
                    );
                })}
            </div>
        </main>
    );
}