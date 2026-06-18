"use client";

import { useState } from "react";
import type { SrcyfallCard } from "@/lib/scryfall";

type Props = {
    name: string;
    quantity: number;
};

export default function CardHoverPreview({
    name,
    quantity
}: Props) {
    const [card, setCard] = useState<SrcyfallCard | null>(null);
    const [isHovered, setIsHovered] = useState(false);

    async function loadCard() {
        setIsHovered(true);
        if (card) return; // Already loaded

        const response = await fetch(
            `/api/scryfall/card?name=${encodeURIComponent(name)}`
        );

        if (!response.ok) return;

        const data = await response.json();
        setCard(data);
    }

    return (
        <li
            className="relative w-fit"
            onMouseEnter={loadCard}
            onMouseLeave={() => setIsHovered(false)}
        >
            <span className="cursor-pointer underline offset-2 hover:underline">
                {quantity}x {name}
            </span>
            
            {isHovered && card?.image_uris?.normal && (
                <div className="absolute left-full top-0 z-50 ml-4 w-64">
                    <img
                        src={card.image_uris.normal}
                        alt={card.name}
                        className="rounded-xl shadow-xl"
                    />
                </div>
            )}
        </li>
    );
}