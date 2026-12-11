"use client";

import { useEffect, useRef } from "react";

/** Self-hosted hero film. Muted + inline so it autoplays on phones as well. */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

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
  }, []);

  return (
    <video
      ref={ref}
      className="hv"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster="/img/hero-fire.webp"
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
    >
      <source src="/Video/hero.mp4" type="video/mp4" />
    </video>
  );
}
