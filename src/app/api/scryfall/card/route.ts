import { NextResponse } from "next/server";
import { getCard } from "@/lib/scryfall";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const name = searchParams.get("name");

    if (!name) {
        return NextResponse.json(
            { error: "Missing 'name' query parameter" },
            { status: 400 }
        );
    }

    try {
        const card = await getCard(name);
        return NextResponse.json(card);
    } catch {
        return NextResponse.json(
            { error: `Card not found: ${name}` },
            { status: 404 }
        );
    }
}