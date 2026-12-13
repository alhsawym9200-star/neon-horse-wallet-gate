import { useState } from "react";
import { useHydrated } from "@tanstack/react-router";
import { SamuraiHorseIcon } from "./SamuraiHorseIcon";

/** Local artwork preview never calls a reward endpoint or changes balances. */
export function ChestArtwork({ src, name, opening = false }: { src: string; name: string; opening?: boolean }) {
  const [preview, setPreview] = useState(false);
  const hydrated = useHydrated();
  return <div className="samurai-chest" data-open={opening || preview}>
    <div className="samurai-chest-parts">
      <span className="samurai-chest-light" />
      <img src={src} alt={`${name} art`} width={512} height={512} loading="lazy" className="samurai-chest-base" />
      <img src={src} alt="" aria-hidden="true" width={512} height={512} loading="lazy" className="samurai-chest-lid" />
      <SamuraiHorseIcon variant="collection" className="samurai-chest-spirit" />
    </div>
    <button type="button" className="samurai-chest-preview" aria-label={`Preview ${name} opening`} aria-expanded={preview} onClick={() => setPreview(!preview)} disabled={opening || !hydrated}>
      {preview ? "Close preview" : "Preview opening"}
    </button>
    {preview && <small className="samurai-chest-note">Artwork preview · no reward</small>}
  </div>;
}