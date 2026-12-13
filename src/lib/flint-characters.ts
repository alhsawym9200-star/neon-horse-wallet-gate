/**
 * Shared original samurai-horse warriors served from immutable asset pointers.
 */
import glacial from "@/assets/neon/cutouts/glacial.webp.asset.json";
import solar from "@/assets/neon/cutouts/solar.webp.asset.json";
import storm from "@/assets/neon/cutouts/storm.webp.asset.json";
import shadow from "@/assets/neon/cutouts/shadow.webp.asset.json";
import coin from "@/assets/neon/cutouts/coin.webp.asset.json";
import lunar from "@/assets/neon/cutouts/lunar.webp.asset.json";
import phoenix from "@/assets/neon/cutouts/phoenix.webp.asset.json";
import crystal from "@/assets/neon/cutouts/crystal.webp.asset.json";
import eclipse from "@/assets/neon/cutouts/eclipse.webp.asset.json";
import imperial from "@/assets/neon/cutouts/imperial.webp.asset.json";

/** Shared silver-gold samurai horse currency mark. */
export const FLINT_COIN = { url: coin.url, alt: "NEIGH coin — Samurai Horse" } as const;

export const FLINT_CHARACTERS = {
  hero: { url: glacial.url, alt: "Glacial Samurai Horse", name: "GLACIAL SHOGUN", element: "ICE / SKY", tone: "sky" },
  fox: { url: solar.url, alt: "Solar Samurai Horse", name: "SOLAR SHOGUN", element: "FIRE / GOLD", tone: "gold" },
  panther: { url: storm.url, alt: "Storm Samurai Horse", name: "STORM SHOGUN", element: "THUNDER / VIOLET", tone: "violet" },
  penguin: { url: shadow.url, alt: "Shadow Samurai Horse", name: "SHADOW SHOGUN", element: "SHADOW / JADE", tone: "jade" },
  lunar: { url: lunar.url, alt: "Lunar Samurai Horse", name: "LUNAR GUARDIAN", element: "MOON / SILVER", tone: "sky" },
  phoenix: { url: phoenix.url, alt: "Phoenix Samurai Horse", name: "PHOENIX KNIGHT", element: "EMBER / GOLD", tone: "gold" },
  crystal: { url: crystal.url, alt: "Crystal Samurai Horse", name: "CRYSTAL RONIN", element: "CRYSTAL / BLUE", tone: "sky" },
  eclipse: { url: eclipse.url, alt: "Eclipse Samurai Horse", name: "ECLIPSE LORD", element: "COSMIC / VIOLET", tone: "violet" },
  imperial: { url: imperial.url, alt: "Imperial Samurai Horse", name: "IMPERIAL SHOGUN", element: "IVORY / GOLD", tone: "gold" },
} as const;

export type FlintCharacterId = keyof typeof FLINT_CHARACTERS;

/** Round-robin cast for quest cards, stamps and strips. */
export const FLINT_CAST: FlintCharacterId[] = ["hero", "fox", "panther", "penguin", "lunar", "phoenix", "crystal", "eclipse", "imperial"];
