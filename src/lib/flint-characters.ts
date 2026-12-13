/**
 * NEON HORSE cast — flat jade-vector samurai art (lord, helmet, demon mask,
 * clan crest, fan) served from Lovable asset pointers.
 */
import lord from "@/assets/neon/lord-jade.webp.asset.json";
import helmet from "@/assets/neon/helmet-jade.webp.asset.json";
import mask from "@/assets/neon/mask-jade.webp.asset.json";
import crest from "@/assets/neon/crest-jade.webp.asset.json";

/** The NEIGH currency icon — the jade five-lobed clan crest. */
export const FLINT_COIN = { url: crest.url, alt: "NEIGH coin — jade clan crest" } as const;

export const FLINT_CHARACTERS = {
  hero: { url: lord.url, alt: "NEON HORSE lord in a kimono" },
  fox: { url: helmet.url, alt: "Samurai helmet with crescent" },
  panther: { url: mask.url, alt: "Jade demon samurai mask" },
  penguin: { url: crest.url, alt: "Jade clan crest" },
} as const;

export type FlintCharacterId = keyof typeof FLINT_CHARACTERS;

/** Round-robin cast for quest cards, stamps and strips. */
export const FLINT_CAST: FlintCharacterId[] = ["hero", "fox", "panther", "penguin"];
