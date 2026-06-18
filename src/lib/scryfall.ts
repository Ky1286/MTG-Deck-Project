export type SrcyfallCard = {
    id: string;
    name: string;
    mana_cost?: string;
    type_line: string;
    oracle_text?: string;
    image_uris?: {
        small: string;
        normal: string;
        large: string;
    };
};

export async function getCard(cardName: string): Promise<SrcyfallCard> {
    const encodedName = encodeURIComponent(cardName);
    const response = await fetch(
        `https://api.scryfall.com/cards/named?fuzzy=${encodedName}`,
        {
            headers: {
                Accept: "application/json",
                "User-Agent": "MTG Deckbuilder/0.1",
             },
             next: { 
                revalidate: 60 * 60 * 24,  // Cache for 24 hours
            },
        }
    );

    if (!response.ok) {
        throw new Error(`Failed to fetch card: ${response.statusText}`);
    }

    return response.json();
}