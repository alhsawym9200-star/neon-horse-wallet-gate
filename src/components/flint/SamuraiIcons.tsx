import type { SVGProps } from "react";
import { SamuraiHorseIcon, type SamuraiHorseVariant } from "./SamuraiHorseIcon";

type Props = SVGProps<SVGSVGElement>;

/** Horse crests retain a small action glyph so controls stay recognizable. */
function crest(variant: SamuraiHorseVariant, glyph: string) {
  return function HorseActionIcon(props: Props) {
    return <svg viewBox="0 0 48 48" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true" data-samurai-icon={variant} {...props}>
      <SamuraiHorseIcon variant={variant} x="0" y="0" width="36" height="42" />
      <path d={glyph} strokeLinecap="round" strokeLinejoin="round" />
    </svg>;
  };
}

export const ArrowRight = crest("crew", "M35 34h11m-5-5 5 5-5 5");
export const ArrowLeftRight = crest("vault", "M34 29h12l-4-4m4 13H34l4 4");
export const BadgeCheck = crest("missions", "M34 33l4 5 8-12");
export const Check = BadgeCheck;
export const ShieldCheck = BadgeCheck;
export const KeyRound = crest("vault", "M36 30a4 4 0 1 0 0-8 4 4 0 0 0 0 8m2-2 8 8v5h-5");
export const Wallet = crest("vault", "M33 28h13v13H33zm5 4h8v5h-8z");
export const Banknote = Wallet;
export const Diamond = crest("collection", "M39 23l7 8-7 9-7-9z");
export const Clapperboard = crest("luck", "M33 24h13v16H33zm0 4h13m-6 4 4 3-4 3z");
export const Hourglass = crest("missions", "M33 23h13m-13 18h13M35 23v5l9 8v5m0-18v5l-9 8v5");
export const Timer = Hourglass;
export const LoaderCircle = crest("mine", "M44 26a8 8 0 1 0 2 11");
export const RotateCw = crest("mine", "M44 26a8 8 0 1 0 2 11m-2-11v8h-7");
export const RefreshCw = RotateCw;
export const History = RotateCw;
export const Star = crest("luck", "M39 23l2 6 6 1-5 4 1 7-4-4-5 4 1-7-4-4 6-1z");
export const Store = crest("store", "M33 28h13v13H33zm0 0 3-6h7l3 6");
export const Ticket = crest("luck", "M33 25h13v16H33zm6 3v2m0 3v2m0 3v1");
export const TicketCheck = Ticket;
export const Bolt = crest("mine", "M42 23l-10 12h7l-2 9 10-13h-7z");
export const Zap = Bolt;
export const Gift = crest("store", "M33 30h13v12H33zm-2-4h17v5H31zm8 0v16m0-16c-8 0-8-8-3-6zm0 0c8 0 8-8 3-6z");
export const Package = Gift;
export const Clipboard = crest("missions", "M33 25h13v18H33zm4-3h5v6h-5z");
export const Share2 = crest("crew", "M36 31l8-7m-8 9 8 8m-10-13a3 3 0 1 0 0 6 3 3 0 0 0 0-6m10-7a3 3 0 1 0 0 6 3 3 0 0 0 0-6m0 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6");
export const UsersRound = crest("crew", "M40 23a4 4 0 1 0 0 8 4 4 0 0 0 0-8m-6 20v-4a6 6 0 0 1 12 0v4");
export const X = crest("collection", "M35 28l10 12m0-12L35 40");
export const Plus = crest("store", "M40 26v16m-8-8h16");
export const Pencil = crest("missions", "M33 40l3-9 8-8 4 4-8 8z");
export const Trash2 = crest("collection", "M35 27h10l-1 15h-8zm-2-3h14m-8-3h4");
export const Send = crest("crew", "M32 29l15-8-5 23-4-10zM38 34l9-13");