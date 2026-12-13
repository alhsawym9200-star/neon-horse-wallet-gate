/**
 * NEON HORSE cast — flat red-vector samurai art (lord, helmet, demon mask,
 * clan crest, fan) served from Lovable asset pointers.
 */
import lord from "@/assets/neon/lord.webp.asset.json";
import helmet from "@/assets/neon/helmet.webp.asset.json";
import mask from "@/assets/neon/mask.webp.asset.json";
import crest from "@/assets/neon/crest.webp.asset.json";

/** The NEIGH currency icon — the red five-lobed clan crest. */
export const FLINT_COIN = { url: crest.url, alt: "NEIGH coin — red clan crest" } as const;

export const FLINT_CHARACTERS = {
  hero: { url: lord.url, alt: "NEON HORSE lord in a kimono" },
  fox: { url: helmet.url, alt: "Samurai helmet with crescent" },
  panther: { url: mask.url, alt: "Red demon samurai mask" },
  penguin: { url: crest.url, alt: "Red clan crest" },
} as const;

export type FlintCharacterId = keyof typeof FLINT_CHARACTERS;

/** Round-robin cast for quest cards, stamps and strips. */
export const FLINT_CAST: FlintCharacterId[] = ["hero", "fox", "panther", "penguin"];
