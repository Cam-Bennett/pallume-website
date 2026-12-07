import type { CSSProperties } from "react";
import { Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";
import { site2026 } from "@/content/siteContent";
import Footer from "@/components/sections/Footer";
import HomeMock from "./preview/home/HomeMock";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({ ...site2026.meta, path: "" });

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: ["400"], display: "swap" });

// The front page is the new home page from /preview/home (Camden, Mon 12/07/2026 8:32 AM: "Yes, replace it").
// Its words are test words in app/preview/home/draft.ts until Productization writes them to content/siteContent.ts.
// The page before this one is in git at a866370 (app/page.tsx).
export default function Home() {
  return (
    <>
      <HomeMock serif={cormorant.className} sans={hanken.className} live />
      {/* The footer takes the deep teal of this page (Camden 12/07/2026 1:50 PM). Other pages keep their own footer colour. */}
      <div style={{ "--night": "#152629", "--line": "#2B4347" } as CSSProperties}>
        <Footer />
      </div>
    </>
  );
}
