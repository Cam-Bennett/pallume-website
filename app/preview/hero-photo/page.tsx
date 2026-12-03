import type { Metadata } from "next";
import { Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";
import HeroPhotoTest from "./HeroPhotoTest";
import { nav, site2026 } from "@/content/siteContent";

// Private design test. Not linked, not indexed, not in the sitemap.
export const metadata: Metadata = {
  title: "Hero Photo Test — Pallume",
  robots: { index: false, follow: false },
};

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: ["400"], display: "swap" });

export default function HeroPhotoTestPage() {
  return (
    <HeroPhotoTest
      wordmark={nav.logo}
      portraitAlt={site2026.founder.imageAlt}
      serifClassName={cormorant.className}
      sansClassName={hanken.className}
    />
  );
}
