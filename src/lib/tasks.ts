export interface GramTask {
  id: string;
  title: string;
  handle: string;
  url: string;
  kind: "channel" | "group" | "app";
}

export const TASKS: GramTask[] = [
 {id:"join-neon-horse-community",title:"Join Neon Horse community",handle:"@NeonHorseClub",url:"https://t.me/NeonHorseClub",kind:"channel"},
 {id:"open-stonemine",title:"StoneMine",handle:"@StoneMineAppBot",url:"https://t.me/StoneMineAppBot",kind:"app"},
 {id:"open-stallionbet",title:"StallionBet",handle:"@StallionBetBot",url:"https://t.me/StallionBetBot",kind:"app"},
 {id:"open-golden-stallion",title:"Golden Stallion",handle:"@NeonStallionBot",url:"https://t.me/NeonStallionBot",kind:"app"},
 {id:"open-silver-stallion",title:"Silver Stallion",handle:"@SilverStallionBot",url:"https://t.me/SilverStallionBot",kind:"app"},
 {id:"open-iron-orbit",title:"Iron Orbit",handle:"@IronStallionBot",url:"https://t.me/IronStallionBot",kind:"app"},
 {id:"open-oddsx-arena",title:"OddsX Arena",handle:"@OddsX_ArenaBot",url:"https://t.me/OddsX_ArenaBot",kind:"app"},
];
