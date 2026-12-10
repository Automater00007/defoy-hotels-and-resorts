"use client";

import { useContext, useRef } from "react";
import { usePathname } from "next/navigation";
import { TransitionContext } from "@/components/ui/TransitionContext";

type LenisLike = {
  scrollTo: (target: number, options?: { duration?: number; force?: boolean }) => void;
};

/** Page controls on interior pages. The home page is their natural destination. */
export default function PageNavButtons() {
  const pathname = usePathname();
  const navigate = useContext(TransitionContext);
  const backing = useRef(false);

  if (pathname === "/" || pathname?.startsWith("/studio")) return null;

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
    const lenis = (window as unknown as { __defoyLenis?: LenisLike | null }).__defoyLenis;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1, force: true });
      // If Lenis and the native scroll position ever drift apart, finish the job.
      window.setTimeout(() => {
        if (window.scrollY > 5) window.scrollTo({ top: 0, behavior: "smooth" });
      }, 1400);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <div className="pnav" aria-label="Page navigation">
      <button className="pnav-b" type="button" onClick={goBack} aria-label="Go back">
        <span aria-hidden="true">←</span>
        <span>Back</span>
      </button>
      <button className="pnav-b" type="button" onClick={toTop} aria-label="Back to top">
        <span aria-hidden="true">↑</span>
        <span>Top</span>
      </button>
    </div>
  );
}
