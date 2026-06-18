import { getCard } from "@/lib/scryfall";

export default async function TestPage() {
  const card = await getCard("Sol Ring");

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">{card.name}</h1>
      <p className="mt-2">{card.type_line}</p>
      <p className="mt-2">{card.mana_cost}</p>
      <p className="mt-4 max-w-xl whitespace-pre-line">
        {card.oracle_text}
      </p>

      {card.image_uris?.normal && (
        <img
          src={card.image_uris.normal}
          alt={card.name}
          className="mt-6 w-64 rounded-lg"
        />
      )}
    </main>
  );
}