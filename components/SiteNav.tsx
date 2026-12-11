"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mobileNav, nav } from "@/lib/content";
import TLink from "@/components/ui/TLink";

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Editorial pages open on ivory; the nav needs its solid treatment at scroll 0.
  const onIvoryPage =
    pathname === "/experiences" || (pathname?.startsWith("/post") ?? false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-lock", open);
    if (open) document.querySelector("#nav")?.classList.add("sc");
    return () => document.documentElement.classList.remove("menu-lock");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <nav id="nav" className={onIvoryPage ? "light" : undefined} aria-label="Primary">
        <TLink className="lg" href="/" aria-label="Defoy home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo-img" src="/logo.png" alt="Defoy Hotels & Resorts" />
        </TLink>
        <div className="nl">
          {nav.map((item) => (
            <TLink
              key={item.href}
              href={item.href}
              className={pathname === item.href ? "on" : undefined}
            >
              {item.label}
            </TLink>
          ))}
        </div>
        <div className="nav-r">
          <TLink className="btn" href="/contact">Plan Your Stay</TLink>
          <button
            className="bg"
            id="bg"
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="bg-bars" aria-hidden="true"><i /><i /></span>
            <span className="bg-label">{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </nav>
      <div className={open ? "menu o" : "menu"} id="menu" aria-hidden={!open}>
        <nav className="menu-links" aria-label="Mobile">
          {mobileNav.map((item, i) => (
            <TLink
              key={item.href}
              href={item.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              style={{ ["--i" as string]: String(i) }}
            >
              {item.label}
            </TLink>
          ))}
        </nav>
        <div className="menu-foot">
          <span>Kashmir · Lidder valley</span>
          <TLink href="/contact" className="link-line" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            Plan your stay →
          </TLink>
        </div>
      </div>
    </>
  );
}
