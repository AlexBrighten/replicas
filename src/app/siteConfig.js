export const siteConfig = {
  name: "Alex Job A",
  fullName: "Alex Job A",
  title: "An unprompted growth sprint for Replicas | Alex Job A.",
  shortTitle: "Replicas Growth Sprint | Alex Job A.",
  description:
    "An unprompted look at how I'd grow Replicas across onboarding, search and AI discovery, launches, community and experiments, with real work on the parts I could test without an API key.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "https://alexjobbrighten.vercel.app"),
  ogImage: "/image.png",
  author: {
    name: "Alex Job A",
    email: "alexjoba.dev@gmail.com",
    linkedin: "https://linkedin.com/in/alexjob3606",
    github: "https://github.com/AlexBrighten",
    twitter: "https://x.com/alex_brighten",
  },
  keywords: [
    "Replicas",
    "Replicas Dev",
    "Cloud Coding Agents",
    "Alex Job A",
    "Growth Sprint",
    "Onboarding Funnel",
    "AI Discovery",
    "Technical Distribution",
    "Founder's Office",
  ],
  googleVerification: "google67eaf5de69c6d68f",
};

export default siteConfig;
