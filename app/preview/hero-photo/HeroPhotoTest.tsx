"use client";

import Image from "next/image";
import { useState } from "react";
import FirstLightHero from "@/components/sections/FirstLightHero";
import { draftNote, palettes } from "./draft";

type Props = {
  wordmark: string;
  portraitAlt: string;
  serifClassName: string;
  sansClassName: string;
};

// Private test: Camden's photograph as the hero, the founder's note in the
// section below it, and a switch between palette variations.
export default function HeroPhotoTest({ wordmark, portraitAlt, serifClassName, sansClassName }: Props) {
  const [index, setIndex] = useState(0);
  const p = palettes[index];

  return (
    <main style={{ background: p.ground, minHeight: "100vh" }}>
      <FirstLightHero
        wordmark={wordmark}
        imageAlt=""
        imageSrc="/images/hero-dawn-lake.jpg"
        focus="44% 50%"
        ground={p.heroGround}
        wordmarkClassName={serifClassName}
      />

      <section style={{ background: p.ground, padding: "96px 24px 128px", transition: "background 240ms ease" }}>
        <div className="mx-auto grid max-w-[1104px] items-start gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] md:gap-16">
          <div>
            <div style={{ width: "64px", height: "1px", background: p.accent, marginBottom: "40px" }} />
            {draftNote.paragraphs.map((text, i) => (
              <p
                key={i}
                className={serifClassName}
                style={{
                  fontSize: i === 0 ? "clamp(24px, 2.6vw, 32px)" : "clamp(21px, 2vw, 25px)",
                  fontWeight: 500,
                  lineHeight: i === 0 ? 1.32 : 1.5,
                  color: i === 0 ? p.text : p.muted,
                  margin: i === 0 ? 0 : "32px 0 0",
                }}
              >
                {text}
              </p>
            ))}
            <p
              className={sansClassName}
              style={{
                fontSize: "13px",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: p.accent,
                margin: "40px 0 0",
              }}
            >
              {draftNote.signature}
            </p>
          </div>

          <div className="order-first mx-auto w-full max-w-[240px] md:order-none md:max-w-none">
            <div style={{ position: "relative", aspectRatio: "4 / 5", border: `1px solid ${p.rule}` }}>
              <Image
                src="/images/camden-headshot.jpg"
                alt={portraitAlt}
                fill
                sizes="(min-width: 768px) 400px, 240px"
                style={{ objectFit: "cover", objectPosition: "50% 20%" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Test control only. It does not ship. */}
      <div
        className={sansClassName}
        style={{
          position: "fixed",
          left: "50%",
          bottom: "16px",
          transform: "translateX(-50%)",
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "8px",
          background: "rgba(10,14,16,0.88)",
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
              borderRadius: "999px",
              border: i === index ? `2px solid ${item.accent}` : "2px solid transparent",
              background: item.ground,
              color: item.text,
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
