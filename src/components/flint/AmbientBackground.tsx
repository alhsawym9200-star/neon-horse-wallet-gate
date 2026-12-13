import { useEffect, useRef } from "react";
import ambientVideo from "@/assets/neon/ambient/neon-ambient.mp4.asset.json";
import ambientPoster from "@/assets/neon/ambient/neon-ambient-poster.jpg.asset.json";

/** One persistent, muted background loop. Pauses off-screen and for reduced motion. */
export function AmbientBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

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
    </div>
  );
}
