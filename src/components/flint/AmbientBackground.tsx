import { useLocation } from "@tanstack/react-router";
import mine from "@/assets/neon/scenes/mine.webp.asset.json";
import luck from "@/assets/neon/scenes/luck.webp.asset.json";
import missions from "@/assets/neon/scenes/missions.webp.asset.json";
import store from "@/assets/neon/scenes/store.webp.asset.json";
import vault from "@/assets/neon/scenes/vault.webp.asset.json";
import collection from "@/assets/neon/scenes/collection.webp.asset.json";
import crew from "@/assets/neon/scenes/crew.webp.asset.json";
import profile from "@/assets/neon/scenes/profile.webp.asset.json";
import leftGuard from "@/assets/neon/scenes/guard-left.webp.asset.json";
import rightGuard from "@/assets/neon/scenes/guard-right.webp.asset.json";

const backgrounds: Record<string, string> = { "/": mine.url, "/games":luck.url, "/tasks":missions.url, "/shop":store.url, "/wallet":vault.url, "/servers":collection.url, "/refer":crew.url, "/profile":profile.url };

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
      <img src={backgrounds[pathname] ?? mine.url} alt="" width={512} height={768} fetchPriority="high" className="neon-battlefield" />
      <img src={leftGuard.url} alt="" width={768} height={1024} className="neon-gate-guard neon-gate-left" />
      <img src={rightGuard.url} alt="" width={768} height={1024} className="neon-gate-guard neon-gate-right" />
      <div className="neon-ambient-mark">
        <span>{scene.mark}</span>
        <small>{scene.label}</small>
      </div>
    </div>
  );
}
