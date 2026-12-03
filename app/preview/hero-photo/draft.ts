// TEST ONLY. Draft words for the private hero photo test, assembled from
// Camden's own words (home page plan, 11/27/2026). Not approved copy.
// Approved words live in content/siteContent.ts, which Productization writes.
export const draftNote = {
  paragraphs: [
    "If you reach the end of the day exhausted with too little to show for it, if your task list paralyzes you instead of guiding you, if you treat everything as urgent and nothing that matters moves, I was exactly where you are.",
    "So I built Overwatch to solve these problems for myself. It's a system that decides what matters and what doesn't, and tracks everything for you. Since I built it, I don't wonder where to start my day. It's not just where my day starts. It's where I work all day.",
    "I founded Pallume to share it with you.",
  ],
  signature: "Camden Bennett, founder",
};

// Palette variations from Camden's mood board palette pins (11/28/2026).
export type Palette = {
  key: string;
  name: string;
  heroGround: string; // the colour the photo fades into
  ground: string; // the note section background
  text: string;
  muted: string;
  accent: string;
  rule: string;
};

export const palettes: Palette[] = [
  { key: "A", name: "Deep teal and amber", heroGround: "#152629", ground: "#152629", text: "#CFCAC4", muted: "#8E9A98", accent: "#BC9B65", rule: "#1F3336" },
  { key: "B", name: "Deep navy and coral", heroGround: "#12202D", ground: "#12202D", text: "#E2D7C9", muted: "#AEBCC7", accent: "#E8927D", rule: "#243748" },
  { key: "C", name: "Storm and wheat", heroGround: "#1B2426", ground: "#1B2426", text: "#DED4C7", muted: "#93A0A3", accent: "#C0AA89", rule: "#274B59" },
  { key: "D", name: "Mist white and deep teal", heroGround: "#18373F", ground: "#EAE7E1", text: "#18373F", muted: "#4A5E63", accent: "#9B6243", rule: "#CDB79C" },
  { key: "E", name: "Sand and deep sea", heroGround: "#182D40", ground: "#DCD5CB", text: "#182D40", muted: "#3B3A36", accent: "#896A46", rule: "#B19E8D" },
];
