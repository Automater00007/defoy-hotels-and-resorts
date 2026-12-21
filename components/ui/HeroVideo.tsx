"use client";

import { useEffect, useRef, useState } from "react";

/* Hero film options. Pick one with ?video=web | webm | master (default: hero). */
const VIDEOS = {
  hero: "/Video/hero.mp4",
  web: "/hero-final-web.mp4",
  webm: "/hero-final.webm",
  master: "/hero-final-master.mp4",
} as const;

type VideoKey = keyof typeof VIDEOS;

/** Self-hosted hero film. Muted + inline so it autoplays on phones as well. */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<string>(VIDEOS.hero);

  useEffect(() => {
    const choice = new URLSearchParams(window.location.search).get("video");
    if (choice && choice in VIDEOS) setSource(VIDEOS[choice as VideoKey]);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.load();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }

    const play = () => {
      const attempt = video.play();
      if (attempt) void attempt.catch(() => {});
    };
    play();

    // Some mobile browsers block autoplay until the first interaction.
    const retry = () => {
      if (document.visibilityState === "visible") play();
    };
    document.addEventListener("visibilitychange", retry);
    window.addEventListener("touchstart", retry, { passive: true });
    window.addEventListener("click", retry);

    return () => {
      document.removeEventListener("visibilitychange", retry);
      window.removeEventListener("touchstart", retry);
      window.removeEventListener("click", retry);
      video.pause();
    };
  }, [source]);

  const poster = source === VIDEOS.hero ? "/img/hero-fire.webp" : "/hero-final-poster.jpg";

  return (
    <video
      ref={ref}
      className="hv"
      src={source}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={poster}
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
    />
  );
}
