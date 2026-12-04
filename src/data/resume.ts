// Single source for the resume. The PDF (`pnpm resume`) renders from this
// file, so edit here and re-run `pnpm resume` to refresh it.
//
// Facts here must match reference letters and LinkedIn (they get checked for
// visas): WakaTime Feb 2024 – Nov 2025, Playense 2019 – 2021, and the degree
// was not completed. Text wrapped in **double asterisks** renders bold.

export type ResumeLink = { label: string; href: string };

export type ResumeRole = {
  title: string;
  org: string;
  orgHref?: string;
  where: string;
  dates: string;
  intro?: string;
  bullets: string[];
};

export type ResumeApp = {
  name: string;
  href: string;
  users?: string;
  text: string;
};

export const PDF_PATH = "/Rohidul_Islam_Resume.pdf";

export const resume = {
  name: "Rohidul Islam",
  headline: "AI Product Engineer, full-stack TypeScript",
  location:
    "Dhaka, Bangladesh (UTC+6) · Relocating to the EU or UK, needs visa sponsorship",
  links: [
    { label: "hi@rohid.me", href: "mailto:hi@rohid.me" },
    { label: "rohid.me", href: "https://rohid.me" },
    {
      label: "linkedin.com/in/rohiddev",
      href: "https://www.linkedin.com/in/rohiddev/",
    },
    { label: "github.com/iam-rohid", href: "https://github.com/iam-rohid" },
  ] satisfies ResumeLink[],

  summary: [
    "I build AI products end to end in TypeScript: the retrieval pipeline, the agent and its tools, the API around them, and the interface people actually use. Since 2023 that has meant SiteAssist, a RAG support platform I built and run on my own, StoreShots, an agent that designs App Store screenshots and checks its own work, and AI apps on the App Store used by more than 5,000 people.",
    "Before that I spent close to two years building Wonderful.dev with WakaTime's founder, a developer platform that now has 10,000+ users. I've shipped software for 6+ years, 4+ of them remote with founders in the US and Germany, so I'm used to owning a problem, not just a ticket.",
  ],

  skills: [
    {
      area: "AI engineering",
      items:
        "RAG (chunking, embeddings, Pinecone, pgvector), tool calling, agent loops that render and review their own output, structured output, streaming UIs, vision models, OCR",
    },
    {
      area: "AI tooling",
      items:
        "Vercel AI SDK, Claude Agent SDK, Mastra, LangChain, OpenRouter; Claude, GPT and Gemini in production",
    },
    {
      area: "TypeScript stack",
      items:
        "Node.js, Next.js, React, tRPC, TanStack Start and Query, Tailwind CSS",
    },
    {
      area: "Data and infra",
      items:
        "PostgreSQL, Convex, Supabase, Upstash QStash, Cloudflare Workers, Vercel, AWS, Docker, GitHub Actions, PostHog",
    },
    {
      area: "Mobile",
      items: "React Native, Expo, SwiftUI, App Store and Google Play releases",
    },
    {
      area: "Languages",
      items: "TypeScript, JavaScript, Swift, Python, Dart, C#",
    },
  ],

  experience: [
    {
      title: "Founder & AI Product Engineer",
      org: "ByteForm LLC",
      where: "Remote",
      dates: "Dec 2025 – Present",
      intro:
        "My own AI products, built and run solo: product, architecture, infrastructure and billing. SiteAssist started in 2023 as a side project alongside client work.",
      bullets: [
        "**SiteAssist** (siteassist.io): a RAG support platform. Companies point it at their docs, paste one script tag, and get a chatbot that answers from their own content, with sources. 100+ users have built more than 100 bots on it, including the one on TypeScript.tv.",
        "Cut typical answer time from about 6 seconds to 2. I moved embeddings out of Postgres (pgvector) into Pinecone, re-chunked content so a query pulls back only what it needs, and dropped database round trips by keeping retrieval metadata next to the vectors.",
        "Built **Actions**, a no-code tool-calling layer: customers describe when the bot should call their API or show a button, and the model decides at runtime. Ingestion crawls 5,000+ pages per site through queued, batched jobs with retries (Upstash QStash).",
        "**StoreShots** (storeshots.design): an agent that turns raw app screenshots into a full App Store and Play Store set. A vision model reads the app, then the agent designs on a resolution-independent canvas through tools, renders what it made, and fixes overlaps and overflow before the user sees anything. 52 users from a few Reddit posts; token cost per set paused the beta and taught me to budget models per step.",
        "**OpenASO** (openaso.byteform.co): an open-source ASO desktop app (Electron, SQLite) with a built-in MCP server for AI-driven keyword research.",
      ],
    },
    {
      title: "Full-Stack Engineer (contract)",
      org: "WakaTime",
      orgHref: "https://wakatime.com",
      where: "Remote, US",
      dates: "Feb 2024 – Nov 2025",
      intro:
        "Worked directly with the founder on Wonderful.dev, a social and hiring platform for developers. Two of us built and ran the whole product.",
      bullets: [
        "**Wonderful.dev** now has 10,000+ developers on the web, iOS and Android. I owned everything users touch and the API layer behind it: tRPC endpoints, the Postgres queries feeding them, and the screens on web and mobile. Redesigned the web app and helped move it to the Next.js App Router.",
        "Built the mobile app on my own with Expo and React Native in the same monorepo, covering both the social and hiring sides with a one-tap switch, and shipped it to the App Store and Google Play.",
        "Kept one set of types across server, web and mobile through tRPC, so an API change flags every broken call site at compile time. With two people shipping three codebases, that mattered a lot.",
        "Built real-time messaging, notifications with mobile push, and the scheduled jobs behind them. Also shipped Crackboard (a live leaderboard), WTKit (WakaTime stats on mobile), a macOS Electron app, and **Oaklang**, an AI vocabulary-learning app.",
      ],
    },
    {
      title: "Freelance Full-Stack & Mobile Developer",
      org: "4–5 long-term clients, mainly in Germany",
      where: "Remote",
      dates: "2020 – 2024",
      bullets: [
        "**Securely**: rebuilt the frontend and the end-to-end user flows of a security-focused product.",
        "**Programming Tutorials**: built a cross-platform iOS and Android learning app serving 1,200+ video tutorials.",
        "**Freelancers BD**: designed and built the web frontend and mobile app for a Bangladesh government project managing freelancer identity.",
      ],
    },
    {
      title: "Game Developer (full-time)",
      org: "Playense",
      where: "Dhaka, Bangladesh",
      dates: "2019 – 2021",
      bullets: [
        "Designed, built and published 10+ hyper-casual mobile games for iOS and Android with Unity and C#, in a small on-site team.",
      ],
    },
  ] satisfies ResumeRole[],

  apps: {
    intro:
      "Built and run solo with React Native, Expo, SwiftUI, Convex and the Vercel AI SDK.",
    items: [
      {
        name: "Revvd AI",
        href: "https://apps.apple.com/us/app/ai-car-designer-mods-revvd/id6808290517",
        users: "2,600+ users",
        text: "Photograph your car, try 165 mods (wraps, rims, body kits, stance) as AI-edited images, then turn the build into a short AI video. Subscription.",
      },
      {
        name: "Ick",
        href: "https://apps.apple.com/us/app/ick-ai-red-flag-chat-analyzer/id6780804262",
        users: "2,500+ users",
        text: "Reads a whole WhatsApp chat and reports effort split, reply-time patterns and red and green flags as a shareable card. Subscription.",
      },
      {
        name: "QuizScan AI",
        href: "https://apps.apple.com/us/app/quizscan-ai-study-quiz/id6759539406",
        text: "Turns notes, PDFs, photos and YouTube videos into quizzes and flashcards, with an OCR pipeline and agents on Convex.",
      },
      {
        name: "PostMind",
        href: "https://apps.apple.com/us/app/postmind-ai-post-writer/id6473770693",
        text: "Drafts posts and replies for X, Bluesky and LinkedIn from a shared screenshot, with a streaming backend.",
      },
    ] satisfies ResumeApp[],
  },

  education: {
    school: "University of Asia Pacific, Dhaka",
    text: "B.Sc. Computer Science and Engineering: completed 3 semesters, then left to work full-time as a game developer at Playense.",
  },

  details: [
    {
      label: "Work permit",
      text: "Needs sponsorship. Eligible for Germany's EU Blue Card through the IT-specialist route and for the Dutch highly skilled migrant permit. Happy to start remotely on contract while the visa is processed.",
    },
    {
      label: "Languages",
      text: "English (professional working proficiency), Bengali (native)",
    },
  ],
};
