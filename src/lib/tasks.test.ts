import { expect,it } from "vitest";
import { TASKS } from "./tasks";
it("keeps only NeonHorseClub and the six requested separate bot missions",()=>{
 expect(TASKS.filter(t=>t.kind!=="app").map(t=>t.url)).toEqual(["https://t.me/NeonHorseClub"]);
 expect(TASKS.filter(t=>t.kind==="app").map(t=>t.url)).toEqual(["https://t.me/StoneMineAppBot","https://t.me/StallionBetBot","https://t.me/NeonStallionBot","https://t.me/SilverStallionBot","https://t.me/IronStallionBot","https://t.me/OddsX_ArenaBot"]);
 expect(new Set(TASKS.map(t=>t.id)).size).toBe(7);
});
