// TEST ONLY. Draft words and palettes for the private home page mockup.
// The words come from Camden's own words in the home page plan (11/27/2026)
// and from approved lines in content/siteContent.ts. None of this is approved
// page copy. Approved words live in content/siteContent.ts (Productization).

export const draft = {
  wordmark: "Pallume Overwatch",
  tagline: "Clarity for your business.",
  button: "Send me the date",
  // The webinar section sits right under the founder's note (Camden 11/29/2026 9:07 AM).
  // Stand-in words, taken from approved webinar answers in content/siteContent.ts.
  webinar: {
    label: "The free webinar",
    line: "The webinar is the free call. You'll see the whole system and get your questions answered live.",
    sub: "Leave your email, and I'll send you the date the day it's set.",
  },
  // Page names for the top bar (more of the menu shown, Camden 11/30/2026 8:48 PM).
  nav: ["About", "Webinar", "Consulting", "FAQ", "Contact"],
  note: {
    paragraphs: [
      "If you reach the end of the day exhausted with too little to show for it, if your task list paralyzes you instead of guiding you, if you treat everything as urgent and nothing that matters moves, I was exactly where you are.",
      "So I built Overwatch to solve these problems for myself. It's a system that decides what matters and what doesn't, and tracks everything for you. Since I built it, I don't wonder where to start my day. It's not just where my day starts. It's where I work all day.",
      "I founded Pallume Overwatch to share it with you.",
    ],
    signature: "Camden Bennett, founder",
  },
  callout: {
    line: "Overwatch: The system that works for you like a well-trained assistant.",
    sub: "It runs on Claude, in the Claude desktop app.",
  },
  badDay: {
    headline: "End of Day. Zero Accomplishments.",
    // Camden 11/30/2026 7:01 PM: "Maybe: End of Day. Zero Accomplishments. Sound Familiar?" Kept by Camden 12/03/2026 1:39 PM ("Yes, keep it"). Still a mockup line until Productization writes it to content/siteContent.ts.
    question: "Sound Familiar?",
    label: "Today",
    done: ["Answered every email", "Returned every call", "Said yes to everyone", "Handled what was loudest"],
    open: "Anything that mattered",
  },
  product: {
    eyebrow: "Overwatch, working",
    placeholder: "Your screen recording goes here. This picture is a stand-in.",
    result: "A printed piece that took 2 to 3 hours now takes 20 minutes, mostly my own decisions.",
  },
  lists: {
    headline: "Three lists, not one.",
    columns: [
      { name: "Now", text: "What to do now." },
      { name: "Waiting", text: "What waits on something else." },
      { name: "Ideas", text: "What is only an idea." },
    ],
    below: "Big jobs are cut into small parts. The next task is loaded with its next step.",
  },
};

// One tone is one band of the page. Each palette has a lead tone and a
// second tone, and the sections alternate between them.
export type Tone = { bg: string; surface: string; text: string; muted: string; accent: string; rule: string };
export type Palette = { key: string; name: string; lead: Tone; second: Tone };

const allPalettes: Palette[] = [
  {
    key: "A",
    name: "Deep teal and amber",
    lead: { bg: "#152629", surface: "#1F3336", text: "#E2DDD6", muted: "#9BA8A6", accent: "#BC9B65", rule: "#2B4347" },
    second: { bg: "#CFCAC4", surface: "#BEB9B3", text: "#152629", muted: "#44575A", accent: "#845941", rule: "#ACA69F" },
  },
  {
    key: "B",
    name: "Deep navy and coral",
    lead: { bg: "#12202D", surface: "#1B2D3D", text: "#E2D7C9", muted: "#AEBCC7", accent: "#E8927D", rule: "#2A3F52" },
    second: { bg: "#AEBCC7", surface: "#9DADB9", text: "#12202D", muted: "#33485A", accent: "#12202D", rule: "#8B9CA9" },
  },
  {
    key: "C",
    name: "Storm and wheat",
    lead: { bg: "#1B2426", surface: "#243236", text: "#DED4C7", muted: "#98A4A6", accent: "#C0AA89", rule: "#33474D" },
    second: { bg: "#274B59", surface: "#1F3D49", text: "#E6DDD0", muted: "#B4C2C6", accent: "#C0AA89", rule: "#3B6373" },
  },
  {
    key: "D",
    name: "Mist white and deep teal",
    lead: { bg: "#EAE7E1", surface: "#DDD8CF", text: "#18373F", muted: "#4A5E63", accent: "#9B6243", rule: "#CDB79C" },
    second: { bg: "#18373F", surface: "#214650", text: "#EAE7E1", muted: "#A9B8BB", accent: "#CDB79C", rule: "#2F5661" },
  },
  {
    key: "E",
    name: "Sand and deep sea",
    lead: { bg: "#DCD5CB", surface: "#CEC5B9", text: "#182D40", muted: "#3B3A36", accent: "#896A46", rule: "#B19E8D" },
    second: { bg: "#182D40", surface: "#213A51", text: "#DCD5CB", muted: "#9EA7A6", accent: "#B19E8D", rule: "#2E4960" },
  },
];

// Camden picked A (11/29/2026 9:06 AM: "i like A"). B to E stay above for reference.
export const palettes: Palette[] = allPalettes.filter((item) => item.key === "A");
