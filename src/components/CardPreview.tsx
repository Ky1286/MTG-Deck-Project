import { getCard } from "@/lib/scryfall";

type Props = {
    name: string;
    quantity: number;
};

export default async function CardPreview({ 
    name,
    quantity
}: Props) {
    const card = await getCard(name);

    return (
        <div className="flex items-center gap-4 border rounded-lg p-2">
            {card.image_uris?.small && (
                <img
                    src={card.image_uris.small}
                    alt={card.name}
                    className="rounded"
                />
            )}
            <div>
                <p className="font-semibold">
                    {quantity}x {card.name}
                </p>
                <p className="text-sm opacity-70">
                    {card.type_line}
                </p>
            </div>
        </div>
    );
}