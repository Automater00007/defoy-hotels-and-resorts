"use client";

import { useContext, useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { TransitionContext } from "@/components/ui/TransitionContext";

/* Layout-effect cleanup runs before React removes the old page's DOM nodes.
   That is essential here: ScrollTrigger's pin wrapping moves those nodes. */
const usePageEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const $ = <T extends Element = HTMLElement>(selector: string) =>
  document.querySelector(selector) as T | null;
const $$ = <T extends Element = HTMLElement>(selector: string) =>
  Array.from(document.querySelectorAll(selector)) as T[];

type MotionState = {
  heroCall?: gsap.core.Tween;
  mm?: gsap.MatchMedia;
  mqT?: gsap.core.Tween;
  dustTicker?: (time: number) => void;
  intro?: gsap.core.Timeline;
};

const state: MotionState = {};
let lightboxIndex = 0;

/** Everything the original single-file prototype did, wired to React routes. */
export default function SiteMotion() {
  const pathname = usePathname();
  const navigate = useContext(TransitionContext);
  const navigateRef = useRef(navigate);
  const firstRoute = useRef(true);
  navigateRef.current = navigate;

  /* Global chrome: smooth scroll, progress bar, nav state, marquee skew, dust. */
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!reduce) {
      lenis = new Lenis({ lerp: 0.075, wheelMultiplier: 0.9 });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    (window as unknown as { __defoyLenis?: Lenis | null }).__defoyLenis = lenis;

    /* ScrollTrigger wraps pinned sections in a pin-spacer and moves them in the
       DOM. React must see the original tree before it commits a route change. */
    const revertPins = () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.pin) trigger.kill(true);
      });
    };
    (window as unknown as { __defoyRevertPins?: () => void }).__defoyRevertPins = revertPins;
    window.addEventListener("popstate", revertPins, true);

    const chrome: ScrollTrigger[] = [
      gsap.to("#pr", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { id: "global-progress", start: 0, end: "max", scrub: 0.3 },
      }).scrollTrigger as ScrollTrigger,
    ];

    chrome.push(
      ScrollTrigger.create({
        id: "global-nav",
        onUpdate: (self) => {
          const nav = $("#nav");
          if (!nav) return;
          nav.classList.toggle("sc", self.scroll() > 80 || $("#menu")?.classList.contains("o") === true);
        },
      }),
    );

    let skew = 0;
    let smoothSkew = 0;
    let direction = 1;
    let velocity = 0;
    chrome.push(
      ScrollTrigger.create({
        id: "global-velocity",
        onUpdate: (self) => {
          skew = gsap.utils.clamp(-8, 8, self.getVelocity() / -250);
          direction = self.direction || direction;
          velocity = Math.abs(self.getVelocity());
        },
      }),
    );

    const skewTicker = () => {
      skew *= 0.92;
      velocity *= 0.96;
      smoothSkew += (skew - smoothSkew) * 0.15;
      if (state.mqT) {
        const target = direction * (1 + velocity / 350);
        state.mqT.timeScale(state.mqT.timeScale() + (target - state.mqT.timeScale()) * 0.08);
      }
      $$(".sk").forEach((node) => {
        node.style.transform = `skewX(${smoothSkew.toFixed(2)}deg)`;
      });
    };
    gsap.ticker.add(skewTicker);

    /* Floating champagne dust over the hero. */
    const canvas = $<HTMLCanvasElement>("#dust");
    const ctx = canvas?.getContext("2d");
    let width = 0;
    let height = 0;
    let particles: { x: number; y: number; r: number; v: number; s: number; a: number }[] = [];
    const resizeDust = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = canvas.width = rect.width;
      height = canvas.height = rect.height;
      particles = Array.from({ length: 70 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.6 + Math.random() * 1.8,
        v: 0.15 + Math.random() * 0.45,
        s: Math.random() * 6.28,
        a: 0.25 + Math.random() * 0.6,
      }));
    };
    resizeDust();
    window.addEventListener("resize", resizeDust);
    const dustTicker = () => {
      if (!ctx || reduce || !$(".hero") || window.scrollY > window.innerHeight) return;
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.y -= p.v;
        p.x += Math.sin((p.s += 0.01)) * 0.3;
        if (p.y < -5) {
          p.y = height + 5;
          p.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.28);
        ctx.fillStyle = `rgba(236,222,187,${p.a * (0.6 + 0.4 * Math.sin(p.s * 3))})`;
        ctx.fill();
      });
    };
    gsap.ticker.add(dustTicker);
    state.dustTicker = dustTicker;

    return () => {
      chrome.forEach((trigger) => trigger.kill());
      gsap.ticker.remove(skewTicker);
      if (tick) gsap.ticker.remove(tick);
      gsap.ticker.remove(dustTicker);
      window.removeEventListener("resize", resizeDust);
      window.removeEventListener("popstate", revertPins, true);
      delete (window as unknown as { __defoyRevertPins?: () => void }).__defoyRevertPins;
      lenis?.destroy();
      (window as unknown as { __defoyLenis?: Lenis | null }).__defoyLenis = null;
    };
  }, []);

  /* Per-route animations and interaction bindings. */
  usePageEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = (window as unknown as { __defoyLenis?: Lenis | null }).__defoyLenis;
    const sls = $$(".sl");
    const bars = $$<HTMLElement>("#bars i");
    let current = 0;

    const killAll = () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (!String(trigger.vars.id || "").startsWith("global-")) trigger.kill(true);
      });
      state.heroCall?.kill();
      state.mm?.revert();
      state.mqT?.kill();
      state.intro?.kill();
      sls.forEach((slide) => gsap.set(slide, { clearProps: "clipPath,zIndex" }));
    };
    killAll();

    /* Lazy background images, exactly like the production prototype. */
    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries, obs) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const el = entry.target as HTMLElement;
                const url = el.dataset.bg;
                if (url) el.style.backgroundImage = `url("${url}")`;
                delete el.dataset.bg;
                obs.unobserve(el);
              });
            },
            { rootMargin: "900px 0px" },
          )
        : null;
    $$<HTMLElement>("[data-bg]").forEach((el) => {
      const url = el.dataset.bg;
      if (!url) return;
      if (el.closest(".hero, .ph, .band")) {
        el.style.backgroundImage = `url("${url}")`;
        delete el.dataset.bg;
      } else if (observer) {
        observer.observe(el);
      } else {
        el.style.backgroundImage = `url("${url}")`;
      }
    });

    /* Editorial reveals for [data-reveal] elements — Jade/Twin/Still system. */
    /* Apply the same reveal language to the marketing sections automatically. */
    $$<HTMLElement>(
      "main h2, main .big, main .three > div, main .fq, main .stat, main .jc, main .st, main .xl > div, footer .fc > div, footer .fbar",
    ).forEach((el) => {
      if (!el.hasAttribute("data-reveal") && !el.closest(".dy-s")) {
        el.setAttribute("data-reveal", "");
      }
    });
    const revealEls = $$<HTMLElement>("[data-reveal]");
    const revealObserver =
      "IntersectionObserver" in window && revealEls.length
        ? new IntersectionObserver(
            (entries, obs) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const el = entry.target as HTMLElement;
                el.classList.add("is-in");
                el.addEventListener(
                  "transitionend",
                  () => el.classList.add("is-settled"),
                  { once: true },
                );
                obs.unobserve(el);
              });
            },
            { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
          )
        : null;
    revealEls.forEach((el) => revealObserver?.observe(el));
    /* Safety net: reveal only what is already in/above the viewport, so
       below-fold images still animate when the visitor scrolls to them. */
    const revealFallback = window.setTimeout(() => {
      revealEls.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
          el.classList.add("is-in", "is-settled");
        }
      });
    }, 2200);

    /* Split headings into word masks. */
    const split = (el: HTMLElement) => {
      el.innerHTML = el.innerHTML.replace(
        /(<[^>]+>)|([^<\s]+)/g,
        (_match, tag, word) => tag || `<span class="w"><i>${word}</i></span>`,
      );
    };
    $$<HTMLElement>("[data-split]").forEach(split);
    $$<HTMLElement>(".big").forEach((el) => {
      el.innerHTML = el.textContent!
        .trim()
        .split(/\s+/)
        .map((word) => `<span>${word}</span>`)
        .join(" ");
    });
    /* Only set elements that exist on this route — GSAP warns on empty targets. */
    if ($(".w i")) gsap.set(".w i", { yPercent: 115 });
    if ($(".hero .f, .ph .f")) gsap.set(".hero .f, .ph .f", { opacity: 0, y: 30 });
    if ($(".dy-s")) gsap.set(".dy-s", { opacity: 0, y: 50 });
    if ($(".dy-s:first-child")) gsap.set(".dy-s:first-child", { opacity: 1, y: 0 });

    /* Masonry-style gallery rows from the prototype. */
    const ROWS = [
      [5, 3, 4],
      [3, 4, 5],
      [6, 6],
      [4, 4, 4],
    ];
    const HEIGHTS = ["34vw", "26vw", "30vw", "28vw"];
    const isPhone = window.matchMedia("(max-width: 860px)");
    const lay = (items: HTMLElement[]) => {
      // Inline custom properties beat the CSS media query, so set them per breakpoint.
      const phone = isPhone.matches;
      let i = 0;
      let row = 0;
      while (i < items.length) {
        let spans = ROWS[row % ROWS.length];
        const left = items.length - i;
        if (left < spans.length) spans = left === 1 ? [12] : [6, 6];
        spans.forEach((span, j) => {
          items[i + j].style.setProperty("--s", phone ? "12" : String(span));
          items[i + j].style.setProperty("--h", phone ? "64vw" : HEIGHTS[row % HEIGHTS.length]);
        });
        i += spans.length;
        row += 1;
      }
    };
    const allTiles = $$<HTMLElement>(".gt");
    if (allTiles.length) lay(allTiles);
    const onBreakpoint = () => {
      if (!allTiles.length) return;
      lay(allTiles);
      ScrollTrigger.refresh();
    };
    isPhone.addEventListener("change", onBreakpoint);

    const visibleTiles = () => allTiles;

    /* Accordion, FAQ, lightbox, stay finder and section dots. */
    const openPanel = (panel: HTMLElement) => {
      $$(".pn").forEach((node) => node.classList.toggle("o", node === panel));
    };
    const openLightbox = (index: number, fromTile: boolean) => {
      const tiles = visibleTiles();
      if (!tiles.length) return;
      lightboxIndex = (index + tiles.length) % tiles.length;
      const tile = tiles[lightboxIndex];
      const tileImage = tile.querySelector<HTMLElement>(".im");
      const source =
        tileImage?.style.backgroundImage ||
        (tileImage?.dataset.bg ? `url("${tileImage.dataset.bg}")` : "");
      const image = $("#lbi");
      const caption = $("#lbc");
      const box = $("#lb");
      if (image && source) image.style.backgroundImage = source;
      if (caption) caption.textContent = tile.querySelector("span")?.textContent || "";
      if (box) box.style.display = "block";
      (window as unknown as { __defoyLenis?: Lenis | null }).__defoyLenis?.stop();
      if (fromTile && box) {
        const rect = tile.getBoundingClientRect();
        gsap.fromTo(
          box,
          {
            clipPath: `circle(0% at ${rect.left + rect.width / 2}px ${rect.top + rect.height / 2}px)`,
          },
          {
            clipPath: `circle(150% at ${rect.left + rect.width / 2}px ${rect.top + rect.height / 2}px)`,
            duration: reduce ? 0 : 1.1,
            ease: "power3.inOut",
          },
        );
      } else if (image) {
        gsap.fromTo(image, { scale: 1.06, opacity: 0.5 }, { scale: 1, opacity: 1, duration: 0.8 });
      }
    };
    const closeLightbox = () => {
      const box = $("#lb");
      if (!box || box.style.display !== "block") return;
      gsap.to(box, {
        clipPath: "circle(0% at 50% 50%)",
        duration: reduce ? 0 : 0.8,
        ease: "power3.inOut",
        onComplete: () => {
          box.style.display = "none";
          (window as unknown as { __defoyLenis?: Lenis | null }).__defoyLenis?.start();
        },
      });
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const faq = target.closest<HTMLElement>(".fq");
      if (faq && target.closest("button")) {
        const open = faq.classList.toggle("o");
        faq.querySelector("button")?.setAttribute("aria-expanded", String(open));
      }
      const panel = target.closest<HTMLElement>(".pn");
      if (panel) openPanel(panel);
      if (target.closest("#go")) {
        const value = $<HTMLSelectElement>("#sel")?.value;
        if (value === "#amber") {
          $$<HTMLSelectElement>(".int").forEach((select) => { select.value = "Amber Resort"; });
          navigateRef.current("/contact");
        } else if (value) {
          window.open(value, "_blank", "noopener,noreferrer");
        }
      }
      const tile = target.closest<HTMLElement>(".gt");
      if (tile) openLightbox(visibleTiles().indexOf(tile), true);
      if (target.closest("#lbx")) closeLightbox();
      else if (target.closest("#lbn")) openLightbox(lightboxIndex + 1, false);
      else if (target.closest("#lbp")) openLightbox(lightboxIndex - 1, false);
      else if (target.closest("#lb")) closeLightbox();
      const interest = target.closest<HTMLElement>("[data-int]");
      if (interest) {
        $$<HTMLSelectElement>(".int").forEach((select) => {
          select.value = interest.dataset.int || "General enquiry";
        });
      }
    };
    const onOver = (event: MouseEvent) => {
      if (!window.matchMedia("(min-width: 861px)").matches) return;
      const panel = (event.target as HTMLElement).closest<HTMLElement>(".pn");
      if (panel && !panel.contains(event.relatedTarget as Node)) openPanel(panel);
    };
    const onFocus = (event: FocusEvent) => {
      const panel = (event.target as HTMLElement).closest<HTMLElement>(".pn");
      if (panel) openPanel(panel);
    };
    const onKey = (event: KeyboardEvent) => {
      const tile = (event.target as HTMLElement).closest<HTMLElement>(".gt");
      if (tile && event.key === "Enter") openLightbox(visibleTiles().indexOf(tile), true);
      if ($("#lb")?.style.display !== "block") return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") openLightbox(lightboxIndex + 1, false);
      if (event.key === "ArrowLeft") openLightbox(lightboxIndex - 1, false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("keydown", onKey);

    /* Section animations — copied from the prototype, adapted to a single DOM. */
    const anim = () => {
      $$<HTMLElement>("[data-split]").forEach((heading) => {
        if (heading.closest(".hero, .ph, .zm, .ex") || heading.dataset.ready) return;
        heading.dataset.ready = "1";
        gsap.to(heading.querySelectorAll(".w i"), {
          yPercent: 0,
          stagger: 0.06,
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: heading, start: "top 88%" },
        });
      });
      $$<HTMLElement>(".rv").forEach((frame) => {
        if (frame.matches(".tl, .gt")) return;
        const image = frame.querySelector<HTMLElement>(".im");
        gsap.fromTo(
          frame,
          { clipPath: "inset(10% 7% 10% 7% round 14px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 14px)",
            ease: "none",
            scrollTrigger: { trigger: frame, start: "top 94%", end: "top 45%", scrub: true },
          },
        );
        if (image) {
          gsap.fromTo(
            image,
            { scale: 1.3, yPercent: -7 },
            {
              scale: 1.04,
              yPercent: 7,
              ease: "none",
              scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        }
      });
      $$<HTMLElement>(".band").forEach((band) => {
        const image = band.querySelector<HTMLElement>(".im");
        if (image) {
          gsap.fromTo(
            image,
            { yPercent: -10, scale: 1.25 },
            {
              yPercent: 10,
              scale: 1.05,
              ease: "none",
              scrollTrigger: { trigger: band, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        }
      });
      $$<HTMLElement>(".ph").forEach((header) => {
        const image = header.querySelector<HTMLElement>(".im");
        if (image) {
          gsap.to(image, {
            yPercent: 12,
            ease: "none",
            scrollTrigger: { trigger: header, start: "top top", end: "bottom top", scrub: true },
          });
        }
      });
      $$<HTMLElement>(".big").forEach((copy) => {
        gsap.fromTo(
          copy.querySelectorAll("span"),
          { opacity: 0.15 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: copy, start: "top 80%", end: "bottom 55%", scrub: 0.6 },
          },
        );
      });
      $$<HTMLElement>(".stat").forEach((element) => {
        const counter = element.querySelector<HTMLElement>(".stat b");
        if (!counter) return;
        const target = Number(counter.dataset.n || 0);
        const value = { v: 0 };
        counter.textContent = "0";
        ScrollTrigger.create({
          trigger: counter,
          start: "top 90%",
          once: true,
          onEnter: () =>
            gsap.to(value, {
              v: target,
              duration: reduce ? 0 : 2.4,
              ease: "power3.out",
              onUpdate: () => { counter.textContent = Math.round(value.v).toLocaleString("en-IN"); },
            }),
        });
        gsap.fromTo(
          element,
          { "--l": 0 },
          {
            "--l": 1,
            duration: reduce ? 0 : 1.6,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 92%" },
          },
        );
      });
      $$<HTMLElement>(".way > div").forEach((item) => {
        gsap.from(item, {
          y: 50,
          opacity: 0,
          duration: reduce ? 0 : 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 90%" },
        });
      });
      $$<HTMLElement>(".way").forEach((way) => {
        gsap.fromTo(
          way.querySelectorAll("path"),
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: reduce ? 0 : 2,
            ease: "power2.out",
            stagger: 0.15,
            scrollTrigger: { trigger: way, start: "top 82%" },
          },
        );
      });
      $$<HTMLElement>(".up, .jb, .xg .xc, .three > div").forEach((item) => {
        gsap.from(item, {
          y: 46,
          opacity: 0,
          duration: reduce ? 0 : 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 90%" },
        });
      });
      $$<HTMLElement>(".mapw").forEach((map) => {
        gsap.from(map.querySelectorAll(".dist li"), {
          x: -30,
          opacity: 0,
          stagger: 0.1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: map.querySelector(".dist"), start: "top 85%" },
        });
      });
      const footerLine = $(".fl");
      if (footerLine) {
        gsap.from(footerLine, {
          y: 60,
          opacity: 0,
          duration: reduce ? 0 : 1.3,
          ease: "power3.out",
          scrollTrigger: { trigger: "footer", start: "top 92%" },
        });
      }

      if ($(".hero")) {
        gsap.to(".hero-video .hv, #sls", {
          scale: 1.14,
          yPercent: 10,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".hero .hc", {
          yPercent: -18,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "70% top", scrub: true },
        });
        $$<HTMLElement>(".mt").forEach((marquee) => {
          state.mqT = gsap.to(marquee, { xPercent: -50, duration: 42, repeat: -1, ease: "none" });
        });
      }

      $$<HTMLElement>(".day").forEach((day) => {
        const images = Array.from(day.querySelectorAll<HTMLElement>(".dy-i"));
        const slides = Array.from(day.querySelectorAll<HTMLElement>(".dy-s"));
        const count = slides.length;
        const labels = slides.map((slide) => slide.querySelector(".tm")?.textContent || "");
        const label = day.querySelector<HTMLElement>(".dyc");
        const bar = day.querySelector<HTMLElement>(".dyp .bar i");
        gsap.set(slides, { opacity: 0, y: 50 });
        gsap.set(slides[0], { opacity: 1, y: 0 });
        gsap.set(images.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: day,
            start: "top top",
            end: `+=${count * 95}%`,
            pin: true,
            anticipatePin: 1,
            scrub: 1,
            onUpdate: (self) => {
              if (label) label.textContent = labels[Math.min(count - 1, Math.round(self.progress * (count - 1)))];
              if (bar) bar.style.transform = `scaleX(${self.progress})`;
            },
          },
        });
        gsap.fromTo(images[0], { scale: 1.2 }, { scale: 1, duration: 2, ease: "power2.out" });
        for (let k = 1; k < count; k++) {
          timeline
            .to(slides[k - 1], { opacity: 0, y: -40, duration: 0.5 }, "+=.5")
            .fromTo(
              images[k],
              { clipPath: "inset(100% 0% 0% 0%)", scale: 1.2 },
              { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 1.3, ease: "power2.inOut" },
              "<",
            )
            .fromTo(slides[k], { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, ">-.6");
        }
        timeline.to({}, { duration: 0.7 });
      });

      $$<HTMLElement>(".zm").forEach((zoom) => {
        gsap
          .timeline({ scrollTrigger: { trigger: zoom, start: "top top", end: "+=140%", pin: true, anticipatePin: 1, scrub: 1 } })
          .fromTo(
            zoom.querySelector(".zm-i"),
            { clipPath: "inset(26% 30% 26% 30% round 24px)", scale: 1.35 },
            { clipPath: "inset(0% 0% 0% 0% round 0px)", scale: 1, ease: "none", duration: 1 },
          )
          .fromTo(zoom.querySelector(".zm-o"), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.45)
          .to(
            zoom.querySelectorAll(".w i"),
            { yPercent: 0, stagger: 0.08, duration: 0.6, ease: "power3.out" },
            0.6,
          );
      });

      $$<HTMLElement>(".ex .xi0 h2").forEach((heading) => {
        const track = heading.closest(".ex");
        ScrollTrigger.create({
          trigger: track,
          start: "top 75%",
          once: true,
          onEnter: () =>
            gsap.to(heading.querySelectorAll(".w i"), {
              yPercent: 0,
              stagger: 0.07,
              duration: reduce ? 0 : 1.4,
              ease: "expo.out",
            }),
        });
      });

      const track = $(".trk");
      const ex = $(".ex");
      if (track && ex && window.matchMedia("(min-width: 861px)").matches && !reduce) {
        state.mm = gsap.matchMedia();
        state.mm.add("(min-width: 861px)", () => {
          const distance = () => track.scrollWidth - window.innerWidth;
          const tween = gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: ex,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              anticipatePin: 1,
              scrub: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const progress = ex.querySelector<HTMLElement>(".xp");
                if (!progress) return;
                const bar = progress.querySelector<HTMLElement>("i");
                const number = progress.querySelector<HTMLElement>("b");
                if (bar) bar.style.transform = `scaleX(${self.progress})`;
                if (number) number.textContent = String(Math.min(6, Math.floor(self.progress * 6) + 1)).padStart(2, "0");
              },
            },
          });
          ex.querySelectorAll<HTMLElement>(".xc").forEach((card) => {
            const image = card.querySelector<HTMLElement>(".im");
            if (image) {
              gsap.fromTo(
                image,
                { xPercent: -9 },
                {
                  xPercent: 9,
                  ease: "none",
                  scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
                },
              );
            }
            gsap.fromTo(
              card,
              { scale: 0.88, opacity: 0.45 },
              {
                scale: 1,
                opacity: 1,
                ease: "none",
                scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 98%", end: "left 55%", scrub: true },
              },
            );
          });
        });
      }
    };

    /* Hero slideshow and first-paint reveal. */
    const slide = (index: number, first = false) => {
      if (!sls.length) return;
      const next = sls[index];
      const previous = sls[current];
      if (first) {
        gsap.set(sls, { clipPath: "circle(0% at 78% 68%)", zIndex: 1 });
        gsap.set(next, { clipPath: "circle(150% at 78% 68%)", zIndex: 2 });
      } else {
        gsap.set(next, { zIndex: 3, clipPath: "circle(0% at 78% 68%)" });
        gsap.to(next, {
          clipPath: "circle(150% at 78% 68%)",
          duration: reduce ? 0 : 2,
          ease: "power3.inOut",
          onComplete: () => {
            gsap.set(previous, { zIndex: 1, clipPath: "circle(0% at 78% 68%)" });
            gsap.set(next, { zIndex: 2 });
          },
        });
      }
      gsap.fromTo(next.firstElementChild, { scale: 1.3 }, { scale: 1.03, duration: reduce ? 0 : 10, ease: "power2.out" });
      gsap.set(bars, { scaleX: 0 });
      if (bars[index]) gsap.to(bars[index], { scaleX: 1, duration: reduce ? 0 : 6.5, ease: "none" });
      current = index;
      state.heroCall?.kill();
      if (!reduce) state.heroCall = gsap.delayedCall(6.5, () => slide((current + 1) % sls.length));
    };

    const reveal = () => {
      if ($(".hero")) {
        // The film replaces the image slideshow; keep the still frame visible underneath it.
        if (!$(".hero-video")) slide(0, true);
        gsap.to(".hero h1 .w i", {
          yPercent: 0,
          stagger: 0.09,
          duration: reduce ? 0 : 1.5,
          ease: "expo.out",
        });
        gsap.to(".hero .f", {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: reduce ? 0 : 1.2,
          ease: "power3.out",
          delay: 0.5,
        });
      } else {
        const header = $(".ph");
        if (header) {
          gsap.to(header.querySelectorAll(".w i"), {
            yPercent: 0,
            stagger: 0.08,
            duration: reduce ? 0 : 1.5,
            ease: "expo.out",
          });
          gsap.to(header.querySelectorAll(".f"), {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: reduce ? 0 : 1.2,
            ease: "power3.out",
            delay: 0.4,
          });
          gsap.fromTo(header.querySelector(".im"), { scale: 1.25 }, { scale: 1, duration: reduce ? 0 : 2.4, ease: "power2.out" });
        }
      }
    };

    anim();

    /* Phones: gentle, scroll-linked depth instead of a static feed. */
    if (window.matchMedia("(max-width: 860px)").matches && !reduce) {
      $$<HTMLElement>(".sc-card").forEach((card) => {
        const image = card.querySelector<HTMLElement>(".im");
        if (image) {
          gsap.fromTo(
            image,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        }
      });
      const mobileEx = $(".ex");
      const exCards = $$(".ex .xc");
      if (mobileEx && exCards.length) {
        gsap.from(exCards, {
          opacity: 0,
          y: 36,
          stagger: 0.08,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: mobileEx, start: "top 80%" },
        });
      }
    }

    ScrollTrigger.refresh();

    let revealTimer: ReturnType<typeof setTimeout> | undefined;
    if (firstRoute.current) {
      firstRoute.current = false;
      const logo = $(".lgi");
      const line = $(".lln");
      const loader = $(".ld");
      if (logo && line && loader) {
        gsap.set(logo, { opacity: 0 });
        state.intro = gsap.timeline();
        state.intro
          .to(logo, { opacity: 1, duration: reduce ? 0 : 0.45, ease: "power2.out" })
          .to(line, { scaleX: 1, duration: reduce ? 0 : 0.5, ease: "power2.inOut" }, "-=.25")
          .to([logo, line], { opacity: 0, duration: reduce ? 0 : 0.25 }, "+=.1")
          .to(".lp.t", { yPercent: -100, duration: reduce ? 0 : 0.75, ease: "expo.inOut" }, "-=.05")
          .to(".lp.b", { yPercent: 100, duration: reduce ? 0 : 0.75, ease: "expo.inOut" }, "<")
          .add(reveal, "-=.55")
          .set(loader, { display: "none" });
        if (reduce) state.intro.progress(1);
        window.setTimeout(() => {
          if (getComputedStyle(loader).display !== "none") loader.style.display = "none";
        }, 2600);
      } else {
        reveal();
      }
    } else {
      revealTimer = setTimeout(reveal, reduce ? 0 : 320);
    }

    return () => {
      if (revealTimer) clearTimeout(revealTimer);
      window.clearTimeout(revealFallback);
      observer?.disconnect();
      revealObserver?.disconnect();
      document.removeEventListener("click", onClick);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("keydown", onKey);
      isPhone.removeEventListener("change", onBreakpoint);
      killAll();
    };
  }, [pathname]);

  return null;
}
