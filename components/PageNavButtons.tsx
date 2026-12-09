"use client";

import { useContext } from "react";
import { usePathname } from "next/navigation";
import { TransitionContext } from "@/components/ui/TransitionContext";

/**
 * Small, unobtrusive page controls. The home page is excluded — it already
 * has its own scroll cue and is the natural destination of "Back".
 */
export default function PageNavButtons() {
  const pathname = usePathname();
  const navigate = useContext(TransitionContext);

  if (pathname === "/" || pathname?.startsWith("/studio")) return null;

  function goBack() {
    const referrer = document.referrer;
    const sameSite =
      referrer && new URL(referrer, window.location.href).origin === window.location.origin;

    if (sameSite && window.history.length > 1) {
      window.history.back();
    } else {
      navigate("/");
    }
  }

  function toTop() {
    const lenis = (
      window as unknown as { __defoyLenis?: { scrollTo: (target: number) => void } | null }
    ).__defoyLenis;
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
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
