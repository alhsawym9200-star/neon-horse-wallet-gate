/**
 * Nine transparent armored horse visuals. Stable order keeps collectible IDs unchanged.
 * Order matches SERVERS in mining.ts: index 0 = Royal Horse … 8 = Prism Horse.
 */
import { FLINT_CAST, FLINT_CHARACTERS } from "./flint-characters";

export const serverImages = FLINT_CAST.map(id => ({ url: FLINT_CHARACTERS[id].url }));
