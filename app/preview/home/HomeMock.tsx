"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { draft, palettes, type Tone } from "./draft";

// live: the page is the front page of the site. The stand-in note under the product picture is hidden.
type Props = { serif: string; sans: string; live?: boolean };

// Where each menu name goes. The names themselves live in draft.ts.
const navHref: Record<string, string> = { About: "/about", Webinar: "/webinar", Consulting: "/consulting", FAQ: "/faq", Contact: "/contact" };
const buttonHref = "/webinar";

function hexToRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}

function Band({ tone, children, pad = "96px 24px" }: { tone: Tone; children: ReactNode; pad?: string }) {
  return (
    <section style={{ background: tone.bg, color: tone.text, padding: pad, transition: "background 240ms ease" }}>
      <div className="mx-auto max-w-[1104px]">{children}</div>
    </section>
  );
}

// Private mockup: the first sections of the home page, in order, so the
// palettes can be judged on the page flow and not on one photograph.
export default function HomeMock({ serif, sans, live = false }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [index, setIndex] = useState(0);
  // For still captures: ?p=B picks a palette, ?shot=1 fixes the first screen height.
  const [shot, setShot] = useState(false);
  // Test: ?hero=framed puts the photograph inside a frame of the page colour. Full width is the default (Camden 11/30/2026 8:48 PM).
  const [framed, setFramed] = useState(false);
  // The Pallume Overwatch logo sits on the photograph in place of the set name (Camden 12/07/2026 1:53 PM: "Yes, put it live"). ?logo=0 shows the set name.
  const [logo, setLogo] = useState(true);
  // The hero: the ridge picture with the Pallume Overwatch logo in dark ink at the upper right and no tagline
  // (Camden 12/07/2026 2:12 PM and 2:14 PM: "Yes, make it live"). Picture: Ilia Bronskiy on Unsplash, see IMAGE-LICENSES.md.
  const [ridge, setRidge] = useState(true);
  const [place, setPlace] = useState<"ll" | "ur">("ur");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const found = palettes.findIndex((item) => item.key === q.get("p"));
    if (found >= 0) setIndex(found);
    setShot(q.get("shot") === "1");
    setFramed(q.get("hero") === "framed");
    setLogo(q.get("logo") !== "0");
    if (!live) {
      // Private page only: ?photo=lake shows the old lake hero, ?place=ll the white logo at the lower left.
      setRidge(q.get("photo") !== "lake");
      setPlace(q.get("place") === "ll" ? "ll" : "ur");
    }
  }, [live]);
  const p = palettes[index];
  const { lead, second } = p;
  // The top of the page is always dark so the photo and the menu read.
  const dark = parseInt(lead.bg.slice(1, 3), 16) < 128 ? lead : second;

  const button = (tone: Tone) => (
    <a
      href={buttonHref}
      className={sans}
      style={{
        display: "inline-block",
        padding: "16px 32px",
        background: tone.accent,
        color: tone.bg,
        fontSize: "16px",
        letterSpacing: "0.02em",
        textDecoration: "none",
      }}
    >
      {draft.button}
    </a>
  );

  return (
    <main className={sans} style={{ background: lead.bg, minHeight: "100vh" }}>
      {/* The top bar: the small name and the menu, so the first screen reads as a website (Camden 11/30/2026 8:48 PM). It stays at the top on scroll. */}
      <nav
        style={{ position: "sticky", top: 0, zIndex: 40, height: "72px", boxSizing: "border-box", padding: "0 24px", display: "flex", justifyContent: "space-between", alignItems: "center", background: dark.bg, borderBottom: `1px solid ${dark.rule}` }}
      >
        {/* The Pallume Overwatch logo, both words every time (Camden 12/07/2026 2:37 PM). */}
        <a href="/" style={{ display: "block", lineHeight: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/pallume-overwatch-lockup-on-dark.svg" alt="Pallume Overwatch" width={149} height={54} style={{ display: "block", height: "54px", width: "auto" }} />
        </a>
        <span className="hidden items-center gap-8 md:flex" style={{ fontSize: "14px", letterSpacing: "0.08em", color: "#F4F0E8" }}>
          {draft.nav.map((item) => (
            <a key={item} href={navHref[item] ?? "/"} style={{ color: "#F4F0E8", textDecoration: "none" }}>{item}</a>
          ))}
          <a href={buttonHref} style={{ border: `1px solid ${dark.accent}`, color: dark.accent, padding: "8px 16px", textDecoration: "none" }}>{draft.button}</a>
        </span>
        <button
          type="button"
          className="md:hidden"
          aria-expanded={menuOpen}
          aria-controls="home-menu"
          onClick={() => setMenuOpen((open) => !open)}
          style={{ fontSize: "14px", letterSpacing: "0.08em", color: "#F4F0E8", background: "transparent", border: "1px solid rgba(244,240,232,0.4)", padding: "8px 16px", cursor: "pointer", fontFamily: "inherit" }}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        {menuOpen && (
          <div
            id="home-menu"
            className="md:hidden"
            style={{ position: "absolute", top: "72px", left: 0, right: 0, background: dark.bg, borderBottom: `1px solid ${dark.rule}`, padding: "8px 24px 24px", display: "flex", flexDirection: "column" }}
          >
            {draft.nav.map((item) => (
              <a key={item} href={navHref[item] ?? "/"} style={{ color: "#F4F0E8", textDecoration: "none", fontSize: "18px", padding: "16px 0", borderBottom: `1px solid ${dark.rule}` }}>
                {item}
              </a>
            ))}
            <a href={buttonHref} style={{ marginTop: "24px", border: `1px solid ${dark.accent}`, color: dark.accent, padding: "16px", textAlign: "center", textDecoration: "none", fontSize: "16px" }}>
              {draft.button}
            </a>
          </div>
        )}
      </nav>

      {/* 1. First screen: the photograph, the name and the tagline. No button here. */}
      <header style={{ height: shot ? "664px" : "calc(92vh - 72px)", minHeight: "488px", background: dark.bg, padding: framed ? "clamp(16px, 2.5vw, 32px)" : 0, paddingBottom: 0, boxSizing: "border-box", transition: "padding 240ms ease" }}>
       <div style={{ position: "relative", height: "100%", overflow: "hidden" }}>
        <Image
          src={ridge ? "/images/hero-ridge.jpg" : "/images/hero-dawn-lake.jpg"}
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: ridge ? "84% 60%" : "44% 50%" }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: ridge
              ? `linear-gradient(to bottom, rgba(${hexToRgb(dark.bg)},0) 0%, rgba(${hexToRgb(dark.bg)},0) 70%, rgba(${hexToRgb(dark.bg)},0.7) 100%)`
              : `linear-gradient(to bottom, rgba(${hexToRgb(dark.bg)},0.45) 0%, rgba(${hexToRgb(dark.bg)},0.3) 34%, rgba(${hexToRgb(dark.bg)},0.3) 62%, rgba(${hexToRgb(dark.bg)},${framed ? 0.45 : 0.85}) 100%)`,
          }}
        />
        {ridge && (
          <div
            style={{
              position: "absolute",
              ...(place === "ll"
                ? { left: "clamp(24px, 5vw, 72px)", bottom: "clamp(32px, 8%, 72px)" }
                : { right: "clamp(24px, 5vw, 72px)", top: "clamp(24px, 7%, 56px)" }),
              fontSize: "clamp(60px, 8.6vw, 116px)",
              maxWidth: "calc(100% - 48px)",
            }}
          >
            <h1 style={{ margin: 0, fontSize: "1em", lineHeight: 1 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={place === "ll" ? "/images/pallume-overwatch-lockup-on-dark.svg" : "/images/pallume-overwatch-lockup-on-light.svg"}
                alt="Pallume Overwatch"
                style={{ display: "block", width: "4.2em", maxWidth: "100%", height: "auto", filter: place === "ll" ? "drop-shadow(0 2px 20px rgba(8,16,18,0.6))" : "none" }}
              />
            </h1>
            {/* No tagline on the ridge picture (Camden 12/07/2026 2:12 PM: "I don't even want 'Clarity for your business.'"). */}
          </div>
        )}
        <div style={{ position: "absolute", top: "5%", left: 0, right: 0, padding: "0 24px", display: ridge ? "none" : "flex", justifyContent: "center", textAlign: "center" }}>
          {/* One type size drives both lines, so the tagline stays as wide as the name at every screen width. */}
          <div data-lockup style={{ textShadow: "0 2px 32px rgba(8,16,18,0.55)", fontSize: "clamp(90px, 13.5vw, 180px)" }}>
            <h1
              className={serif}
              data-name
              style={{ fontSize: "1em", fontWeight: 400, lineHeight: 0.96, letterSpacing: "-0.01em", color: "#F4F0E8", margin: 0 }}
            >
              {logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src="/images/pallume-overwatch-lockup-on-dark.svg" alt="Pallume Overwatch" style={{ display: "block", width: "4.2em", maxWidth: "100%", height: "auto", margin: "0 auto", filter: "drop-shadow(0 2px 24px rgba(8,16,18,0.55))" }} />
              ) : (
                draft.wordmark
              )}
            </h1>
            <p
              className={serif}
              data-tagline
              style={{ fontSize: "0.31em", fontWeight: 400, lineHeight: 1.2, color: "rgba(244,240,232,0.95)", margin: "0.06em 0 0", whiteSpace: "nowrap" }}
            >
              {draft.tagline}
            </p>
          </div>
        </div>
       </div>
      </header>

      {/* 2. The founder's note */}
      <Band tone={lead} pad="112px 24px">
        <div className="grid items-start gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] md:gap-16">
          <div>
            <div style={{ width: "64px", height: "1px", background: lead.accent, marginBottom: "40px" }} />
            {draft.note.paragraphs.map((text, i) => (
              <p
                key={i}
                className={serif}
                style={{
                  fontSize: i === 0 ? "clamp(24px, 2.6vw, 32px)" : "clamp(21px, 2vw, 25px)",
                  fontWeight: 500,
                  lineHeight: i === 0 ? 1.32 : 1.5,
                  color: i === 0 ? lead.text : lead.muted,
                  margin: i === 0 ? 0 : "32px 0 0",
                }}
              >
                {text}
              </p>
            ))}
            <p style={{ fontSize: "13px", letterSpacing: "0.16em", textTransform: "uppercase", color: lead.accent, margin: "40px 0 0" }}>
              {draft.note.signature}
            </p>
          </div>
          <div className="order-first mx-auto w-full max-w-[240px] md:order-none md:max-w-none">
            <div style={{ position: "relative", aspectRatio: "4 / 5", border: `1px solid ${lead.rule}` }}>
              <Image
                src="/images/camden-headshot.jpg"
                alt="Camden Bennett, founder of Pallume Overwatch"
                fill
                sizes="(min-width: 768px) 400px, 240px"
                style={{ objectFit: "cover", objectPosition: "50% 20%" }}
              />
            </div>
          </div>
        </div>
      </Band>

      {/* 2a. The webinar: the earliest place for the button, with its explanation */}
      <section style={{ background: lead.surface, color: lead.text, padding: "72px 24px", borderTop: `1px solid ${lead.rule}` }}>
        <div className="mx-auto grid max-w-[1104px] items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] md:gap-16">
          <div>
            <p style={{ fontSize: "13px", letterSpacing: "0.16em", textTransform: "uppercase", color: lead.accent, margin: "0 0 16px" }}>
              {draft.webinar.label}
            </p>
            <p className={serif} style={{ fontSize: "clamp(24px, 2.6vw, 32px)", fontWeight: 500, lineHeight: 1.3, margin: 0 }}>
              {draft.webinar.line}
            </p>
            <p style={{ fontSize: "16px", lineHeight: 1.6, color: lead.muted, margin: "16px 0 0" }}>{draft.webinar.sub}</p>
          </div>
          <div className="md:text-right">{button(lead)}</div>
        </div>
      </section>

      {/* 3. The bad day: the problem, before Overwatch is named. Plain lines, no card, so it does not read as a product screen. */}
      <Band tone={lead} pad="112px 24px">
        <div className="grid items-start gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className={serif} style={{ fontSize: "clamp(36px, 4.6vw, 60px)", fontWeight: 400, lineHeight: 1.08, margin: 0 }}>
              {draft.badDay.headline}
            </h2>
            <p className={serif} style={{ fontSize: "clamp(28px, 3.2vw, 40px)", fontWeight: 400, fontStyle: "italic", lineHeight: 1.2, color: lead.accent, margin: "24px 0 0" }}>
              {draft.badDay.question}
            </p>
          </div>
          <div style={{ borderLeft: `1px solid ${lead.rule}`, paddingLeft: "32px" }}>
            {draft.badDay.done.map((item) => (
              <p
                key={item}
                className={serif}
                style={{ fontSize: "clamp(22px, 2.2vw, 28px)", lineHeight: 1.3, color: lead.muted, textDecoration: "line-through", textDecorationThickness: "1px", margin: "0 0 16px" }}
              >
                {item}
              </p>
            ))}
            <p className={serif} style={{ fontSize: "clamp(22px, 2.2vw, 28px)", lineHeight: 1.3, color: lead.accent, margin: "24px 0 0" }}>
              {draft.badDay.open}
            </p>
          </div>
        </div>
      </Band>

      {/* 4. The Overwatch callout: the answer to the bad day */}
      <Band tone={second} pad="128px 24px">
        <p
          className={serif}
          style={{ fontSize: "clamp(32px, 5vw, 64px)", fontWeight: 400, lineHeight: 1.12, margin: 0, maxWidth: "17em", color: second.text }}
        >
          {draft.callout.line}
        </p>
        <p style={{ fontSize: "18px", lineHeight: 1.6, color: second.muted, margin: "32px 0 0" }}>{draft.callout.sub}</p>
      </Band>

      {/* 5. The product, working */}
      <Band tone={lead}>
        <p style={{ fontSize: "13px", letterSpacing: "0.16em", textTransform: "uppercase", color: lead.accent, margin: "0 0 24px" }}>
          {draft.product.eyebrow}
        </p>
        <div style={{ position: "relative", aspectRatio: "16 / 9", border: `1px solid ${lead.rule}`, background: lead.surface, overflow: "hidden" }}>
          <Image
            src="/images/home/overwatch-chat-and-board.webp"
            alt=""
            fill
            sizes="(min-width: 1104px) 1104px, 100vw"
            style={{ objectFit: "cover", objectPosition: "50% 0%" }}
          />
        </div>
        {!live && <p style={{ fontSize: "13px", color: lead.muted, margin: "12px 0 0" }}>{draft.product.placeholder}</p>}
        <p className={serif} style={{ fontSize: "clamp(24px, 2.8vw, 34px)", fontWeight: 500, lineHeight: 1.3, margin: "48px 0 0", maxWidth: "24em" }}>
          {draft.product.result}
        </p>
      </Band>

      {/* 6. Three lists, not one */}
      <Band tone={second} pad={live ? "96px 24px 112px" : "96px 24px 160px"}>
        <h2 className={serif} style={{ fontSize: "clamp(36px, 4.6vw, 60px)", fontWeight: 400, lineHeight: 1.08, margin: 0 }}>
          {draft.lists.headline}
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {draft.lists.columns.map((col) => (
            <div key={col.name} style={{ background: second.surface, borderTop: `2px solid ${second.accent}`, padding: "32px 24px" }}>
              <p style={{ fontSize: "13px", letterSpacing: "0.16em", textTransform: "uppercase", color: second.accent, margin: 0 }}>{col.name}</p>
              <p className={serif} style={{ fontSize: "26px", fontWeight: 500, lineHeight: 1.25, margin: "16px 0 0" }}>
                {col.text}
              </p>
            </div>
          ))}
        </div>
        <p style={{ fontSize: "18px", lineHeight: 1.6, color: second.muted, margin: "40px 0 0", maxWidth: "36em" }}>{draft.lists.below}</p>
      </Band>

      <div
        data-test-control
        style={{
          display: shot || palettes.length < 2 ? "none" : undefined,
          position: "fixed",
          left: "50%",
          bottom: "16px",
          transform: "translateX(-50%)",
          zIndex: 50,
          ...(shot || palettes.length < 2 ? {} : { display: "flex" }),
          alignItems: "center",
          gap: "8px",
          padding: "8px",
          background: "rgba(10,14,16,0.9)",
          border: "1px solid rgba(255,255,255,0.16)",
          borderRadius: "999px",
          maxWidth: "calc(100vw - 32px)",
        }}
      >
        {palettes.map((item, i) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setIndex(i)}
            aria-pressed={i === index}
            title={item.name}
            style={{
              width: "40px",
              height: "40px",
              flex: "none",
              borderRadius: "999px",
              border: i === index ? `2px solid ${item.lead.accent}` : "2px solid transparent",
              background: item.lead.bg,
              color: item.lead.text,
              fontSize: "14px",
              cursor: "pointer",
            }}
          >
            {item.key}
          </button>
        ))}
        <span style={{ color: "#E2D7C9", fontSize: "13px", padding: "0 12px 0 4px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {p.name}
        </span>
      </div>
    </main>
  );
}
