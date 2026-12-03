import type { Metadata } from "next";
import { Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";
import HomeMock from "./HomeMock";

// Private design mockup. Not linked, not indexed, not in the sitemap.
export const metadata: Metadata = {
  title: "Home Mockup — Pallume",
  robots: { index: false, follow: false },
};

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: ["400"], display: "swap" });

export default function HomeMockPage() {
  return <HomeMock serif={cormorant.className} sans={hanken.className} />;
}
