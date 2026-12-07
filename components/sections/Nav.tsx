"use client";

import { useEffect, useState } from "react";
import { site2026 } from "@/content/siteContent";
import { isLiveRoute } from "@/lib/routes";

type Props = {
  // Transparent over the homepage hero until the visitor scrolls (DESIGN.md §7).
  overHero?: boolean;
  // When the hero is taller than one screen (the home page scroll), the nav stays
  // clear until that element's end reaches the top of the screen.
  heroId?: string;
};

export default function Nav({ overHero = false, heroId }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const links = site2026.nav.links.filter((link) => isLiveRoute(link.href));

  useEffect(() => {
    if (!overHero) return;
    const onScroll = () => {
      const hero = heroId ? document.getElementById(heroId) : null;
      setScrolled(
        hero ? hero.getBoundingClientRect().bottom < window.innerHeight * 0.9 : window.scrollY > window.innerHeight * 0.9,
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overHero, heroId]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = !overHero || scrolled || open;

  return (
    <nav
      aria-label="Main"
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: solid ? "rgba(10,17,32,0.88)" : "transparent",
        backdropFilter: solid ? "blur(16px)" : "none",
        WebkitBackdropFilter: solid ? "blur(16px)" : "none",
        borderBottom: `1px solid ${solid ? "var(--line)" : "transparent"}`,
        transition: "background-color 200ms ease, border-color 200ms ease",
      }}
    >
      <div
        className="pl-container flex items-center justify-between"
        style={{ height: "72px", padding: "0 16px" }}
      >
        <a
          href="/"
          // The Pallume Overwatch logo, both words every time (Camden 12/07/2026 2:37 PM).
          // Over the hero the hero's own wordmark leads; the nav's appears once it's gone.
          style={{
            display: "block",
            lineHeight: 0,
            opacity: solid ? 1 : 0,
            transition: "opacity 200ms ease",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/pallume-overwatch-lockup-on-dark.svg" alt="Pallume Overwatch" width={149} height={54} style={{ display: "block", height: "54px", width: "auto" }} />
        </a>

        <div className="hidden md:flex items-center" style={{ gap: "32px" }}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{ fontSize: "15px", fontWeight: 500, color: "var(--text-soft)", textDecoration: "none" }}
              className="hover:!text-[var(--text)] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          style={{
            height: "40px",
            padding: "0 16px",
            borderRadius: "8px",
            border: "1px solid var(--line)",
            background: "transparent",
            color: "var(--text)",
            fontSize: "15px",
            fontWeight: 500,
          }}
        >
          Menu
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="md:hidden"
          style={{
            padding: "8px 16px 32px",
            borderTop: "1px solid var(--line)",
            background: "var(--night)",
            height: "calc(100dvh - 72px)",
            overflowY: "auto",
          }}
        >
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {links.map((link) => (
              <li key={link.href} style={{ borderBottom: "1px solid var(--line)" }}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-serif"
                  style={{ display: "block", padding: "16px 0", fontSize: "28px", color: "var(--text)", textDecoration: "none" }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
