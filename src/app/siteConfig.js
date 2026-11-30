// Centralized site configuration for SEO, metadata, and structured data
export const siteConfig = {
  name: "Alex Job A",
  fullName: "Alex Job A",
  title: "Alex Job A | Founding Growth Application for Replicas",
  shortTitle: "Alex Job A | Founding Growth (Replicas)",
  description:
    "An unprompted Founding Growth memo for Replicas covering AI search visibility, Gemini (agy) & YAML Env Config as Code before Jules shuts down Dec 31, Android + RCS Manager texting, Managers vs. general bots, and Dec 7 Trading Day 60.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "https://alexjobbrighten.vercel.app"),
  ogImage: "/opengraph-image",
  author: {
    name: "Alex Job A",
    email: "alexjoba.dev@gmail.com",
    linkedin: "https://linkedin.com/in/alexjob3606",
    github: "https://github.com/AlexBrighten",
    twitter: "https://x.com/alex_brighten",
  },
  keywords: [
    "Alex Job A",
    "Alex Job",
    "Alex Brighten",
    "Replicas Founding Growth",
    "Replicas",
    "Cloud Coding Agents",
    "GEO",
    "AI Search Discovery",
    "Boxes.dev vs Replicas",
    "Northflank vs Replicas",
    "Murmur vs Replicas",
    "Devin Alternatives",
    "Cursor Alternatives",
    "Grok Bot Alternatives",
    "Replicas Managers",
    "Environment Configuration as Code",
    "Antigravity CLI",
    "Gemini Coding Agent",
    "Replicas Android",
    "RCS Manager Texting",
    "Apps on your Mac",
    "Trading Day 60",
    "Sazabi",
    "Voice Coding Agents",
    "Developer Growth",
    "Full Stack Developer",
    "Next.js Developer",
    "Hope AI Agent",
  ],
  googleVerification: "google67eaf5de69c6d68f",
};

export default siteConfig;
