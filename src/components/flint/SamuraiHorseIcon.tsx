import type { SVGProps } from "react";

export type SamuraiHorseVariant =
  | "luck"
  | "missions"
  | "mine"
  | "store"
  | "vault"
  | "collection"
  | "crew";

type Props = SVGProps<SVGSVGElement> & {
  variant?: SamuraiHorseVariant;
};

/** Angular horse-head and kabuto helmet, drawn in the current semantic color. */
export function SamuraiHorseIcon({ variant = "collection", ...props }: Props) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      data-variant={variant}
      {...props}
    >
      <path d="M6 5c7 1 12 5 15 12M42 5c-7 1-12 5-15 12" />
      <path d="M9 7l8 2-5 5M39 7l-8 2 5 5" />
      <path d="M20 12l4-5 4 5-4 4z" />
      <path d="M15 19l2-9 6 5 5-5 5 9 3 10-4 11-8 4-8-4-4-11z" />
      <path d="M17 10l1 9-5-3zM28 10l1 9 5-4z" />
      <path d="M23 15v27M14 23l9 4 11-4M16 32l7 3 9-3" />
      <path d="M16 23l5 1-4 3zM31 23l-5 1 4 3z" fill="currentColor" stroke="none" />
      <path d="M19 36h9l-4 5z" />
      {variant === "luck" && <g strokeWidth="2.4"><path d="M2 17l6-6 6 6-6 6zM36 31l5-5 5 5-5 5z" /><path d="M5 17h6M39 31h4" /></g>}
      {variant === "missions" && <g strokeWidth="2.3"><path d="M2 12h11v25H6l-4-4zM35 11h11v25h-7l-4-4z" /><path d="M5 18h5M5 23h5M38 17h5M38 22h5M38 27h5" /></g>}
      {variant === "mine" && <g strokeWidth="3"><path d="M2 42L20 24M1 25l14 14M31 4l15 15M30 19L46 3" /></g>}
      {variant === "store" && <g strokeWidth="2.4"><path d="M1 13h14l-2 8H3zM33 13h14l-2 8h-10z" /><path d="M2 13l3-7h8l2 7M34 13l3-7h8l2 7M2 39h13M33 39h13" /></g>}
      {variant === "vault" && <g strokeWidth="2.2"><path d="M24 1L44 8v13c0 12-7 20-20 26C11 41 4 33 4 21V8z" /><path d="M18 33h12v8H18zM21 33v-3h6v3" /></g>}
      {variant === "collection" && <path d="M12 20l-5 4 5 3-5 4 7 3M35 18l6 4-5 4 5 4-6 3" />}
      {variant === "crew" && <path d="M4 15l3-4 3 4-3 5zM38 15l3-4 3 4-3 5zM4 38h8M36 38h8" />}
    </svg>
  );
}
