/**
 * Shared original samurai-horse warriors served from immutable asset pointers.
 */
import glacial from "@/assets/neon/warriors/glacial-shogun.webp.asset.json";
import solar from "@/assets/neon/warriors/solar-shogun.webp.asset.json";
import storm from "@/assets/neon/warriors/storm-shogun.webp.asset.json";
import shadow from "@/assets/neon/warriors/shadow-shogun.webp.asset.json";
import crest from "@/assets/neon/crest-jade.webp.asset.json";

/** The NEIGH currency icon — the jade five-lobed clan crest. */
export const FLINT_COIN = { url: crest.url, alt: "NEIGH coin — jade clan crest" } as const;

export const FLINT_CHARACTERS = {
  hero: { url: glacial.url, alt: "Glacial Samurai Horse", name: "GLACIAL SHOGUN", element: "ICE / SKY", tone: "sky" },
  fox: { url: solar.url, alt: "Solar Samurai Horse", name: "SOLAR SHOGUN", element: "FIRE / GOLD", tone: "gold" },
  panther: { url: storm.url, alt: "Storm Samurai Horse", name: "STORM SHOGUN", element: "THUNDER / VIOLET", tone: "violet" },
  penguin: { url: shadow.url, alt: "Shadow Samurai Horse", name: "SHADOW SHOGUN", element: "SHADOW / JADE", tone: "jade" },
} as const;

export type FlintCharacterId = keyof typeof FLINT_CHARACTERS;

/** Round-robin cast for quest cards, stamps and strips. */
export const FLINT_CAST: FlintCharacterId[] = ["hero", "fox", "panther", "penguin"];
