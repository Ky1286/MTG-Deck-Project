export type CardCategory =
  | "Commander"
  | "Creature"
  | "Artifact"
  | "Instant"
  | "Sorcery"
  | "Enchantment"
  | "Planeswalker"
  | "Land";

export type DeckCard = {
  name: string;
  quantity: number;
  category: CardCategory;
};

export type Deck = {
  id: string;
  name: string;
  commander?: string;
  cards: DeckCard[];
};

export const decks: Deck[] = [
  {
    id: "miku-blink",
    name: "Miku Blink",
    commander: "Miku, Queen Electric",
    cards: [
      { quantity: 1, name: "Access Tunnel", category: "Land" },
      { quantity: 1, name: "Aether Channeler", category: "Creature" },
      { quantity: 1, name: "Altar of the Brood", category: "Artifact" },
      { quantity: 1, name: "Angel of Invention", category: "Creature" },
      { quantity: 1, name: "Angelic Aberration", category: "Creature" },
      { quantity: 1, name: "Approach of the Second Sun", category: "Sorcery" },
      { quantity: 1, name: "Arcane Signet", category: "Artifact" },
      { quantity: 1, name: "Archaeomancer's Map", category: "Artifact" },
      { quantity: 1, name: "Arcum's Astrolabe", category: "Artifact" },
      { quantity: 1, name: "Azorius Signet", category: "Artifact" },
      { quantity: 1, name: "Basalt Monolith", category: "Artifact" },
      { quantity: 1, name: "Charming Prince", category: "Creature" },
      { quantity: 1, name: "Cloud of Faeries", category: "Creature" },
      { quantity: 1, name: "Cloudblazer", category: "Creature" },
      { quantity: 1, name: "Cloudshift", category: "Instant" },
      { quantity: 1, name: "Command Tower", category: "Land" },
      { quantity: 1, name: "Counterspell", category: "Instant" },
      { quantity: 1, name: "Crashing Drawbridge", category: "Artifact" },
      { quantity: 1, name: "Dark Depths", category: "Land" },
      { quantity: 1, name: "Deadeye Navigator", category: "Creature" },
      { quantity: 1, name: "Dovin's Veto", category: "Instant" },
      { quantity: 1, name: "Elspeth, Storm Slayer", category: "Planeswalker" },
      { quantity: 1, name: "Evangel of Heliod", category: "Creature" },
      { quantity: 1, name: "Farewell", category: "Sorcery" },
      { quantity: 1, name: "Felidar Guardian", category: "Creature" },
      { quantity: 1, name: "Flickerwisp", category: "Creature" },
      { quantity: 1, name: "Geist-Honored Monk", category: "Creature" },
      { quantity: 1, name: "Glacial Floodplain", category: "Land" },
      { quantity: 1, name: "Ichor Wellspring", category: "Artifact" },
      { quantity: 1, name: "Kor Cartographer", category: "Creature" },
      { quantity: 1, name: "Mace of the Valiant", category: "Artifact" },
      { quantity: 1, name: "Marit Lage's Slumber", category: "Enchantment" },
      { quantity: 1, name: "Miku, Divine Diva", category: "Planeswalker" },
      { quantity: 1, name: "Mulldrifter", category: "Creature" },
      { quantity: 1, name: "Negate", category: "Instant" },
      { quantity: 1, name: "Oath of Gideon", category: "Enchantment" },
      { quantity: 1, name: "Omen of the Sun", category: "Enchantment" },
      { quantity: 1, name: "Panharmonicon", category: "Artifact" },
      { quantity: 1, name: "Peregrine Drake", category: "Creature" },
      { quantity: 1, name: "Prairie Stream", category: "Land" },
      { quantity: 1, name: "Prophetic Prism", category: "Artifact" },
      { quantity: 1, name: "Reality Acid", category: "Enchantment" },
      { quantity: 1, name: "Recruiter of the Guard", category: "Creature" },
      { quantity: 1, name: "Reflector Mage", category: "Creature" },
      { quantity: 1, name: "Reliquary Tower", category: "Land" },
      { quantity: 1, name: "Restoration Angel", category: "Creature" },
      { quantity: 1, name: "Reverent Hoplite", category: "Creature" },
      { quantity: 1, name: "Rogue's Passage", category: "Land" },
      { quantity: 1, name: "Scrying Sheets", category: "Land" },
      { quantity: 1, name: "Shelter", category: "Instant" },
      { quantity: 14, name: "Snow-Covered Island", category: "Land" },
      { quantity: 15, name: "Snow-Covered Plains", category: "Land" },
      { quantity: 1, name: "Sol Ring", category: "Artifact" },
      { quantity: 1, name: "Solemn Simulacrum", category: "Artifact" },
      { quantity: 1, name: "Soulherder", category: "Creature" },
      { quantity: 1, name: "Springjack Shepherd", category: "Creature" },
      { quantity: 1, name: "Steel of the Godhead", category: "Enchantment" },
      { quantity: 1, name: "Storm of Souls", category: "Sorcery" },
      { quantity: 1, name: "Strionic Resonator", category: "Artifact" },
      { quantity: 1, name: "Swan Song", category: "Instant" },
      { quantity: 1, name: "Swords to Plowshares", category: "Instant" },
      { quantity: 1, name: "Tataru Taru", category: "Creature" },
      { quantity: 1, name: "Teleportation Circle", category: "Enchantment" },
      { quantity: 1, name: "Thespian's Stage", category: "Land" },
      { quantity: 1, name: "Thought Vessel", category: "Artifact" },
      { quantity: 1, name: "Tribute Mage", category: "Creature" },
      { quantity: 1, name: "Venser, Shaper Savant", category: "Creature" },
      { quantity: 1, name: "Venser, the Sojourner", category: "Planeswalker" },
      { quantity: 1, name: "Wall of Omens", category: "Creature" },
      { quantity: 1, name: "Whirler Rogue", category: "Creature" },
      { quantity: 1, name: "Whispersilk Cloak", category: "Artifact" },
      { quantity: 1, name: "Yorion, Sky Nomad", category: "Creature" },
    ],
  },
];