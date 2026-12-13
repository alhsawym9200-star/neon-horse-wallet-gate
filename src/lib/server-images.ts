/**
 * The 9 samurai-horse collectible posters — real bundled files, not remote pointers.
 * Order matches SERVERS in mining.ts: index 0 = Royal Horse … 8 = Prism Horse.
 */
import royal from "@/assets/neon/collection/horse-royal.webp";
import cool from "@/assets/neon/collection/horse-cool.webp";
import dj from "@/assets/neon/collection/horse-dj.webp";
import astro from "@/assets/neon/collection/horse-astro.webp";
import blossom from "@/assets/neon/collection/horse-blossom.webp";
import pirate from "@/assets/neon/collection/horse-pirate.webp";
import wizard from "@/assets/neon/collection/horse-wizard.webp";
import cyber from "@/assets/neon/collection/horse-cyber.webp";
import prism from "@/assets/neon/collection/horse-prism.webp";

export const serverImages = [royal, cool, dj, astro, blossom, pirate, wizard, cyber, prism].map(
  (url) => ({ url }),
);
