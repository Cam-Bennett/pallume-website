// All site copy lives here. Never hardcode strings in components.

export const nav = {
  logo: "Pallume",
  links: [
    { label: "About", href: "/about" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Reviews", href: "/reviews" },
    { label: "The Work", href: "/the-work" },
    { label: "FAQ", href: "/faq" },
  ],
  cta: "Apply Now",
  ctaHref: "/apply",
};

// ARCHIVED: "Your own AI execution system." + "Built by a coach. Running every morning."
// Moved out of hero — available for reuse in mechanism/how-it-works section
export const heroArchived = {
  headline: "Your own AI execution system.",
  subheadline: "Built by a coach. Running every morning.",
};

export const hero = {
  eyebrow: "THE PALLUME METHOD — FOUNDATION · DIAGNOSIS · SYSTEM · TRANSFER",
  headline: "You start every week knowing exactly what matters. By Thursday it looks nothing like the plan.",
  subtitle:
    "That's not a discipline problem. That's a design problem. Pallume builds the execution architecture your ambition has been missing.",
  ctaPrimary: "See If You Qualify",
  featureStrip: [
    "60-75 min intake interviews",
    "Weekly coaching reviews",
  ],
};

export const empathy = {
  headline: "Here's what your day is actually costing you.",
  paragraphs: [
    "It's a moment most business owners recognize. 4pm. You've been working since 7. You're exhausted. And when you try to name what actually moved forward today — you struggle.",
    "Accountability coaching helps. It only works on the days you meet.",
    "Emails answered. Fires put out. Questions fielded. The reactive layer of the business got your full attention and your best hours.",
    "The work that would have actually mattered — the proposal, the strategy, the thing you've been trying to carve out two hours for — is still where it was this morning.",
    "That's what happens when capable people have no architecture protecting their most important work from everything else competing for it.",
  ],
  emphasizedIndex: 1,
};

export const practiceRequirement = {
  eyebrow: "ONE THING TO UNDERSTAND BEFORE YOU APPLY.",
  paragraphs: [
    "The system works because you work it.",
    "The morning check-in is the raw material. What you put into it — your actual thinking, your real priorities, your honest assessment of where you are — is what the AI pattern-recognizes from. A half-effort check-in produces half-effort pattern recognition. The coaching response Camden sends each week is only as precise as the data you gave the system that week.",
    "This isn't a passive system. It doesn't run in the background while you do other things. It runs in ten minutes every morning because you sit down and run it.",
    "Clients who treat the check-in as a checkbox don't get results. Clients who treat it as the most important ten minutes of their day do.",
  ],
  closingLines: [
    "If that's a problem — this isn't the right fit.",
    "If that's obvious — keep reading.",
  ],
};

export const priorAttempts = {
  eyebrow: "YOU'VE ALREADY TRIED TO FIX THIS.",
  paragraphs: [
    "You downloaded the apps. Set up the system. Used it for two weeks.",
    "The time-blocking. Color-coded calendar. Protected blocks that evaporated the first time someone needed something.",
    "The accountability partner. Good intentions. Both of you got busy.",
    "You hired a coach. Valuable sessions. The momentum didn't last.",
    "The journal. The notebook. The sticky notes on the monitor. The running task list that became its own source of anxiety.",
    "None of it held — not because you didn't commit to it, but because none of it was built around how you actually work. Every system you've tried was designed for a generic person. At the first point it didn't match your specific patterns, your specific business, your specific week — it broke.",
    "That's not a failure of discipline. That's a design problem. You were using the wrong tool for the job.",
  ],
};

export const costOfInaction = {
  eyebrow: "WHAT THE GAP COSTS",
  label: "WHAT THE GAP COSTS",
  headline: "The math on wasted execution",
  stats: [
    {
      number: "$300K",
      label: "What a $1M operator's strategic time is worth annually",
      description:
        "For a solo operator doing $1M, the operator's time could realistically be worth $300K. That's the strategic capacity — the work only you can do.",
    },
    {
      number: "70%",
      label: "Time in reactive mode",
      description:
        "Most operators spend the majority of their week in reactive mode. If even half your week goes to reactive work, the strategic capacity you're actually deploying is a fraction of what's available.",
    },
    {
      number: "$90K+",
      label: "Annual value in the gap",
      description:
        "A conservative estimate of annual value sitting in the gap between what you planned to do and what actually happened. Not lost revenue — lost leverage.",
    },
  ],
  paragraphs: [
    "Most business owners underestimate the execution gap because they measure effort, not output.",
    "Here's a different way to look at it. If your strategic capacity is worth $300,000 a year and you're deploying 70% of it — the gap is $90,000. Not because the strategy is wrong. Because the execution layer underneath it is leaking.",
    "That number lives somewhere specific. In the follow-up that didn't happen. The proposal that went out a week late. The initiative that never got two consecutive hours of focused work. The hire you haven't had time to think through properly.",
    "Every week the infrastructure problem stays unsolved, the gap compounds. Not dramatically — just steadily. The same way a slow leak drains a tank.",
    "At $1,000 a month for three months (recommended baseline), Pallume costs $3,000. If it closes 20% of a $90,000 execution gap, the return is $18,000. If it closes half — the math becomes obvious.",
    "The question isn't whether you can afford it. It's what it costs to leave the gap open for another year.",
  ],
};

export const proofInsight = {
  quote:
    "Most of my clients come in describing the wrong problem. Design tools, marketing help, bookkeeping fixes — none of those are the actual issue. The intake process exists because people describe symptoms, not root causes. Finding the actual problem is the first move.",
};

// Journal product section content — TBD (name decision pending)

export const pathSelector = {
  label: "The Diagnostic",
  headline: "Is the problem you, your business, or both?",
  subhead: "This question opens the door. Your answer shapes everything we build.",
  paths: [
    {
      id: "A",
      color: "#DC2626",
      title: "The Person",
      description:
        "One person. One system. Built around your goals, your patterns, and whatever your life contains — business, personal, or both. The system captures what's in your head and finds the patterns across all of it.",
      cta: "This sounds like me →",
    },
    {
      id: "B",
      color: "#2563EB",
      title: "The Business",
      description:
        "For teams of up to three people in the same business. The problem requires building systems for more than one person. Your people are capable — the workflows, communication, and execution layer underneath them isn't. You need a diagnostic and systems your team can actually run.",
      cta: "This sounds like me →",
    },
    {
      id: "C",
      color: "#7C3AED",
      title: "Custom",
      description:
        "If your situation doesn't fit PATH A or PATH B, PATH C is a fully custom engagement scoped during intake. The scope, structure, and deliverables are built around your specific situation — not a template. Custom research briefs, strategic documents, knowledge bases, and systems are designed from scratch when your situation calls for it.",
      cta: "Tell me about your situation →",
    },
  ],
};

export const identityFrame = {
  eyebrow: "WHO THIS IS FOR — AND WHO IT ISN'T.",
  intro: [
    "Pallume is for those who know how to work hard. The people who get the most from this system are already capable, already motivated, and already aware of the gap between what they're producing and what they're capable of.",
    "What they don't have is the architecture underneath their effort.",
  ],
  forYouLabel: "This is for you if:",
  forYou: [
    "You run a service business and your strategy is solid — execution is where it breaks down",
    "You're highly self-aware but perpetually behind your own potential",
    "You've read the frameworks, understand the principles, and can't consistently apply them alone",
    "You want a system, not a cheerleader",
    "You've already tried the standard solutions and found them too shallow for the actual complexity of running a business",
  ],
  notForYouLabel: "This is not for you if:",
  notForYou: [
    "You want someone to do the work for you",
    "You're looking for motivation or inspiration — you don't have a motivation problem",
    "You're not willing to show up for a system consistently",
    "You're in the \"I'll get to this eventually\" stage of your business",
  ],
  closing: "If you fit the first list and not the second — this is the right fit for you.",
};

export const pallumeMethod = {
  eyebrow: "THE PALLUME METHOD",
  headline: "Foundation. Diagnosis. System. Transfer.",
  subhead: "Four stages. Every engagement follows this arc — from infrastructure to independence.",
  stages: [
    {
      number: "01",
      name: "Foundation",
      description:
        "Your system is configured before anything else moves. Custom journal delivered, daily habit established, first system live. The foundation has to hold before the next layer goes on.",
    },
    {
      number: "02",
      name: "Diagnosis",
      description:
        "The problem you describe and the problem the data reveals are rarely the same. Intake, deep-dive interview, and targets set. Everything built after this traces back to what we find here.",
    },
    {
      number: "03",
      name: "System",
      description:
        "Your AI runs in your real work. Refined weekly against actual data. Patterns get named, targets get movement, and the system sharpens every week you use it.",
    },
    {
      number: "04",
      name: "Transfer",
      description:
        "You build your second system yourself — same methodology, Camden advising rather than constructing. You launch when you can operate independently. That's the point.",
    },
  ],
};

export const mechanism = {
  eyebrow: "WHY NOTHING CLOSED THE GAP.",
  bodyPart1: [
    "Every system you've tried operated at the wrong layer. Not the wrong idea — the wrong architecture.",
    "You need something that runs at your actual working cadence. Daily, not monthly. Something that retains context across weeks and months — not just within a single session. Something that accumulates enough data about your specific patterns to name the loop you're living inside when you can't see it yourself.",
    "That's what doesn't exist in any tool, app, or coaching model you've already encountered.",
  ],
  reveal: "YOUR OWN AI EXECUTION SYSTEM. BUILT BY A COACH. RUNNING EVERY MORNING.",
  bodyPart2: [
    "Pallume is a custom Claude project configured around how you specifically work — your goals, your values, your decision framework, your resistance patterns, and the specific ways you consistently get stuck.",
    "Not a template. A configuration built from a 60–75 minute deep-dive interview about you.",
    "This works across industries because it's built around how you operate — your patterns, your decisions, your avoidance loops — not your field. The AI doesn't need to know construction or finance. It needs to know you.",
    "It runs inside your own account. It retains everything. It knows what you said you'd do last Tuesday. It knows the project you've been pushing to next week for a month. It catches the contradictions between what you say you want and what you're actually spending your time on — and it surfaces them without ego, without agenda, and without letting you off the hook.",
    "Camden reviews your weekly summary once per week. He reads what the AI surfaced, identifies what it missed, and adjusts the system accordingly. That human interpretation layer — applied to weeks of your actual behavioral data — is what no tool or coach replicates on their own.",
    "The system gets sharper the longer you use it. Month one, it knows your goals. Month two, it knows your patterns. Month three, it's running your task triage, your decision framework, your morning ritual, and whatever your work actually demands.",
    "It starts with 10 minutes every morning. That's the entry point. The ceiling is the size of your work. Here's a look at the simple interface where it all happens, plus a sample of the feedback you can expect.",
  ],
};

export const howItWorks = {
  label: "How It Works",
  headline: "Three steps. Every path.",
  steps: [
    {
      number: "01",
      title: "Build",
      description:
        "You complete an intake form. Camden uses your responses to generate custom interview questions. The interview is about an hour via video call, phone or in person. From that recording, he builds your system: Project Instructions, an Interview Summary with coaching feedback, and a Setup Email. The system is yours from day one.",
    },
    {
      number: "02",
      title: "Deploy",
      description: [
        "Your AI system lives in your own Claude account. You own it — it's not a subscription to someone else's platform.",
        "The morning check-in takes 10 minutes. You open the system, type the time and date, and say: Let's run a journal. A gratitude entry. A brain dump of whatever's creating noise. A stream of consciousness that captures what's actually on your mind. A rotating daily theme. The session ends with the specific things you need to protect time for today.",
        "The system knows your history. Every conversation builds on the last.",
      ],
    },
    {
      number: "03",
      title: "Refine",
      description:
        "Once a week, it generates a weekly summary. You send that summary to your coach. The coach reads it, identifies the patterns the AI surfaced, and sends coaching feedback — what's working, what the data shows you're avoiding, and what the system needs to handle better. When it's appropriate, the system is adjusted.",
    },
  ],
};

export const features = {
  label: "What You Get",
  headline: "Pallume. Your personal execution system.",
  subhead:
    "Six capabilities. All running from a single morning check-in.",
  cards: [
    {
      title: "Your Morning Log",
      description:
        "Capture your day before it captures you. Brain dump. Open tasks. Unfinished decisions. Ideas that'll disappear if you don't write them down. 10 minutes of structure that clears your head and sets your priority. This isn't journaling — it's a daily ops brief. And the AI reads every word.",
      whichMeans:
        "You stop starting the day in reactive mode. The first 10 minutes produce a clear priority — and that priority protects the next two hours.",
    },
    {
      title: "See What You Can't See",
      description:
        "The AI catches contradictions between what you say you want and what you're actually doing. Avoidance patterns. Momentum trends. Energy cycles. The things you consistently skip, delay, or rationalize away — surfaced automatically.",
      whichMeans:
        "The patterns that have been costing you time and output for months get named. You can't fix what you can't see. The system sees it.",
    },
    {
      title: "Execution That Doesn't Flinch",
      description:
        "Missed a commitment? It notices. Avoiding the hard thing? It says so. But it also catches wins you'd overlook, reinforces momentum when you're building it, and reminds you of past efforts paying off right now. Brutal honesty. Genuine encouragement. Both.",
      whichMeans:
        "The structure holds even when your motivation doesn't. You get called out by a system you built yourself — which lands differently than being called out by another person.",
    },
    {
      title: "Capture Everything. Do What Matters.",
      description:
        "Ideas, tasks, and decisions — captured before they're gone. Then the AI triages by impact using your decision framework. Highest-leverage actions rise. Busy work gets flagged. What to delegate, defer, or delete becomes obvious.",
      whichMeans:
        "Nothing falls through the cracks. The task list stops being a source of anxiety and starts being a ranked action sequence.",
    },
    {
      title: "Decide Faster. Decide Better.",
      description:
        "Describe any opportunity or situation. The AI runs it through your stated goals and personal values. Returns a recommendation filtered through what matters to you — not generic advice from someone who doesn't know your business.",
      whichMeans:
        "Which means: You stop second-guessing decisions that should be clear. The system filters every choice through what you've already decided matters.",
    },
    {
      title: "Proof You're Moving",
      description:
        "Weekly AI-generated reports tracking entries, wins completed, patterns identified, and gaps. Hard data on what's actually happening — not how it feels. Your coach reviews these and adjusts the system. You own the data.",
      whichMeans:
        "You stop measuring your week by how busy it felt. You measure it by what actually moved. The data shows you where the execution gap is closing — and where it isn't.",
    },
  ],
  progressiveDeployment: {
    headline: "The system starts small. That's the point.",
    body: [
      "Stage 1 is one habit: a 10-minute morning check-in. Nothing else is added until that's established. No new dashboards. No tech stack to configure. If you can type a text message, you can do this.",
      "Every system you've abandoned failed for the same reason — it gave you everything at once. This one doesn't. Complexity is added as you level up, when the foundation is proven, not before.",
    ],
    weeks: [
      "Stage 1: Daily check-in and pattern recognition.",
      "Stage 2: Priority filtering and decision support added.",
      "Stage 3: Strategic modules and deeper pattern analysis.",
      "By Stage 3, the system is running your task triage, your decision framework, your pattern recognition, and whatever your work actually demands. Most clients are fully operational by month three. We recommend a minimum of three months — the minimum commitment is two.",
    ],
    closing:
      "The check-in doesn't replace protected time. It produces it. Ten minutes of structured focus that ends with a clear priority for the next two hours. That's the whole mechanism.",
  },
};

export const whatItsNot = {
  label: "Clear Expectations",
  headline: "What this is not.",
  rows: [
    {
      left: "Not a course.",
      right:
        "An operational system you use daily. It works because you use it — not because you finished it.",
    },
    {
      left: "Not a chatbot.",
      right:
        "Configured with your goals, values, and operating principles. It knows your business because your coach built it that way.",
    },
    {
      left: "Not a template.",
      right:
        "Every deployment is custom-built from a deep-dive interview. No two systems are the same.",
    },
    {
      left: "Not just software.",
      right:
        "The AI handles daily accountability. Your coach handles strategic direction. You get both.",
    },
    {
      left: "Not theoretical.",
      right:
        "Every framework was built and tested inside an actual business before it was ever offered to a client. The same system Camden runs daily.",
    },
  ],
};

export const practitionerProof = {
  label: "Built by a Practitioner",
  headline: "Tested on the founder first. Then on clients.",
  paragraphs: [
    "I built this system for myself before I offered it to anyone. I was ending many days exhausted with little to show for it — responsive to everyone, in control of nothing. The system was the solution to my own problem.",
    "I ran it on myself and developed it for months. Protected deep work time. Controlled working environment. Weekly review. When I began having consistently directed days instead of reactive ones, I started building it for others.",
    "That's not a credential. That's a requirement. I won't coach someone through something I haven't lived.",
  ],
};

export const clientProof = {
  label: "Client Proof",
  headline: "What happens in the first 30 days.",
  subhead:
    "The system runs inside Claude — an AI platform your coach configures specifically for you. Here's what clients experience.",
  cards: [
    {
      eyebrow: "WEEK 1",
      eyebrowColor: "#DC2626",
      headline: "The Pattern Named",
      body: "The AI identified an avoidance loop across four consecutive journal entries. The client had been living inside it for months and couldn't see it from the inside. Her coach named it. She changed it.",
    },
    {
      eyebrow: "5 DAYS",
      eyebrowColor: "#7C3AED",
      headline: "Research to Contract",
      body: "Client researched a negotiation tactic on Monday. Applied it to a live counter-offer on Friday. Got the contract. One week from learning to earning.",
    },
    {
      eyebrow: "WEEK 1",
      eyebrowColor: "#DC2626",
      headline: "The 2:30am Problem",
      body: "Financial anxiety was waking her at 2:30am. The first week of journaling named the avoidance loop causing it. She'd been living inside it for months. Naming it was the beginning of breaking it.",
    },
    {
      eyebrow: "WEEK 1",
      eyebrowColor: "#DC2626",
      headline: "She Extended It Herself",
      body: "In her first week, she found a gap in her own system, fixed it without help, then built a new accountability feature no one asked for. She upgraded her account the same week. All unprompted.",
    },
    {
      eyebrow: "WEEK 2",
      eyebrowColor: "#06B6D4",
      headline: "$14,000 a Year. Unbudgeted.",
      body: "Two weeks of journaling revealed she was performing 90 minutes of duties outside her job description every morning before her actual work began. The organization had no idea. Now it's a board conversation.",
    },
    {
      eyebrow: "WEEK 4",
      eyebrowColor: "#7C3AED",
      headline: "The Leverage Was Already There",
      body: "Sponsor commitments tripled in a single activated call session. The opportunity existed before the system. The system got her to use it.",
    },
  ],
};

// Coaching-era testimonials removed 11/17/2026 (D-432, applying D-392). Reviews come from the first
// Overwatch users; until then the list is empty and the Testimonials component renders nothing.
export const testimonials = {
  label: "WHAT CLIENTS SAY",
  // The two coaching-era reviews removed from the live site (Camden 11/22/2026 12:17 PM, "Yes, remove them now";
  // the coaching era is retired, D-392). Overwatch reviews go here once they exist.
  items: [] as { paragraphs: string[]; name: string; title: string; homepageQuote?: string }[],
};

export const founder = {
  label: "About Camden",
  headline: "Camden Bennett",
  imageSrc: "/images/camden-headshot.jpg",
  imageAlt: "Camden Bennett, founder of Pallume",
  bio: [
    "I know what it looks like to end every day exhausted with nothing moved forward. I lived that pattern for years — available to everyone, responsive to everything, in control of nothing.",
    "15 years in the Navy — first as a Diver, then as an Intelligence Officer. Both jobs run on the same structured requirements: accurate information, clearly interpreted, acted on by strict guidelines and SOPs. I came back to Wyoming after 20 years away, started running the #1 real estate brokerage in Sublette County, and now had the freedom to manage my own time and direct my own efforts. Without the strict military structure I was used to, I came face to face with the ugly reality of reactive mode for the first time. Pallume is my response.",
    "What changed wasn't a book or a framework. It was building a system from scratch — around my specific goals, my actual patterns, and the ways I consistently got stuck — then running it every morning until the evidence showed up in my days. I deployed it on myself before I offered it to anyone else.",
  ],
  pullQuote: "I won't coach someone through something I haven't lived.",
};

export const qualifierForm = {
  label: "See If You Qualify",
  headline: "Apply for a Discovery Call.",
  subhead: "Nine questions. Takes five minutes. Camden reviews every application personally.",
  steps: [
    {
      id: "businessContext",
      question: "What type of business do you run, and approximately what's your annual revenue?",
      type: "textarea" as const,
      placeholder: "",
    },
    {
      id: "path",
      question: "Is the problem primarily personal, organizational, or both?",
      type: "single-select" as const,
      options: [
        { label: "More personal — habits, focus, execution", value: "A" },
        { label: "More business — operations, team, systems", value: "B" },
        { label: "Both — it's all connected", value: "A_both" },
        {
          label: "I lead a larger team or organization — my situation needs a custom conversation",
          value: "C",
        },
      ],
    },
    {
      id: "executionGap",
      question: "What is the single biggest execution gap in your business right now?",
      type: "textarea" as const,
      placeholder: "",
    },
    {
      id: "priorAttempts",
      question: "What have you already tried to close that gap?",
      type: "textarea" as const,
      placeholder: "",
    },
    {
      id: "motivation",
      question: "Why is now the right time to address this?",
      type: "textarea" as const,
      placeholder: "",
    },
    {
      id: "contact",
      question: "Name and email.",
      type: "contact" as const,
      namePlaceholder: "Your name",
      emailPlaceholder: "your@email.com",
    },
  ],
  backLabel: "Back",
  nextLabel: "Next",
  submitLabel: "Submit Application",
  confirmationMessage:
    "Camden reviews all applications personally and responds within one business day. If it looks like a fit, you'll receive a link to schedule a 20-minute discovery conversation — not a sales call. A real conversation about whether Pallume is the right tool for your situation.",
};

export const cta = {
  headline: "Ready to stop carrying everything in your head?",
  description:
    "Pallume works with a limited number of clients at a time. Nine questions. Takes five minutes. Camden reviews every application personally and responds within one business day.",
  buttonLabel: "Apply Now",
  trustLine: "You own your account. You own your data. No lock-in. No black box.",
  contact: "",
};

export const footer = {
  logo: "Pallume",
  links: [
    { label: "About", href: "/about" },
    { label: "Pricing", href: "/pricing" },
    { label: "The Work", href: "/the-work" },
    { label: "FAQ", href: "/faq" },
    { label: "Apply", href: "/apply" },
    { label: "Pallume Journal Lite", href: "/pallume-light" },
    { label: "Privacy", href: "/privacy-policy" },
    { label: "Terms", href: "/terms-of-service" },
  ],
  email: "camden@pallume.com",
  location: "Pinedale, Wyoming",
};

export const about = {
  meta: {
    title: "About Camden Bennett — Pallume",
    description:
      "Camden Bennett built Pallume for himself before offering it to clients. 15 years in the Navy. Real estate broker. Founder of an AI execution system that runs every morning.",
  },
  section1: {
    eyebrow: "ABOUT CAMDEN",
    headline: "You already know what needs to happen. Something keeps getting in the way.",
    paragraphs: [
      "If you're reading this, you probably know exactly what needs to happen in your business this week. You've known for a while. The problem isn't clarity — it's that everything else keeps eating the hours you need to do it.",
      "That was my life for years. I was the managing broker of the top-producing brokerage in Sublette County. I knew what would grow the business — email outreach, strategic planning, the high-ROI work that compounds over time. I knew exactly what those were. I just couldn't get to them.",
      "Every day I showed up intending to move something forward. By the end of it, I'd handled interruptions, answered questions, responded to emails, and put out whatever fires had started. The reactive layer of the business consumed everything. The work that actually mattered kept getting pushed.",
      "The cost wasn't measurable in dollars. It was measured in the accumulation of things I knew I should be doing that I never got to. The stress of knowing the gap was widening. The exhaustion of working hard while feeling perpetually behind.",
      "I didn't recognize it as a systems problem for a long time. I thought I needed more discipline. I tried using headphones to shut out office activity, earlier start times, notebooks, multiple calendars running simultaneously, productivity books, task list apps, unstructured AI tools. Some of it helped briefly. None of it lasted.",
      "The shift came when I understood what was actually happening: context switching was destroying my capacity to do meaningful work, and I had no architecture protecting the time that mattered from everything competing for it.",
      "So I built one.",
    ],
    imageSrc: "/images/camden-headshot.jpg",
    imageAlt: "Camden Bennett, founder of Pallume",
  },
  section2: {
    eyebrow: "THE BACKGROUND",
    headline: "Different domain. Identical mechanism.",
    paragraphs: [
      "I grew up in Wyoming. Joined the Navy at 19 and spent a total of 15 years there.",
      "My first job was as a Navy Diver — underwater inspections, hull cleanings, repairs on ships and submarines, work inside ballast tanks, occasional light salvage. It's a job that demands precision and focus in unforgiving conditions.",
      "I earned a dual bachelor's degree in English and Anthropology between tours, which led to a commission as an Intelligence Officer. I deployed on the USS JOHN C STENNIS (CVN-74) on the admiral's staff. My job was to monitor the maritime environment for threats and brief decision-makers accurately enough that they could act with confidence.",
      "In intelligence work, the goal isn't just to gather information — it's to synthesize it into something actionable. Bad analysis, delivered with confidence, gets people hurt. You learn to distinguish signal from noise. You learn that the quality of a decision is only as good as the clarity of the information feeding it.",
      "That's the same skill at the core of Pallume. A weekly journal surfaces raw data. Pattern recognition finds what matters inside it. The coaching response turns that into a decision the client can act on. Different domain. Identical mechanism.",
      "I came back to Wyoming when it was time to leave the Navy. My connections were here. My real estate career opportunity was here. I became the managing broker of the top-producing brokerage in Sublette County — and that's when the execution problem I'd been managing finally outran me.",
    ],
  },
  section3: {
    eyebrow: "HOW I WORK NOW",
    headline: "What a morning actually looks like.",
    paragraphs: [
      "I'm up by six. I work out three or four days a week. I fast until lunch most weekdays. Coffee, supplements for cognitive function, electrolytes, music. I read my Bible.",
      "Then I open Pallume Journal in Claude, type the time and date, and say: Let's run a journal.",
      "Ten minutes. Designed for focus and idea capture. The system walks me through it:",
      "A gratitude entry. One thing.",
      "A brain dump of whatever's creating noise — worries, anxieties, unresolved things. Getting them out of my head clears space for actual work.",
      "A stream of consciousness: ideas, impressions, observations about ongoing business, things I want to accomplish. Unfiltered. The AI reads all of it.",
      "A rotating daily theme. Every day of the week has a different focus. One day I identify someone who helped me and reach out to thank them. Another day I evaluate what I'm giving time to that doesn't deserve it, and decide what replaces it.",
      "The journal ends with the specific things I need to protect uninterrupted time for. It calls me out where I'm falling short of my own standards and affirms when I'm meeting them. By the time I close the check-in, I know exactly what I'm doing next and why.",
      "But this is just the beginning. The system expands indefinitely from here.",
      "The journal stays open. It becomes the working surface for the rest of the day. From inside it, I triage my task list, manage my calendar, and connect to Gmail. I use it to plan my week every Sunday evening.",
      "The same system integrates with Notion, where the architecture for every project I'm running lives — clients, transactions, open loops, complex projects, strategic planning. When something needs to be built or tracked, Claude builds it here. When a decision gets made, Claude logs it here. Nothing lives only in my head.",
      "On days when the work demands it, Claude Code runs alongside me — building automations, pushing to databases, updating websites, handling the technical layer of the business without interrupting what I'm doing. All directed by plain English inputs. Claude Cowork handles recurring workflows in the background. Agentic processes run parallel to my work without requiring significant attention. By the end of the day, a meaningful amount of what needed to happen has happened — some of it because I did it, some of it because the system did.",
      "There was no doubt where I needed to go to re-engage after any interruption. Everything was tracked here. A lot of it was done right here.",
      "The Pallume Journal is one project. The project architecture inside Claude grows with your work — as your systems mature, new projects get added, each one handling a specific domain of your business or life. The journal is the entry point. The ceiling is the size of your work.",
      "The system I run now is the same system I build for every client. I deployed it on myself before the first client went live. I won't coach someone through something I haven't lived.",
    ],
  },
  section4: {
    eyebrow: "WHAT THIS PRODUCES",
    headline: "The activation problem is real. The system solves it.",
    paragraphs: [
      "Most clients don't have a knowledge problem. They know what they should be doing. They have a list. They understand strategy.",
      "What they don't have is a system that gets them to act on what they already know — consistently, at the right time, without requiring a fresh act of willpower every morning.",
      "The pattern I see consistently: the work that matters is usually not far away. What's missing is the architecture that makes doing it the default. The journal surfaces it. The pattern recognition names it. The coaching response turns it into action.",
      "The clients who take it seriously close the gap. Not because of motivation. Because the system holds when the motivation doesn't.",
    ],
  },
  section5: {
    eyebrow: "WHY THIS WORKS",
    headline: "The system gets sharper. So does the coach.",
    paragraphs: [
      "Every client engagement teaches me something about how execution breaks down — and how to build systems that hold. The frameworks I use today are better than the ones I used six months ago because they've been pressure-tested across industries, business sizes, and personality types.",
      "But the core hasn't changed: I run the same system I build for clients. Every morning. That's not a sales line. It's an operational requirement. A coach who doesn't use their own system is selling theory.",
    ],
    byline:
      "Camden Bennett — Founder, Pallume. Broker, #1 brokerage in Sublette County. 15 years U.S. Navy.",
  },
  cta: {
    transitionLine: "If this sounds like someone you'd work with, start with nine questions.",
    buttonLabel: "See If You Qualify",
    buttonHref: "/#qualifier",
  },
};

export const faq = {
  eyebrow: "COMMON QUESTIONS",
  headline: "Before you decide.",
  items: [
    {
      question: "What is Pallume?",
      answer: [
        "Pallume builds custom AI execution systems for business owners and individuals. The system — called Pallume Journal — is configured around your specific goals, patterns, and the ways you consistently get stuck. It runs in your own Claude account every morning. Your coach reviews your progress weekly and adjusts the system over time. It's not an app, not a course, and not a template. Every deployment is custom.",
        "The coaching layer is backed by over a dozen research documents and tested against real client data — weekly Pallume Journal updates analyzed across months of engagements. The pattern recognition isn't guesswork. It's documented.",
      ],
    },
    {
      question: "What is Pallume Journal?",
      answer: [
        "A custom AI system — built from a deep-dive interview about how you specifically work — that runs inside your own Claude account. You use it every morning in a 10-minute check-in. It tracks your priorities, catches your patterns, and holds you accountable to what you said matters. Camden reviews your data weekly and adjusts the system as it learns you. Over time, it naturally becomes the centerpiece of your daily work and planning.",
        "You own the account. You own the data. The system keeps running whether you continue coaching or not.",
      ],
    },
    {
      question: "How is this different from hiring a coach?",
      answer: [
        "Traditional coaching produces insights. Valuable ones. But insights without daily structure fade within days.",
        "Pallume produces a system that operates between sessions — a daily check-in that captures what's actually happening in your work, surfaces the patterns your coach needs to see, and keeps the priorities Camden identified with you in front of you every morning.",
        "The system requires your engagement. That's not a caveat — it's the mechanism. What's different from a journal or a coaching call is what happens with your engagement: it gets read, analyzed, and responded to every week. The data accumulates. The coaching gets more precise over time because it's built on weeks or months of your actual behavioral data, not a 50-minute snapshot.",
      ],
    },
    {
      question: "I've tried execution systems before. They didn't stick.",
      answer: [
        "They didn't stick because they were designed for a generic person and deployed all at once.",
        "Generic systems break at the first point they don't match how you actually work — your energy patterns, your interruption reality, your specific failure modes. Pallume starts with a 60–75 minute interview specifically to find those points before building anything. The system is configured around what that conversation reveals, not around a template.",
        "It also starts small. Week 1 is one habit: a 10-minute morning check-in. Nothing else is added until that's established. The system earns its complexity — it doesn't front-load it.",
        "If you've abandoned every other system you've tried, that's not evidence that you can't do this. It's evidence that none of them were built for you.",
      ],
    },
    {
      question: "Isn't this just ChatGPT? I could do this myself.",
      answer: [
        "You could. It won't remember last Tuesday.",
        "The difference isn't AI capability — it's configuration, context, and coaching. Pallume Journal is built from an hour-long interview about how you specifically work. It retains everything across your entire engagement. It knows your goals, your avoidance loops, and what you committed to last week.",
        "Then there's the human layer. Camden reads your weekly data, identifies what the AI surfaced and what it missed, and adjusts the system. No self-configured prompt replicates that.",
      ],
    },
    {
      question: "Do I need to know how to use AI?",
      answer: [
        "No. Camden builds the entire system and sends a setup walkthrough. You don't configure anything. You interact with it the same way you'd type a text message or a word processing document — you type what's on your mind, and it responds. There's no software to install, only a very basic interface to learn, and minimal settings to configure. If you can use common software, you can use this.",
      ],
    },
    {
      question: "What tools do I need?",
      answer: [
        "Assuming you already have a computer, only one.",
        "Claude is the AI platform the system runs in. Camden configures it — you just use it. That's all you need to start.",
        "If you want to add persistent memory for tasks, leads, finances, and goals later, Notion connects as a second layer. You access it through conversation, not a dashboard. Most clients start with Claude only and add Notion as the system grows.",
      ],
    },
    {
      question: "How long before the system feels natural?",
      answer: [
        "The first week starts the habit: a 10-minute morning check-in. Nothing more is added until that's established.",
        "Most clients feel the difference within the first few days — not because anything dramatic has changed, but because starting the day with a clear priority changes how the rest of it goes. Reactive mode doesn't disappear. It just loses its grip on your entire schedule.",
        "Week 2 might add a layer. Week 4 might add another. By month two, the configuration reflects weeks of your actual patterns — something a generic template can never do.",
      ],
    },
    {
      question: "How much time does this take each day?",
      answer: [
        "The morning check-in takes 10 minutes. The weekly summary takes about 5 minutes to generate and send. The system grows as you lean into it, and this question will switch from \"How much time does it take,\" to, \"How much time will this save?\"",
      ],
    },
    {
      question: "What happens in the first week?",
      answer: [
        "Before the interview, you complete an intake form. Camden uses your responses to generate a custom set of interview questions specific to your situation — not a generic questionnaire.",
        "The interview is about an hour. Camden asks everything the form surfaced, goes deeper where the situation warrants it, and records the whole conversation.",
        "Within 48–72 hours you receive three things: your Project Instructions — the configuration that makes the system yours — an Interview Summary with direct coaching feedback on what Camden observed, and a Setup Email walking you through getting started. Your system goes live. Your first morning check-in begins.",
      ],
    },
    {
      question: "What does the weekly review look like?",
      answer: [
        "Once per week, you direct your system to generate a weekly summary. You send it to Camden by email.",
        "He reads it against accumulated pattern data from months of client engagements — what works, what stalls, and where the common avoidance loops hide. Then he sends back a direct coaching response: what you're doing well, what the data shows you're consistently avoiding, and — when you're ready — the next addition to your system.",
        "This happens via email. It's a written analysis of your actual behavioral data, delivered to your inbox. The coaching gets more precise over time because it's built on your history, not a 50-minute coaching call snapshot. The email check-in can be accompanied by a coaching call if desired.",
      ],
    },
    {
      question: "What if I fall off the system or get busy?",
      answer: [
        "That's expected. The system is designed for it.",
        "Drift is not a failure condition — it's a data point. When your check-in frequency drops, the weekly summary reflects it. When your stated priorities stop matching your actual activity, the pattern surfaces. Camden sees it in the weekly data before you've consciously registered it yourself.",
        "The only real point of failure is extended disengagement. Missing a few days is normal. Abandoning the check-in entirely for weeks breaks the feedback loop. If that happens, Camden will address it directly — that's what the weekly review is for.",
        "The system doesn't require perfect consistency to produce value. It requires enough engagement to generate data. That threshold is lower than most people expect.",
      ],
    },
    {
      question: "$1,000/month is a lot.",
      answer: [
        "It depends entirely on what the gap is costing you.",
        "If your business is producing $300,000 a year and executing at 70% of its potential, the execution gap is $90,000. Pallume at $1,000/month for three months costs $3,000. If it closes 20% of that gap, the return is $18,000. If it closes half — the math becomes obvious.",
        "The question isn't whether $1,000/month is a lot in isolation. It's what it costs to leave the execution gap open for another year.",
      ],
    },
    {
      question: "Is this a subscription? Can I cancel?",
      answer: [
        "Pricing is monthly with a two-month minimum commitment and a recommended three-month baseline — that's the minimum time for the system to accumulate real pattern data and for the coaching to produce results you can measure.",
        "What you own at the end of that engagement: your Claude account, your Project Instructions, your entire conversation history, and a system that keeps running whether you continue coaching or not. There's no platform to be locked into. The system lives in your account. It's yours.",
        "You can cancel at any time. If you do, you'll still receive full service for the amount of time you paid for.",
      ],
    },
    {
      question: "How do I know when I'm ready to launch?",
      answer: [
        "Launch happens when you hit the Maturity Milestone — not on a fixed timeline. Three conditions have to be true: your daily journal is calibrated to how you actually work, your first system has been built with Camden around the highest-leverage friction in your week, and you have the operational skill to build the next one yourself.",
        "When those three are met, Camden's role shifts from builder to second pair of eyes. The daily journal and weekly review don't stop — they become the Diagnostic Loop, the same rhythm now running under your own direction.",
        "Most clients hit the Maturity Milestone somewhere in months two to four. Some take longer. There's no pressure and no fixed date — the goal is genuine independence, not a deadline.",
      ],
    },
    {
      question: "What kinds of businesses is this built for?",
      answer: [
        "PATH A is for individuals — solo operators, executives, and business owners who are the bottleneck in their own execution. One person, one system.",
        "PATH B is for teams of up to three people in the same organization where the dysfunction is structural. The people are capable — the systems underneath them aren't.",
        "PATH C is for situations that don't fit either path — larger organizations, engagements that require custom deliverables, or complexity that needs investigation before anything can be scoped.",
        "Pallume has worked for a real estate broker, serial entrepreneurs, executive directors, property managers, and more. If you run something and feel behind your own potential, it's built for you.",
        "Not sure which path fits? The intake determines it. The discovery call is free, takes 15 minutes, and Camden reviews every application personally.",
      ],
    },
  ],
  cta: {
    headline: "Still have questions?",
    body: "The fastest way to get answers is to apply. Camden reviews every application personally.",
    buttonLabel: "See If You Qualify",
    buttonHref: "/apply",
  },
};

export const contact = {
  eyebrow: "GET IN TOUCH",
  headline: "Start with the application.",
  body: "The fastest path to working together is the application form. Nine questions. Takes about five minutes. Camden reviews every submission personally and responds within one business day.",
  body2: "If it looks like a fit, you'll receive a link to schedule a 20-minute discovery conversation — not a sales call. A real conversation about whether Pallume is the right tool for your situation.",
  buttonLabel: "Apply Now",
  buttonHref: "/apply",
  directContact: {
    label: "Prefer to reach out directly?",
    email: "camden@pallume.com",
  },
};

export const services = {
  eyebrow: "THE DIAGNOSTIC",
  headline: "Is the problem you, your business, or both?",
  subheadline:
    "Your answer shapes everything we build. Three paths. One intake process. No two systems are the same.",
  cta: {
    headline: "Not sure which path is yours?",
    body: "The qualifier takes 90 seconds. Camden reviews every submission personally.",
    buttonLabel: "See If You Qualify",
    buttonHref: "/#qualifier",
  },
};

export const privacyPolicy = {
  title: "Privacy Policy",
  effectiveDate: "March 26, 2026",
  lastUpdated: "May 8, 2026",
  contact: "camden@pallume.com",
  sections: [
    {
      heading: "What This Policy Covers",
      body: "This Privacy Policy explains what information Pallume collects when you visit pallume.com, how that information is used, and what choices you have. Pallume is a one-person coaching practice operated by Camden Bennett. Your data is never sold, rented, or traded.",
    },
    {
      heading: "Information We Collect",
      body: "",
      subsections: [
        {
          label: "Information you provide directly:",
          text: "When you complete the qualifier form or contact us, we collect the information you submit — typically your name, email address, phone number, and your responses to intake questions. We only collect what you choose to give us.",
        },
        {
          label: "Information collected automatically:",
          text: "When you visit pallume.com, standard web analytics tools collect basic technical data: pages visited, time spent on the site, device type, browser type, and general geographic location (city/country level). This data is aggregated and anonymous — it is not tied to your name or contact information.",
        },
        {
          label: "Cookies:",
          text: "This site uses cookies to support analytics and basic site functionality. Analytics cookies help us understand how visitors use the site so we can improve it. You can disable cookies in your browser settings at any time.",
        },
      ],
    },
    {
      heading: "How We Use Your Information",
      body: "Information you submit through the qualifier form or contact form is used exclusively to:",
      list: [
        "Respond to your inquiry",
        "Schedule and conduct an initial consultation",
        "Build and deliver your Pallume Journal system if you become a client",
        "Send coaching feedback and session-related communications",
      ],
      footer: "We do not use your information for advertising, email marketing lists, or any purpose unrelated to the service you requested.",
    },
    {
      heading: "How We Store and Protect Your Information",
      body: "Intake responses and client information are stored in tools used to deliver the coaching service (which may include Notion, Google Workspace, and Claude). These platforms maintain their own security and privacy standards. We do not store payment card information — payments are processed by third-party payment processors who are responsible for securing that data.\n\nWe take reasonable precautions to protect your information, but no method of transmission over the internet is completely secure. If you have concerns about a specific piece of sensitive information, contact us before submitting it through a web form.",
    },
    {
      heading: "AI Coaching System Data",
      body: "If you become a Pallume coaching client, your daily interactions with the Pallume Journal system are processed through a third-party artificial intelligence platform (currently Claude, operated by Anthropic, PBC). This means the content you enter during coaching sessions — including business information, goals, reflections, and any other text you provide — flows through that platform's infrastructure and is subject to that platform's privacy policy and data practices.\n\nKey facts you should know:",
      list: [
        "By default, the AI platform may use your conversation data to train its models. During onboarding, we provide instructions to disable this feature in your account settings. We strongly recommend completing this step before beginning daily journaling.",
        "If model training is disabled, the platform currently retains conversation data for up to 30 days. If training remains enabled, data may be retained for up to 5 years.",
        "Your AI coaching account is yours — Pallume does not access, log into, or control your account on the AI platform. You are responsible for your account security and privacy settings.",
        "Pallume does not control the AI platform provider's data handling practices and cannot guarantee how that provider stores, processes, or secures your data.",
        "For the most current information, we recommend reviewing the AI platform provider's privacy policy directly.",
      ],
      footer: "The specific terms governing data handling between you and Pallume are detailed in the Master Service Agreement signed before coaching begins.",
    },
    {
      heading: "Information Sharing",
      body: "We do not sell, rent, or share your personal information with third parties for marketing purposes.\n\nWe may share information only in these limited circumstances:",
      subsections: [
        {
          label: "Service delivery:",
          text: "Tools necessary to deliver the coaching service (e.g., scheduling software, document storage). These are disclosed to clients directly.",
        },
        {
          label: "Legal compliance:",
          text: "If required by law, court order, or government authority.",
        },
        {
          label: "Business transfer:",
          text: "In the unlikely event Pallume is sold or merged, client data would transfer as part of the business. You would be notified before that occurs.",
        },
      ],
    },
    {
      heading: "Google Analytics",
      body: "This site uses Google Analytics 4 to understand how visitors use the site. Google Analytics collects anonymized usage data. Google's use of this data is governed by Google's Privacy Policy (policies.google.com/privacy). You can opt out of Google Analytics tracking by installing the Google Analytics Opt-out Browser Add-on (tools.google.com/dlpage/gaoptout).",
    },
    {
      heading: "Your Rights",
      body: "You have the right to:",
      list: [
        "Access the personal information we hold about you",
        "Correct any inaccurate information",
        "Request deletion of your information (subject to any legal obligations we have to retain records)",
        "Withdraw consent for any communication at any time",
      ],
      footer: "To exercise any of these rights, email camden@pallume.com. We will respond within 30 days.",
    },
    {
      heading: "Children's Privacy",
      body: "Pallume is a professional coaching service intended for adults. We do not knowingly collect personal information from anyone under the age of 18. If you believe a minor has submitted information through this site, contact us and we will delete it promptly.",
    },
    {
      heading: "External Links",
      body: "This site may contain links to external websites. We are not responsible for the privacy practices of those sites. We recommend reviewing the privacy policy of any site you visit.",
    },
    {
      heading: "Changes to This Policy",
      body: "If we make material changes to this policy, we will update the \"Last Updated\" date at the top and, where appropriate, notify active clients by email. Continued use of the site after changes are posted constitutes acceptance of the updated policy.",
    },
  ],
};

export const pricing = {
  meta: {
    title: "Pricing — Pallume",
    description:
      "Pallume Path A starts at $1,000/month for individuals. Path B starts at $1,500/month for teams. Path C is custom-scoped. No lock-in — you own the system.",
  },
  hero: {
    eyebrow: "INVESTMENT",
    headline: "What Pallume costs — and what it's worth.",
  },
  investmentContext: {
    eyebrow: "THE INVESTMENT IN CONTEXT.",
    paragraphs: [
      "A qualified business coach might run $500 to $1,500 per session. One session, once or twice a month, with significant context-switching between their other clients. Valuable — but the execution window is narrow. Between sessions you're on your own.",
      "Pallume operates at your actual working cadence. Daily, not weekly. Not monthly. Full context retained across your entire engagement. Camden reviews your behavioral data weekly — not a 50-minute snapshot, but weeks of accumulated pattern recognition.",
      "At $1,000 a month for three months, that's around $8 a day averaged over the year. Less than many businesses spend on software they're not fully using — for a system that actively manages your execution every morning, gets sharper every week, and stays with you after the active coaching is complete.",
    ],
  },
  pathA: {
    eyebrow: "PATH A — INDIVIDUAL",
    eyebrowColor: "#DC2626",
    headline: "One person. One system. Built from a real conversation.",
    body: [
      "PATH A is for one person — a solo operator, executive, or business owner who works hard and can't close the gap between intention and result. The system handles whatever your life contains. Business, personal, or both. PATH A doesn't separate domains — it captures what's in your head and finds the patterns across all of it.",
      "The engagement begins with a 60–75 minute deep-dive interview. Camden maps your goals, decision framework, behavioral patterns, and specific avoidance loops. The result is a custom AI system that runs inside your own Claude account, knows what you said you'd do, and won't let you forget it.",
    ],
    price: "$1,000/month",
    includes: [
      "Intake form",
      "Deep-dive interview",
      "Custom Project Instructions",
      "Interview Summary with coaching feedback",
      "Setup Email",
      "Weekly progress review",
      "Progressive system upgrades as you level up",
      "Your system lives in your own account — keeps running even if you stop working with Camden",
    ],
    cta: { label: "Apply for a Discovery Call", href: "/apply" },
  },
  pathB: {
    eyebrow: "PATH B — ORGANIZATIONAL",
    eyebrowColor: "#7C3AED",
    headline: "Multiple people. Organizational scope. Executable Monday morning.",
    body: [
      "PATH B is for teams of up to three people where the problem isn't one person's productivity — it's how the organization operates, markets, communicates, or executes. The bottlenecks live between people, in workflows, in systems that don't exist yet.",
      "The trigger is simple: does solving this require building systems for more than one person? If yes — PATH B.",
      "Every engagement starts with a diagnostic. Camden maps the people, their workflows, and where time disappears before designing anything. Deliverables include a bottleneck map, a people map, named Claude Projects configured for each person executing the work, and a phased implementation plan with clear ownership and time estimates.",
    ],
    price: "$1,500/month (2–3 person teams)",
    priceNote:
      "Larger organizations and project-based engagements are quoted after a discovery conversation.",
    includes: [
      "Organizational diagnostic",
      "Bottleneck and people mapping",
      "Individual Claude Project deployments for each team member",
      "Phased implementation plan",
    ],
    includesNote:
      "Standard PATH B configures and deploys existing systems — websites, custom dashboards, and purpose-built applications are separate engagements.",
    cta: { label: "Start the conversation", href: "/apply" },
  },
  pathC: {
    eyebrow: "PATH C — SPECIAL PROJECTS",
    eyebrowColor: "#06B6D4",
    headline: "When the situation requires more than configuration.",
    body: [
      "PATH C triggers when the team size or problem complexity requires Camden to produce custom deliverables that live outside the Pallume Journal structure — specialized Claude projects, a knowledge resource, or system architecture built for a specific business situation.",
      "Pallume strategy within Claude is still the foundation. The extra work is the overlay.",
      "Not sure which path applies to you? The intake determines it. Most clients find out during the discovery conversation.",
    ],
    price: "Custom quote based on scope.",
    scopeParagraph:
      "PATH C scope is determined during the discovery conversation. Every engagement is custom — deliverables, structure, and timeline are scoped together before anything is built.",
    cta: { label: "Apply for a Discovery Call", href: "/apply" },
  },
  riskReversal: {
    eyebrow: "HOW THIS WORKS — BEFORE YOU COMMIT.",
    paragraphs: [
      "Pallume doesn't take every client who applies.",
      "The discovery conversation is a mutual evaluation. You're assessing whether this is the right fit for your business. Camden is assessing whether he can produce the results you're looking for. If it isn't a fit — for either side — that gets said directly. No pressure close. No follow-up sequences.",
      "The intake process exists because the wrong engagement serves no one. A client who isn't ready to show up consistently won't get results. A business Camden can't move forward isn't worth the calendar time. The filter protects both parties.",
      "If you get through the application process and Camden believes he can produce results for your situation, you'll know exactly what the first 90 days look like before you agree to anything.",
    ],
  },
  faq: {
    eyebrow: "COMMON QUESTIONS",
    headline: "A few things people ask before committing.",
    items: [
      {
        question: "Is there a minimum commitment?",
        answer: [
          "Three months is the recommended baseline. That's the minimum time for the system to accumulate real pattern data and produce results you can measure. The minimum commitment is two months.",
        ],
      },
      {
        question: "Do you offer discounts?",
        answer: [
          "No. If the scope isn't right, we adjust the scope. Discounting a price that was set correctly doesn't serve either of us.",
        ],
      },
      {
        question: "What does it cost to run the system day-to-day?",
        answer: [
          "A Claude account runs approximately $20/month. That's yours — separate from the coaching investment. You own it whether we're working together or not.",
        ],
      },
      {
        question: "How do I know when I'm ready to launch?",
        answer: [
          "Launch happens when you hit the Maturity Milestone — not on a fixed timeline. Three conditions have to be true: your daily journal is calibrated to how you actually work, your first system has been built with Camden around the highest-leverage friction in your week, and you have the operational skill to build the next one yourself.",
          "When those three are met, Camden's role shifts from builder to second pair of eyes. The daily journal and weekly review continue as the Diagnostic Loop — the same rhythm, now running under your own direction.",
          "Most clients hit the Maturity Milestone somewhere in months two to four. Some take longer. There's no fixed date — the goal is genuine independence.",
        ],
      },
    ],
  },
  footerCta: {
    headline: "The system starts at $1,000/month.",
    subheadline:
      "",
    cta: { label: "Apply for a Discovery Call", href: "/apply" },
    microCopy:
      "No commitment until there's a fit. Camden reviews every application personally.",
  },
};

export const theWork = {
  headline:
    "Case studies, process writing, and field notes from inside the system. Written for business owners who've already tried the standard solutions.",
  cta: {
    eyebrow: "READY TO START?",
    body: "The articles explain the thinking. The application starts the build.",
    buttonLabel: "See If You Qualify",
    buttonHref: "/#qualifier",
  },
};

// ════════════════════════════════════════════════════════════════════════════
// SITE 2026 — the new offer. Written by Pallume Productization, 10/11/2026.
// Writer of this file's words: Productization (DESIGN.md §11). The Website
// session builds pages from `site2026`, then deletes the retired exports above
// (they describe the 1:1 coaching model, Paths A/B/C, and $1,000/month, all
// retired). Design rules: ~/Overwatch/02-businesses/pallume/DESIGN.md.
// Voice rules: ~/Overwatch/02-businesses/pallume/VOICE-SIGNATURE.md (D-50).
// Module words are NOT here: they live in
// ~/Overwatch/02-businesses/pallume/module-descriptions.json — sync that file
// into content/ at build time and read `site_line` and `site` from it.
// Decisions behind these words: D-80 (paid at purchase, no free tier, free is
// video; no tester applications on the site, Camden 10/11), D-84 (Claude Code, the
// desktop app), D-86 (Pallume never sees what you write), D-87–D-89 (brand).
// ════════════════════════════════════════════════════════════════════════════

export const site2026 = {
  meta: {
    title: "Pallume Overwatch — Clarity for your business",
    description:
      "A journal that reads what gets in your way, and a system that fixes it, running in Claude on your own computer. Plus fixed-scope consulting for problems worth solving properly.",
  },

  nav: {
    links: [
      { label: "How it works", href: "/how-it-works" },
      { label: "Consulting", href: "/consulting" },
      { label: "The Work", href: "/the-work" },
      { label: "About", href: "/about" },
      { label: "FAQ", href: "/faq" },
    ],
    cta: "Apply for consulting",
    ctaHref: "/apply",
  },

  // FirstLightHero: the image and the wordmark only. The tagline stays off the
  // hero for now (D-50 note, 10/11/2026).
  hero: {
    wordmark: "Pallume Overwatch", // both words, everywhere on the page (Camden 12/30/2026 2:29 PM, "Yes, both words"; D-665)
    imageAlt: "A person seated on a granite outcrop before dawn, a lantern lit beside them, fog over a mountain lake below.",
  },

  // ChaosToClarityHero, the home page first screen (D-424, D-438, take 1 final
  // 11/17/2026). The words run in this order as the visitor scrolls; the wordmark
  // above ("Pallume") ends the sequence. Open with Camden: capital C in "to
  // Clarity." vs the lower-case headline "From chaos to clarity." (D-424); change
  // it here, in `to` and `heading`, in one edit.
  // First block under the hero, Camden's words (11/18/2026 11:28 AM, "Let's go with this for now.
  // it needs some revision, but I want to see it on the page"). Source:
  // productization/journal-product/briefs/hero-chaos-to-clarity/Home-Top-Words-2026-11-18.md, Section one.
  // The checklist is Claude's visual idea, not ruled.
  // The opening block, first under the hero (Camden 11/21/2026 11:08 AM, "take it, put it on the page").
  // Words exactly from Home-Top-Words-2026-11-18.md. Headline his (10:53 AM); body his 11:06 AM draft with
  // Claude's four fixes ("putting AI to work", "What you don't have", "No hours of study.", the last sentence).
  // "No technical knowledge required.": CLEARED, the claims check held every claim but "contacts" (Productization session via the router, 11/23/2026).
  opening: {
    headline: "You know AI can do more for your work. You just don't know where to start.",
    paragraphs: [
      "You're good at what you do. You work hard and you get results. You see your peers and competitors putting AI to work, and you don't just want to keep up. You want to compete and thrive. What you don't have is the hours to study AI tools, or the technical background to set up your own system.",
      "You don't need either. Pallume Overwatch is a working system already built for you. No technical knowledge required. No hours of study. You get more done, and you get your time back. If you can type a sentence, you can run it.", // last sentence moved from "New to AI" (Camden 11/22/2026 9:22 AM, "Cut it and move the line")
    ],
  },

  // "What can I actually do here?" (Camden 11/21/2026 4:50 PM, approved with two changes: line 3 his rewrite,
  // line 7 resting on Pallume Trend in the launch). Words exactly from Home-Top-Words-2026-11-18.md, last section.
  // Line 5 (Layout, D-454): CLEARED, the setup package with Layout is uploaded (lane A, 11/23/2026 4:04 PM; Productization session's 3:50 PM condition met).
  // Line 7 (Trend): CLEARED (Productization session via the router, 11/23/2026 3:50 PM: production live, connector main 09c0af9).
  // Also: the block names Claude and Anthropic (attorney list).
  canDo: {
    headline: "What can I actually do here?",
    opening:
      "Overwatch runs on Claude, the AI made by Anthropic. Claude can already do everything below. Most people never learn how. Overwatch puts it all in one system, with a proven method for each job, so you don't have to learn each piece on your own.",
    items: [
      "Run your task list in a way that's actually manageable. Say a task once and Overwatch keeps it. It brings tasks back to you at the right time, a few at a time, so you can deal with them.",
      "Plan your day. Tell it what's on your plate. It sets your top priorities.",
      "Find anything you store in Overwatch. It lives right in the files on your computer, just like your Documents folder. Ask where a document is. No more digging through folders.",
      "Less context switching. You do more of your work in one place, so you keep your focus.",
      "Write and edit documents and graphics, in your own words and format with AI assistance.",
      "Research a decision with Pallume Research. It argues both sides, tries to prove itself wrong, and names every source.",
      "Review your week, month, or quarter. See where things are moving in your work.",
      "Turn a job you repeat into a system to speed your workflow.",
    ],
  },

  // "I already have ChatGPT. Why do I need this?" (Camden 11/21/2026 4:17 PM, "yes, this should have a block";
  // 4:28 PM, "yes, take it."). Words exactly from Home-Top-Words-2026-11-18.md, last section.
  // Placed right after "What can I actually do here?" (router 11/21/2026 4:50 PM).
  // To check before it ships: the ChatGPT, Claude.ai and Claude Code names (attorney list); the memory claim is his observation.
  chatgpt: {
    // Headline and first sentence broadened (Camden 11/21/2026 5:08 PM, "Use it"; his 4:45 PM idea: cover Grok, ChatGPT, Claude, Perplexity).
    headline: "I already use an AI chat. Why do I need this?",
    paragraphs: [
      "ChatGPT, Grok, Perplexity and Claude.ai in your web browser are all places to ask questions. A chat's memory fades. It favors what is recent and loses track of the rest. And a chat gives you no place to store and organize your work.",
      "Overwatch runs on Claude Code, in the Claude desktop app. It's a place to do your work. It stores your tasks, notes and documents as files on your own hard drive, and it keeps them organized for you. It also keeps Field Notes: a dated record of your rules, what it learns about your work, and what you tell it to remember. That record is permanent. Nothing lives only in a chat.",
    ],
    // The Field Notes passage, the block's short second part, no headline (Camden 11/21/2026 5:21 PM,
    // "Passage 3 for Field Notes"). Words exactly from Home-Top-Words-2026-11-18.md, last section.
    // CLEARED: Field Notes, the turning points and the weekly look back are in the served product (Productization session via the router, 11/23/2026 3:50 PM: production live, connector main 09c0af9).
    // "Each week it looks back for patterns." became "In your weekly review, it looks back for patterns."
    // (Camden 11/21/2026 5:26 PM, "Yes, change it": the buyer starts the review; it is not automatic).
    fieldNotes:
      "If you have heard of a second brain, Field Notes is one, already built in. You never file or tag anything. When you correct Overwatch, it keeps the rule. When it notices how you work, it writes that down. It marks the turning points. Say 'remember this' and it keeps your words. In your weekly review, it looks back for patterns. Every note is a dated file in your folder, and you can read it.",
  },

  // The ask, after the founder section (Camden 11/22/2026 9:41 AM). Words approved 11/17/2026: headline 10:31 PM,
  // the three questions and Save a seat (D-420). The questions match webinarPage.answers 1 to 3.
  ask: {
    headline: "When will you start treating your time like it belongs to you?",
    questions: [
      "Why did the last system you tried stop working?",
      "Do you have to be technical to make AI do real work?",
      "Where does the time come from to set it up and keep it going?",
    ],
    button: "Save a seat",
  },

  endOfDay: {
    headline: "End of Day. Zero Accomplishments.", // "Check." cut (Camden 11/22/2026 8:50 AM, "let's get rid of \"check.\"")
    subtitle: "Not all motion is forward motion. Overwatch shows you the difference, every morning.", // second sentence: Camden 11/22/2026 12:03 PM "The first", 12:12 PM "Yes, add it there" (Productization session, via the router) // Camden 11/22/2026 9:38 AM line, placed here 12:06 PM ("Use your suggestion"); was "Sound familiar? This is why I built Pallume Overwatch." (D-443)
    paragraphs: [
      "Many days were like digging holes and filling them in. Hard work with little to show for it. I responded to everything. Said yes to everyone. I was overwhelmed, exhausted, and burned out.",
      "These are symptoms of working without a system. When nothing decides what's most important, everything is. I realized I didn't know how to work efficiently. It's not intuitive and no one ever taught me. I needed a solution. So I built Pallume Overwatch.", // D-443
      "It's a system that pairs the power of AI with real world practices to guide your day, set priorities, and keep the details from slipping through the cracks. It's a method and an assistant in one: the method decides what matters, and the assistant keeps track of everything else. It's already built, so you never start from a blank page.",
    ],
    checklist: {
      label: "Today",
      done: ["Answered every email", "Returned every call", "Said yes to everyone", "Handled what was loudest"],
      open: "Anything that mattered",
    },
  },

  // Webinar registration page, the site's one destination (D-391). Waiting state, no date (D-343).
  // Items 1 to 3 approved (D-433, D-436, D-440); items 4 to 6 are drafts built for Camden to judge on
  // the page (11/18/2026 12:01 PM: "I need to see it"). Drafts: productization/journal-product/briefs/
  // Webinar-Page-Drafts-2026-11-17.md. The form is not wired to any list yet (email service not chosen).
  webinarPage: {
    meta: {
      title: "The cure for your overwhelm | Pallume Overwatch",
      description: "A live session: watch Overwatch knock out a full task list in about 15 minutes. Leave your email for the date.",
    },
    headline: "The cure for your overwhelm.*",
    lede: "Hear it from me first.",
    waiting: {
      status: "No date yet.",
      line: "Leave your email and I'll send you the date the day it's set.",
      emailLabel: "Email",
      button: "Send me the date",
      confirmation: "You're on the list. The date comes from me.",
      // Shown only when the sign-up fails. Approved (Camden 11/23/2026 12:34 PM, "I approve the signup forms, airline" [dictated: error line]).
      error: "That didn't go through. Try again in a minute, or use the contact form.",
    },
    ruled: [
      // Full name at first use, short form after (Camden 11/21/2026 5:27 PM, "Yes, short form"; 6:10 PM, "Yes, both").
      "Watch Pallume Overwatch knock out a full task list in about 15 minutes, live.",
      "Hear why I built it and what it has done for my own work.",
    ],
    answersLead: "Live, I'll answer:",
    answers: [
      "Why did the last system you tried stop working?",
      "Do you have to be technical to make AI do real work?",
      "Where does the time come from to set it up and keep it going?",
      "What it costs, and why you buy it once.",
    ],
    whoFor: [
      "Overwatch is for a type of person, not a type of job.", // was "Pallume is for..." (Camden 11/21/2026 6:10 PM)
      "For business owners and the people who keep the business running.",
    ],
    needs: [
      "Needs a paid Claude plan (Pro or higher), billed by Anthropic, separate from Overwatch.",
      "Runs on a Mac or PC.",
    ],
    price: "Overwatch is $495, one time.",
    // Sandbox Buy button (Camden 12/05/2026 6:14 PM; label "Buy Overwatch" approved 6:16 PM, router 7): a Stripe sandbox Payment Link for the live-site test purchase on 12/06/2026. Swap for the live link before real sales.
    buy: { label: "Buy Overwatch", note: "Your key and setup steps arrive by email within minutes. 21 days to ask for your money back, no conditions.", webinarPointer: "Or see it work first: leave your email below and I'll send you the webinar date.", url: "https://buy.stripe.com/test_00wbJ0bje45h1gE4MEbfO00" },
    // Shown only once a date is set (item 5 recommendation; D-212's reason).
    discount: "Everyone who signs up gets a discount code, with a time limit.",
    questionsLabel: "Short questions",
    questions: [
      { q: "Do I have to be there live?", a: "No. Everyone who signs up gets the replay for a limited time." },
      { q: "Is this a how-to class?", a: "No. You'll watch it do real work. There's no build lesson." },
      { q: "Is there a pitch?", a: "Yes, at the end. I'll show you the price and the discount." },
      { q: "Is it a subscription?", a: "No. You buy it once. Your Claude plan is the only other cost, and you pay Anthropic directly." },
      { q: "Can I get my money back?", a: "If it's not for you, ask within 21 days and you get your money back." },
    ],
    tagline: "Pallume Overwatch. Clarity for your business.",
    footnote: "*Results vary with effort.",
  },

  // Home section two, Camden's words verbatim (11/19/2026 9:26 AM, "My changes:"). Source:
  // productization/journal-product/briefs/hero-chaos-to-clarity/Home-Top-Words-2026-11-18.md, "Section two, the hype".
  // Open with him: the two quoted titles and "Claude" on the page. Product name settled: D-443.
  hype: {
    headline: "It's Not More AI Hype. And It's Not Another App.", // Camden 11/22/2026 9:29 AM, "Yes, put both on the page."
    subtitle: "How is AI so cool, yet so hard to implement?",
    paragraphs: [
      "AI hype is real, just look at the headlines coming out daily on YouTube and social media. Claims like, \u201cClaude Runs My Life\u201d and \u201cHow to Make $1mil This Year With AI Agents,\u201d grab your attention. And then there's the simpler stuff: image and video generation, email, data handling and presentation, meeting summaries, and app building. But every new feature is one more moving part you need to learn and track.",
      "The problem is that without a system to integrate these capabilities, each one ends up being just another fragment to lose. More pieces. More overwhelm.",
      // His 11/21/2026 11:20 AM draft with lane B's fixes (Camden 11/22/2026 9:29 AM, "Yes, put both on the page.").
      // "contacts" dropped (Camden 11/23/2026 11:50 AM, Productization session, via the router). "email, calendar": CLEARED, the claims check held it (Productization session via the router, 11/23/2026).
      "Pallume Overwatch is that system. It isn't another app to check. It's the one place that runs your entire workday. Your tasks, priorities, email, calendar, files and documents all come together here. It teaches you as you go, and you shape it to your workflow. I built it by running my own business on it.",
    ],
    handoff: "Here's what it looks like.",
    // The picture (Camden, 11/20/2026 11:09-11:12 AM layout and skin; 11:29 AM dark chat side; 11:31 AM "Yes, put it on"; 11:31 AM "I want 1, 2, and 3", three cards):
    // chat on the left, his current board design in the side panel, the garden skin, made-up work.
    // Source: briefs/hero-chaos-to-clarity/demo-board/current-design/png/layout-chat-plus-board.png, as WebP.
    // Caption is Claude's draft, not ruled by Camden. Set src to null to show the marked slot again.
    board: {
      src: "/images/home/overwatch-chat-and-board.webp" as string | null,
      width: 1240,
      height: 1020,
      // Alt wording "first three priorities" is Claude's (11/20/2026 11:33 AM, three cards per Camden 11:31 AM).
      alt: "Pallume Overwatch: a chat on the left and the board beside it, showing the day's first three priorities.",
      caption: "", // removed (Camden 11/20/2026 1:56 PM, "remove the caption")
      slotLabel: "Picture slot, 1240 x 1020",
      slotNote: "Chat on the left, the board in the side panel, garden skin, made-up work.",
      openLabel: "Open the full-size picture",
    },
  },

  // Home section three, DRAFT (11/19/2026). Headline is Camden's (11/18/2026 6:17 AM); subtitle and body are
  // Claude's draft, not approved, on the page for his review ("Keep shipping tasking to the workers", 9:50 AM).
  // Source: Home-Top-Words-2026-11-18.md, "Section three". No step count until the setup page decides it.
  newToAI: {
    headline: "New to AI? No problem.",
    subtitle: "\u201cWhere do I even start?\u201d is the question almost everyone asks.",
    paragraphs: [
      "Most people know AI could help them. What stops them is the first step: which tool, which settings, how to set it up, and who has time to figure it out?",
      "With Pallume Overwatch you don't have to. It's already built. You set it up once, and from there you talk to it the way you'd talk to an assistant: what's on your plate, what's worrying you, what has to happen today. It does the organizing.",
      "If you can type a sentence, you can run it. And if you already use AI every day, you skip building all of this yourself.",
    ],
  },

  chaosHero: {
    from: "From chaos…",
    to: "to clarity.", // lower case (Camden 11/21/2026 5:24 PM, "Keep lower case for \"to clarity.\""); applied 11/22/2026
    // Screen readers get one heading for the whole sequence.
    heading: "From chaos to clarity. Pallume Overwatch.",
    scrollHint: "Scroll",
  },

  // First section below the image. Two-tone headline (DESIGN.md §3): first
  // sentence in --text, second in --text-muted. Rhythm 7, the anchor.
  opener: {
    headline: ["Your day holds no surprises.", "So why are you still overwhelmed?"],
    paragraphs: [
      "It's nine at night and the laptop is still open on the kitchen table. You answered everything today. You can't name one thing that moved.",
      "You know what matters. You knew it this morning. The day went to everyone else's version of urgent, the way it did yesterday and the way it will tomorrow.",
    ],
  },

  // Rhythm 2. Reframes the problem from willpower to system.
  diagnosis: {
    headline: ["You don't have a discipline problem.", "You have a defaults problem."],
    paragraphs: [
      "Every unexamined yes, every inbox opened before the real work, every Tuesday that runs itself. None of it is a character flaw. It's a system nobody designed, running exactly as built.",
      "Pallume Overwatch gives you a different one, built from how your days actually go.",
    ],
  },

  // A real sequence, so numbering is information (DESIGN.md: structure is information).
  // Rewritten 11/20/2026: Claude's draft, approved by Camden 2:03 PM ("Use the rewrite"). Replaces the Journal →
  // baseline → Overwatch stages (retired by D-166, D-382; "first few weeks" by D-375).
  howItWorks: {
    headline: ["You talk. It keeps track.", "Then it gets to work."],
    steps: [
      {
        name: "The morning entry",
        body: "A few minutes each morning: what's in your way, what's on your mind. Overwatch names what keeps showing up.",
      },
      {
        name: "The board",
        body: "Everything that matters goes on one board: today's three priorities, what's waiting, and what's coming.",
      },
      {
        name: "The weekly review",
        body: "Once a week it looks back with you: what moved, what didn't, and what to fix next.",
      },
    ],
    modulesIntro: "Overwatch runs the modules you need as the need shows up, not before.",
    // Module list: read from module-descriptions.json (synced), in this order.
    moduleOrder: ["journal", "overwatch", "triage", "focus", "inbox", "people", "research", "prompt", "examen"],
  },

  // The honest part. The first line is locked (D-80, 10/06/2026).
  requirements: {
    headline: ["This fails one hundred percent of the time if you don't use it.", "Not most of the time. Every time."],
    paragraphs: [
      "It has nothing to work with except what you write. A few minutes a day, three mornings a week at the least, and it starts to see what you can't.",
    ],
    list: [
      // Pro wording: Camden 11/20/2026 2:07 PM, "Use it".
      "A Claude account in your own name, on a paid plan. Pro is enough to start. Heavier use may call for a higher plan.",
      // "Mac or PC" on both pages (D-212), Camden 11/20/2026 3:20 PM: "Mac or PC on both".
      "The Claude desktop app on your Mac or PC. Everything runs there, in a folder on your own computer.",
      "Your own account, not your employer's. What you write is yours.",
      // The cost answer (Camden 11/22/2026 12:13 PM, "Yes, add it"). No figure here: the price is on the webinar page only (D-391).
      "Overwatch is one payment, not a subscription. The price is on the webinar page.",
    ],
  },

  // Home consulting line, D-420 (approved 11/17/2026), replaces the full consulting block on the home page
  // per Camden 11/20/2026 2:03 PM (D-449). The full block stays on /consulting.
  consultingLine: {
    lead: "Bigger problem than this solves?",
    link: { label: "Apply for consulting.", href: "/consulting" },
    rest: "The application is free. Consulting is paid.",
  },

  privacy: {
    headline: "Your work stays in your own Claude. We don't collect it.",
    body: "Your journal and everything built from it live in a folder on your computer and in your own Claude account. Nothing you write is sent to Pallume. Not a summary, not a sample, not a number. The Pallume connector records which setup step ran and when, tied to your key. It never records what you write. The Privacy Policy lists the rest.",
    // Last sentence added (Camden 11/21/2026 6:14 PM, "Yes, add it"): the connector's log line, pallume-connector lib/log.ts.
  },


  consulting: {
    headline: ["Some problems are worth solving properly.", "Those are the ones I take."],
    paragraphs: [
      "It's problem-first work: I listen, figure out what's actually wrong, and solve it. Fixed scope, fixed fee, and a defined end. No retainer, because a retainer pays me for time, not for the result.",
      "The fee is set in the conversation, once the problem is clear.", // the $50,000 line removed (Camden 12/30/2026 2:30 PM; D-664)
    ],
    // Was "paths"; path language is retired. Three starting points, not three offers.
    startingPoints: [
      { name: "You know the problem", body: "I scope it and solve it." },
      { name: "You can feel it, but can't name it", body: "I find the cause first, then fix that." },
      { name: "You can't tell yet", body: "A full diagnostic of the business comes first. This is the only starting point that begins there." },
    ],
    cta: "Apply for consulting",
    ctaHref: "/apply",
  },

  founder: {
    moreLabel: "More about me", // home link to /about (Camden 11/22/2026 12:56 PM)
    name: "Camden Bennett",
    imageSrc: "/images/camden-headshot.jpg",
    imageAlt: "Camden Bennett, founder of Pallume Overwatch",
    paragraphs: [
      "Fifteen years in the Navy, first as a diver, then as an intelligence officer. Both jobs run on accurate information, read clearly and acted on. Then I came home to Wyoming and ran the top-producing brokerage in Sublette County, with my time finally my own, and found out what reactive mode really costs.",
      "I built the system for myself first. I run it every morning on my own business, and every part of Pallume Overwatch ran on my real work before anyone else saw it.",
    ],
    pullQuote: "I don't sell anything I haven't run on my own work first.",
  },

  // The founding tenet belongs on the About page and the sales page (Voice Signature).
  closing: {
    tenet: "If everything is urgent, you're not running your day.", // home close (Camden 11/22/2026 12:06 PM placement; pushed on his 12:53 PM "push the two tenet changes")
    cta: "Apply for consulting",
    ctaHref: "/apply",
  },

  // Rule 8 of the Voice Signature: the tagline closes everything.
  footer: {
    tagline: "Pallume Overwatch. Clarity for your business.",
    // D-447 (Camden 11/20/2026 11:27 AM, "Yes, form only"; applies D-220): the contact form is the one route.
    // The address stays live and forwarding; it is not shown on the site.
    contact: { label: "Questions? Use the contact form", href: "/contact" },
    links: [
      { label: "Privacy", href: "/privacy-policy" },
      { label: "Terms", href: "/terms-of-service" },
    ],
  },

  about: {
    meta: {
      title: "About Camden Bennett — Pallume Overwatch",
      description:
        "Navy diver and intelligence officer, Wyoming real estate broker, and the first user of every part of Pallume Overwatch.",
    },
    headline: ["Do what matters.", "The rest can wait."], // the founding tenet, his words (Camden 11/22/2026 12:42 PM; pushed 12:53 PM)
    paragraphs: [
      "That's the line I wish someone had said to me years earlier. I was the managing broker of the top-producing brokerage in Sublette County, and I knew exactly which work would grow it. I just never got to it. The phone, the questions, the fires, the emails got the best hours of every day.",
      "I tried earlier mornings, headphones, notebooks, three calendars, a shelf of productivity books, and every app with a checkbox. Some of it helped for a week.",
      "What finally worked was a system built around my real days instead of my good intentions, run every morning until the evidence showed up. That system is what Pallume sells, and I still run it on my own business.",
    ],
  },

  consultingPage: {
    meta: {
      title: "Consulting — Pallume Overwatch",
      description: "Fixed-scope, fixed-fee work on business problems, with a defined end."
    },
    applyNote: "Applications are read by me, not a funnel.",
  },

  // /contact, its own page (D-426, Camden 11/17/2026: "Approve as drafted").
  // Reply-time line verbatim per D-351. Meta title and description are not
  // part of the approved words; they reuse the headline and line 1.
  contactPage: {
    meta: {
      title: "Write to me — Pallume Overwatch",
      description:
        "Own Overwatch or still deciding, this form comes straight to me. No phone, no help desk, nobody else reading it.",
    },
    headline: "Write to me.",
    paragraphs: [
      "Own Overwatch or still deciding, this form comes straight to me. No phone, no help desk, nobody else reading it.",
      "I read every message, usually within one business day.",
    ],
    webinarPrompt: "Haven't seen how it works yet?",
    webinarButton: "Save a seat",
  },

  // The one contact form, on /contact and /consulting (D-426). The API accepts
  // only these five purposes; the email subject is "{purpose} from {name}".
  contactForm: {
    nameLabel: "Name",
    emailLabel: "Email",
    purposeLabel: "What's this about?",
    purposes: [
      "A question before I buy",
      "Help with my Overwatch",
      "Feedback or a request",
      "A refund (within 21 days)",
      "Consulting",
    ],
    messageLabel: "Your message",
    send: "Send",
    sent: "Sent. I read every message myself.",
    error: "That didn't send. Try again in a minute.",
  },

  faq: [
    {
      q: "Isn't this just ChatGPT with extra steps?",
      a: "No. It runs in Claude, on your own computer, in a folder that holds everything you've written and everything built from it. A chat forgets. This doesn't, because the folder is the memory.",
    },
    {
      q: "What do I need?",
      a: "A paid Claude plan in your own name (Pro is enough to start, and heavier use may call for a higher plan), the Claude desktop app on a Mac or PC, and the willingness to write a little most days.",
    },
    {
      q: "How much time does it take?",
      a: "A few minutes, most days. Three mornings a week is the floor. A short entry counts.",
    },
    {
      q: "Can Pallume read my journal?",
      a: "No. It lives on your computer and in your Claude account.",
    },
    {
      q: "Is it a subscription?",
      a: "No. You buy it once. The only ongoing cost is your own Claude plan, which you pay Anthropic directly.",
    },
    {
      q: "Is there a free trial?",
      // Matched to the webinar page, "no build lesson" (Camden 11/22/2026 12:45 PM, "Yes, change it").
      a: "No. What's free is the videos and the webinar, where you watch it do real work. The finished system is paid at purchase.",
    },
    {
      q: "Can I get a refund?",
      a: "Yes, within 21 days of purchase, no conditions.",
    },
    {
      q: "Can I use my work account?",
      a: "Use your own. What you write belongs to you, and an employer's account belongs to the employer.",
    },
    {
      q: "When can I buy it?",
      // Matched to the webinar page (Camden 11/23/2026 10:40 AM, "yes").
      a: "At the webinar. Leave your email on the webinar page, and I'll send you the date the day it's set."
    },
    {
      q: "What is the consulting?", // was "Is the consulting coaching?" (Camden 11/22/2026 12:47 PM, "yes, remove \"coaching\"")
      a: "It's fixed-scope work on one problem worth solving, with a fixed fee and a defined end. No monthly retainer.",
    },
    {
      q: "Is there a free call?",
      a: "The webinar is the free call. You'll see the whole system and get your questions answered live.",
    },
  ],
};

// ── /setup: the unlisted Plan B setup page (D-222, D-219) ────────────────────
// Unlisted: noindex, disallowed in robots.txt, absent from the sitemap, the nav,
// the footer and every internal link. The page needs no key to view; the key is
// pasted into Claude, never into this page.
// Markup in these strings: **bold**, and {{token}} for a link the page supplies:
// {{step1Link}}, {{step2Link}}, {{claudeDownload}}, {{contact}}.
// Every `slot` is a placeholder for a real screenshot or video Camden records.
// Every `camden` line is an open item for Camden and renders visibly on the page,
// so the page cannot ship with one unanswered by accident.
// DRAFT for Camden's review (10/30/2026). Public copy: his wording governs.
export const setupPage = {
  meta: {
    title: "Set up Pallume Overwatch",
    description: "Setup steps for Overwatch.",
  },

  // The two first lines the links type into Claude (typed, not sent).
  // Kept short on purpose: two earlier link failures with long first lines were
  // never explained. Line one is 228 characters since 11/15/2026 (the zip's SETUP.txt now carries the key step, the zip delete and the closing words; Connector-Install-Design-2026-11-15.md; the 254 version was rehearsed, this one is not yet; rehearsed up to 255; the 253 version ended "Done. Go to step 2.", changed 11/06/2026 so the buyer knows step 2 is on this page); the buyer pastes the key after it.
  links: {
    step1: {
      folder: "~/Documents",
      firstLine:
        "If ~/Documents/Overwatch exists, stop and say so. Else download https://mcp.pallume.com/package with my key as an Authorization: Bearer header, unzip into ~/Documents, then follow ~/Documents/Overwatch/SETUP.txt exactly. My key:",
      label: "Get my Overwatch files",
    },
    // The working-folder check, exactly as Foolproof-Setup-Design-v0.2 section D.
    step2: {
      folder: "~/Documents/Overwatch",
      firstLine:
        "If your working folder is named Overwatch, reply: Overwatch is ready. If not, reply: Wrong folder, and tell me the name of the folder you are in.",
      label: "Open Overwatch",
    },
    claudeDownload: { label: "claude.com/download", href: "https://claude.com/download" },
    // D-220: the contact form is the one contact route. /contact redirects to
    // /consulting; the anchor lands on the form itself.
    contact: { label: "the contact form", href: "/consulting#contact" },
  },

  headline: ["Set up Overwatch.", "Three steps, on your Mac."],
  intro: [
    "Keep this page open beside Claude. Your key is in the email that sent you here.",
  ],
  pc: {
    text: "On a Windows PC? The PC version isn't ready. Send a message through {{contact}} first.",
    camden: "PC wording and PC steps. The claude:// links with ~ are untested on Windows (design doc U1); nothing here claims they work there.",
    slot: { kind: "Windows", id: "PC", shows: "The PC version of every step, video and still on this page, once U1 passes on a Windows PC." },
  },

  // Shortened 11/06/2026 (Camden approved Setup-Page-Short-Draft-2026-11-06.md): 712 words to about 305.
  // Cut: where-the-files-land intro, "Why not Always allow?", the separate permission section (now step 4),
  // "may ask again", the trust-folder lines, "Buttons above the box", the step 1 can't-write recovery.
  sections: [
    {
      id: "before",
      heading: "Before you start",
      groups: [
        {
          steps: [
            "Make a Claude account at claude.ai with your own email, if you don't have one.",
            "In Claude, click your name in the lower left, then Settings, then Billing. Click Upgrade plan, then Get Pro plan. You pay Anthropic directly. It is separate from Overwatch.",
            "Get the Claude app from {{claudeDownload}} and sign in.",
            "Have your key, from the email.",
            "Use a Claude account and a computer only you use: Overwatch keeps your work in a folder there.",
          ],
        },
      ],
      slots: [
        { kind: "Video", id: "V1, Mac", shows: "Installing the Claude app: claude.com/download, Download for macOS, drag Claude onto Applications, open it, sign in. Fresh Mac account, nothing personal on screen. Captioned, no sound needed." },
      ],
      camden: [
        "The first three steps were added 11/15/2026 for a buyer who has never paid for Claude. The Pro step's clicks match Anthropic's help page \"How do I sign up for the Pro plan?\" (dated 08/06/2026, read 11/21/2026); Camden approved spelling them out 11/21/2026 5:17 PM. Not yet seen on a fresh account.",
      ],
    },
    {
      id: "files",
      heading: "Step 1. Get your Overwatch files",
      groups: [
        {
          steps: [
            "Copy your key. Only the key, nothing around it.",
            "Click the button: {{step1Link}} Then click **Allow** in Safari, or **Open Claude** in Chrome.",
            "In the new session, click at the end of the typed line, right after **My key:**. Paste your key (Command-V). Press **Return**.",
            "When Claude asks permission, click the small arrow beside **Always allow**, then **Allow once**. Do this each time it asks.",
          ],
        },
      ],
      slots: [
        { kind: "Image", id: "S3, Mac", shows: "The browser's open-Claude box, Safari and Chrome side by side, Allow and Open Claude circled, Cancel crossed out. Real boxes, captured on the shoot." },
        { kind: "Image", id: "AO, Mac", shows: "Camden's real screenshot of the permission box, with an arrow drawn to the small arrow at the right edge of Always allow, and Allow once showing in the menu it opens. Nothing personal visible; the key not visible." },
        { kind: "Video", id: "B1, Mac", shows: "Step 1 end to end on a fresh Mac account: copy the key, click the link, allow the browser box, paste the key at the end of the typed line, Return, the permission box (small arrow, Allow once), and Claude reporting the Overwatch folder in Documents. Key blurred." },
      ],
      camden: [
        "The browser box wording (Allow, Open Claude) is from the design doc and has not been captured on this flow; correct it from the real boxes.",
      ],
      done: "**Done when** Claude says: Done. Go to step 2 on the Overwatch setup page.",
      ifNot: [
        "**Key refused?** Copy it from the email again and start step 1 over. Refused twice, or Claude says Overwatch is already here: don't move anything. Send a message through {{contact}}.",
      ],
      doneCamden: "What the session says when it finishes has only been seen against the local stand-in, never the real address; check this line against the rehearsal (Plan B test path, step 6).",
    },
    {
      id: "open",
      heading: "Step 2. Open Overwatch",
      lead: [
        "In a new session, not the step 1 one.",
      ],
      groups: [
        {
          steps: [
            "Click the button: {{step2Link}} Then click **Allow** or **Open Claude**.",
            "Press **Return**.",
          ],
        },
      ],
      notes: ["If a session ever offers to move itself to another folder, say no."],
      slots: [
        { kind: "Video", id: "V4, Mac", shows: "Step 2: click Open Overwatch, allow the browser box, the new session on Overwatch with the line typed, Return, and the answer beginning 'Overwatch is ready.'" },
        { kind: "Image", id: "S4, Mac", shows: "The answer, right and wrong: 'Overwatch is ready.' and what follows it, beside a 'Wrong folder' answer naming Documents." },
      ],
      camden: [
        "Overwatch's reply to this line is not built yet: the Executor carries no 'Overwatch is ready' rule (design doc section D, the Executor change owed). Confirm the right-folder reply before a buyer sees this page.",
      ],
      done: "**Done when** the answer begins: Overwatch is ready.",
      ifNot: [
        "**Claude says the Pallume connector did not answer?** Quit Claude, open it again, and click the step 2 button once more. If it says so again, send a message through {{contact}}.",
      ],
    },
    {
      id: "wrong-folder",
      heading: "If it says Wrong folder, or nothing opens",
      groups: [
        {
          steps: [
            "In Claude, click the Code symbol **</>** at the top left, above the left sidebar. You see **+ New** at the top left.",
            "Click **+ New**. A new session opens with an empty typing box.",
            "Click the folder button under the typing box. A short list opens.",
            "Click **Open folder**. A folder window opens.",
            "Click **Documents** on the left of that window. The window shows your Documents folder.",
            "Double-click **Overwatch**. The window shows what is inside Overwatch.",
            "Click **Open**. The folder button under the typing box now says **Overwatch**.",
            "Click **Copy** on the line below. The button says **Copied**.",
          ],
          copy: "step2",
        },
        {
          steps: [
            "Click in the typing box in Claude. Press Command-V. The line shows in the box.",
            "Press **Return**.",
          ],
        },
      ],
      slots: [
        { kind: "Image", id: "S5, Mac", shows: "The folder window inside Overwatch (title reads Overwatch, Open circled), beside the wrong state: the window on Documents with nothing selected." },
      ],
      done: "**Done when** the answer begins: Overwatch is ready.",
      camden: [],
      ifNot: [
        "Still wrong? Send a message through {{contact}} and say which step you're on.",
      ],
    },
    // D-637 (Camden 12/07/2026 1:42 PM and 7:01 PM): users learn to set Auto early. The label "Auto" is INFERRED; his next live test confirms it.
    {
      id: "auto",
      heading: "Step 3. Turn on Auto",
      groups: [
        {
          steps: [
            "Click the mode selector in the row under the typing box. Click **Auto**.",
          ],
        },
      ],
      slots: [],
      camden: [],
      done: "**Done when** the selector says Auto.",
    },
  ],

  copyLabel: "Copy",
  copiedLabel: "Copied",
  typedLineSummary: "What the step 1 line asks Claude to do",

  // Voice Signature rule 8: the tagline closes everything.
  tagline: "Pallume Overwatch. Clarity for your business.",
} as const;
