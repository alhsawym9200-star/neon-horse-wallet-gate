import { useLocation } from "@tanstack/react-router";
import battlefield from "@/assets/neon/cutouts/battlefield.webp.asset.json";

/** One persistent illustrated battlefield; CSS honors reduced motion. */
const scenes: Record<string, { mark: string; label: string }> = {
  "/": { mark: "採掘", label: "MINING" },
  "/games": { mark: "運", label: "LUCK" },
  "/tasks": { mark: "任務", label: "MISSIONS" },
  "/shop": { mark: "店", label: "STORE" },
  "/wallet": { mark: "金庫", label: "VAULT" },
  "/servers": { mark: "馬", label: "COLLECTION" },
  "/refer": { mark: "絆", label: "YOUR CREW" },
  "/profile": { mark: "侍", label: "SAMURAI" },
};

export function AmbientBackground() {
  const { pathname } = useLocation();
  const scene = scenes[pathname] ?? { mark: "馬", label: "NEON HORSE" };

  return (
    <div className="neon-ambient" aria-hidden="true">
      <img src={battlefield.url} alt="" width={720} height={1280} fetchPriority="high" className="neon-battlefield" />
      <div className="neon-ambient-mark">
        <span>{scene.mark}</span>
        <small>{scene.label}</small>
      </div>
    </div>
  );
}
