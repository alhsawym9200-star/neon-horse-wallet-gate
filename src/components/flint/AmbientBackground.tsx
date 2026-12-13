import { useEffect, useRef } from "react";
import { useLocation } from "@tanstack/react-router";
import ambientVideo from "@/assets/neon/ambient/neon-ambient-jade.mp4.asset.json";
import ambientPoster from "@/assets/neon/ambient/neon-ambient-poster-jade.jpg.asset.json";

/** One persistent, muted background loop. Pauses off-screen and for reduced motion. */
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const { pathname } = useLocation();
  const scene = scenes[pathname] ?? { mark: "馬", label: "NEON HORSE" };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (motion.matches || document.hidden) {
        video.pause();
        return;
      }
      void video.play().catch(() => {
        // The poster remains visible if a Telegram WebView blocks autoplay.
      });
    };
    syncPlayback();
    motion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      motion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, []);

  return (
    <div className="neon-ambient" aria-hidden="true">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={ambientPoster.url}
        tabIndex={-1}
        disablePictureInPicture
      >
        <source src={ambientVideo.url} type="video/mp4" />
      </video>
      <div className="neon-aurora"><i /><i /><i /><i /></div>
      <div className="neon-ambient-mark">
        <span>{scene.mark}</span>
        <small>{scene.label}</small>
      </div>
    </div>
  );
}
