"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import PageNavButtons from "@/components/PageNavButtons";
import SiteMotion from "@/components/SiteMotion";
import { TransitionContext } from "@/components/ui/TransitionContext";
import { sanityConfigured } from "@/sanity/env";
import PreviewBridge from "@/components/PreviewBridge";

/** Marketing-site chrome plus the prototype's curtain page transition. */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const curtain = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  /* Lenis drives its own scroll target, so a plain window.scrollTo gets
     overridden by its next frame. Reset both together. */
  const resetScroll = useCallback(() => {
    const instance = (
      window as unknown as {
        __defoyLenis?: {
          scrollTo: (target: number, options?: { immediate?: boolean; force?: boolean }) => void;
        } | null;
      }
    ).__defoyLenis;
    if (instance) instance.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, []);

  const navigate = useCallback(
    (href: string) => {
      if (href === pathname || !curtain.current) {
        resetScroll();
        return;
      }
      gsap
        .timeline()
        .set(curtain.current, { display: "block", clipPath: "inset(100% 0% 0% 0%)", opacity: 1 })
        .to(curtain.current, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.6,
          ease: "power3.inOut",
          onComplete: () => {
            (window as unknown as { __defoyRevertPins?: () => void }).__defoyRevertPins?.();
            resetScroll();
            try {
              const depth = Number(sessionStorage.getItem("defoy:nav-depth") || 0);
              sessionStorage.setItem("defoy:nav-depth", String(depth + 1));
            } catch {
              /* private mode — fall back to referrer/history heuristics */
            }
            router.push(href);
          },
        });
    },
    [pathname, resetScroll, router],
  );

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    // The studio owns its own viewport; never wrap it in the marketing chrome.
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    resetScroll();
    if (!curtain.current) return;
    const el = curtain.current;
    const tl = gsap
      .timeline()
      .to(el, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.7,
        ease: "expo.inOut",
        delay: 0.05,
      })
      .set(el, { display: "none", clipPath: "inset(100% 0% 0% 0%)", opacity: 0 });
    // Never leave the overlay stuck if a route fails to resolve.
    const failsafe = window.setTimeout(() => {
      if (el.style.display === "block") {
        gsap.set(el, { display: "none", clipPath: "inset(100% 0% 0% 0%)", opacity: 0 });
      }
    }, 2400);
    return () => {
      tl.kill();
      window.clearTimeout(failsafe);
    };
  }, [pathname, resetScroll]);

  const isStudio = pathname?.startsWith("/studio") ?? false;

  if (isStudio) {
    return <main id="main" className="studio-shell">{children}</main>;
  }

  return (
    <TransitionContext.Provider value={navigate}>
      <a href="#main" className="sr" style={{ position: "absolute", zIndex: 200 }}>
        Skip to content
      </a>

      <div className="ld" id="ld">
        <div className="lp t" />
        <div className="lp b" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="lgi" src="/logo.png" alt="Defoy" />
        <i className="lln" />
      </div>
      <div className="pt" id="pt" ref={curtain} />
      <div className="pr" id="pr" />

      <SiteNav />

      <div className="lb" id="lb" role="dialog" aria-modal="true" aria-label="Gallery image">
        <div className="lbi" id="lbi" />
        <p id="lbc" />
        <button className="lbx" id="lbx" type="button">Close</button>
        <button className="lbn lp1" id="lbp" type="button" aria-label="Previous">‹</button>
        <button className="lbn lp2" id="lbn" type="button" aria-label="Next">›</button>
      </div>

      <noscript>
        <style>{`.ld,.pr,.pt,.menu,.lb{display:none!important}[data-split] .w i{transform:none!important;opacity:1!important}.hero .f,.ph .f{opacity:1!important;transform:none!important}`}</style>
      </noscript>

      <main id="main">{children}</main>
      <SiteFooter />
      <PageNavButtons />
      <SiteMotion />
      {sanityConfigured && <PreviewBridge />}
    </TransitionContext.Provider>
  );
}
