"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { TransitionContext } from "@/components/ui/TransitionContext";

type LenisLike = {
  scrollTo: (
    target: number,
    options?: { duration?: number; force?: boolean; immediate?: boolean },
  ) => void;
};

const lenis = () =>
  (window as unknown as { __defoyLenis?: LenisLike | null }).__defoyLenis ?? null;

/** Page controls: Back on interior pages only; Top once the reader has scrolled. */
export default function PageNavButtons() {
  const pathname = usePathname();
  const navigate = useContext(TransitionContext);
  const backing = useRef(false);
  const [showTop, setShowTop] = useState(false);

  const isHome = pathname === "/";
  const isStudio = pathname?.startsWith("/studio") ?? false;

  useEffect(() => {
    if (isStudio) return;
    const update = () => setShowTop(window.scrollY > 260);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [isStudio, pathname]);

  if (isStudio) return null;

  function goBack() {
    if (backing.current) return;
    backing.current = true;

    let depth = 0;
    try {
      depth = Number(sessionStorage.getItem("defoy:nav-depth") || 0);
    } catch {
      /* ignore */
    }
    const referrer = document.referrer;
    const sameSite =
      referrer && new URL(referrer, window.location.href).origin === window.location.origin;
    const canStepBack = depth > 0 || (sameSite && window.history.length > 1);

    if (!canStepBack) {
      navigate("/");
      backing.current = false;
      return;
    }

    if (depth > 0) {
      try {
        sessionStorage.setItem("defoy:nav-depth", String(depth - 1));
      } catch {
        /* ignore */
      }
    }

    let popped = false;
    const onPop = () => {
      popped = true;
      backing.current = false;
    };
    window.addEventListener("popstate", onPop, { once: true });
    window.history.back();
    window.setTimeout(() => {
      if (popped) return;
      window.removeEventListener("popstate", onPop);
      navigate("/");
      backing.current = false;
    }, 900);
  }

  function toTop() {
    const instance = lenis();
    if (instance) {
      instance.scrollTo(0, { duration: 0.9, force: true });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    // Lenis can briefly keep its own target; snap once it has settled.
    window.setTimeout(() => {
      if (window.scrollY > 5) {
        instance?.scrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
      }
    }, 1100);
  }

  return (
    <div className="pnav" aria-label="Page navigation">
      {!isHome && (
        <button className="pnav-b" type="button" onClick={goBack} aria-label="Go back">
          <span aria-hidden="true">←</span>
          <span>Back</span>
        </button>
      )}
      <button
        className={`pnav-b pnav-top${showTop ? " on" : ""}`}
        type="button"
        onClick={toTop}
        aria-label="Back to top"
        disabled={!showTop}
        tabIndex={showTop ? 0 : -1}
      >
        <span aria-hidden="true">↑</span>
        <span>Top</span>
      </button>
    </div>
  );
}
