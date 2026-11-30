"use client";

import {
  ArrowUpRight,
  ExternalLink,
  FileText,
  Globe,
  Headphones,
  Layers,
  Mail,
  MapPin,
  Terminal,
  Users,
} from "lucide-react";

const PROOF_METRICS = [
  { value: "43 Tools", label: "Dual-Brain AI Agent", sub: "Gemini + Edge Ollama FastMCP" },
  { value: "100+ Builders", label: "Hackhive 0-to-1", sub: "Outbound community funnel" },
  { value: "14 Mos", label: "Contributor → VP", sub: "Livewires (40+ members)" },
  { value: "3,000+ / 350+", label: "Attendees / Volunteers", sub: "SRMIST SDG 04 & 3 sponsors" },
];

const BUILT_HIGHLIGHTS = [
  "AI Agents & 43 FastMCP Tools",
  "Dev CLI (170+ ★) & IDE Tooling",
  "Chrome MV3 & Full-Stack PWAs",
];

const TRACK_RECORD = [
  {
    role: "Co-Founder",
    org: "Hackhive",
    timeline: "Jan – May 2026",
    pill: "0-to-1 Funnel · 100+ Builders",
    accent: "text-amber-800 bg-amber-50 border-amber-200",
    detail:
      "Bootstrapped a 0-to-1 student builder community and outbound funnel onboarding 100+ active builders; made the disciplined call to right-size membership when leadership bandwidth risked cohort quality over vanity metrics.",
  },
  {
    role: "Vice President",
    org: "Livewires (SRMIST)",
    timeline: "Jan 2024 – Mar 2026",
    pill: "Contributor → VP in 14 Mos",
    accent: "text-emerald-800 bg-emerald-50 border-emerald-200",
    detail:
      "Promoted Contributor → Head of Design → VP in 14 months; steered weekly operations, budgets, and creative direction for 40+ club members across campus-wide hackathons and initiatives.",
  },
  {
    role: "Youth Ambassador & Track Lead",
    org: "SRMIST SDG 04 & Hackfinity 1.0",
    timeline: "Nov 2024 – Feb 2026",
    pill: "3,000+ Attendees · 3 Sponsors",
    accent: "text-sky-800 bg-sky-50 border-sky-200",
    detail:
      "Scaled international symposium logistics for 3,000+ attendees and 150+ presenters, co-managed 350+ volunteers, built an automated volunteer credential generator, and pitched & closed 3 corporate sponsors for Hackfinity 1.0.",
  },
  {
    role: "Product Designer & Strategist",
    org: "Curious Bees (SRMIST)",
    timeline: "Feb – Dec 2024",
    pill: "0-to-1 Design System & GTM",
    accent: "text-neutral-800 bg-neutral-100 border-neutral-300",
    detail:
      "Co-led the 0-to-1 platform design system, ran qualitative educator user interviews to prioritize validated demand, and served as the specs-to-GTM bridge for engineering delivery.",
  },
];

const PROFILE_LINKS = [
  {
    label: "Full Portfolio",
    href: "https://alexjobbrighten.vercel.app",
    icon: Globe,
    external: true,
  },
  {
    label: "Resume / CV",
    href: "https://alexjobbrighten.vercel.app/cv",
    icon: FileText,
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/AlexBrighten",
    icon: Terminal,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/alexjob3606",
    icon: Users,
    external: true,
  },
  {
    label: "X (@alex_brighten)",
    href: "https://x.com/alex_brighten",
    icon: ArrowUpRight,
    external: true,
  },
  {
    label: "alexjoba.dev@gmail.com",
    href: "mailto:alexjoba.dev@gmail.com",
    icon: Mail,
    external: false,
  },
];

export default function AboutAlexSection() {
  return (
    <section
      id="about-me"
      className="w-full py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#fafaf9] text-neutral-900 border-t border-neutral-200 scroll-mt-14 font-sans"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        {/* 1. Identity & Positioning Dossier */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-emerald-800 uppercase tracking-wider font-bold block mb-2.5">
                ABOUT ME &amp; TRACK RECORD
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 m-0">
                Alex Job A. — Builder-Operator Who Ships Systems Over Decks
              </h2>
            </div>
            <a
              href="https://alexjobbrighten.vercel.app/cv"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-800 hover:text-emerald-950 hover:underline shrink-0 no-underline"
            >
              <span>View Full CV</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Dark Editorial Identity Card */}
          <div className="bg-[#0d0d0d] text-[#ededed] border border-neutral-800 rounded-lg p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span className="px-2 py-0.5 rounded bg-[#3eeba3]/15 text-[#3eeba3] border border-[#3eeba3]/40 font-bold uppercase">
                    Founder&apos;s Office · Growth &amp; Ops
                  </span>
                  <span className="inline-flex items-center gap-1 text-neutral-300 bg-[#141414] border border-neutral-800 px-2 py-0.5 rounded">
                    <MapPin className="w-3 h-3 text-[#3eeba3]" />
                    <span>BCA Computer Science, SRMIST &apos;26 · Chennai, India</span>
                  </span>
                </div>

                <blockquote className="m-0 pl-3.5 border-l-2 border-[#3eeba3] text-base sm:text-lg font-semibold text-white tracking-tight">
                  &ldquo;Turns chaos into clarity for founders&rdquo;
                  <span className="block text-xs sm:text-[13px] font-normal text-neutral-300 mt-1">
                    Founder&apos;s Office / Growth &amp; Operations generalist who prototypes in code — shipping working MVPs, outbound acquisition funnels, and automated operational workflows instead of slide decks.
                  </span>
                </blockquote>
              </div>

              <div className="lg:max-w-xs w-full bg-[#141414] border border-neutral-800 rounded-lg p-3.5 space-y-2 text-xs">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#3eeba3]">
                  Availability &amp; Logistics
                </div>
                <p className="text-neutral-300 leading-relaxed m-0">
                  Remote-first with <strong className="text-white">full SF hours overlap</strong>, flying into SF for meets now, ready to <strong className="text-white">relocate full-time with visa sponsorship</strong>.
                </p>
              </div>
            </div>

            {/* 4 Quantified Snapshot Tiles */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-1">
              {PROOF_METRICS.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#141414] border border-neutral-800 rounded-lg p-3.5"
                >
                  <div className="font-mono text-lg sm:text-xl font-bold text-[#3eeba3] leading-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-white mt-1">{stat.label}</div>
                  <div className="font-mono text-[10px] text-neutral-400 mt-0.5">{stat.sub}</div>
                </div>
              ))}
            </div>

            {/* Human Note + Direct Links */}
            <div className="pt-4 border-t border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-2.5 text-xs text-neutral-300 max-w-xl">
                <Headphones className="w-4 h-4 text-[#3eeba3] shrink-0 mt-0.5" />
                <p className="m-0 leading-relaxed">
                  <strong className="text-white">Outside work:</strong> live sound engineering &amp; parametric EQ mixing on an <strong className="text-white">Allen &amp; Heath SQ-5 digital mixer</strong>, singing, and weekend builder life.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {PROFILE_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-[#141414] hover:bg-[#1f1f1f] border border-neutral-800 hover:border-[#3eeba3]/50 text-[11px] font-mono text-neutral-200 hover:text-white transition-colors no-underline"
                    >
                      <Icon className="w-3 h-3 text-[#3eeba3]" />
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Projects Summary + Leadership & Growth Track Record */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-800" />
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-neutral-950 m-0">
                Projects Summary &amp; Leadership &amp; Growth Track Record
              </h3>
            </div>
            <a
              href="https://github.com/AlexBrighten"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-emerald-800 hover:text-emerald-950 hover:underline inline-flex items-center gap-1 no-underline"
            >
              <span>github.com/AlexBrighten</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Concise Summary of Shipped Projects */}
          <div className="bg-white border border-neutral-200 rounded-lg p-5 sm:p-6 shadow-2xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                  Shipped Systems Summary
                </div>
                <p className="text-xs sm:text-[13px] text-neutral-700 leading-relaxed m-0">
                  I build and ship production AI agents, developer tools, and full-stack web apps end to end rather than decks. Across my open-source and product work, I&rsquo;ve shipped a dual-brain cloud/edge AI agent (43 FastMCP tools with a mobile lock-screen approval PWA), developer CLI &amp; IDE tooling (including a 170+ star npm scaffolder and a 40+ framework port manager), and Chrome MV3 analytics and offline-first productivity apps.
                </p>
              </div>
              <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 shrink-0">
                <a
                  href="https://alexjobbrighten.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-emerald-800 hover:text-emerald-950 hover:underline no-underline"
                >
                  <span>Explore All Projects</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href="https://github.com/AlexBrighten"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-neutral-600 hover:text-emerald-800 hover:underline no-underline"
                >
                  <span>Browse Source on GitHub</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-neutral-100">
              {BUILT_HIGHLIGHTS.map((item) => (
                <span
                  key={item}
                  className="font-mono text-[10px] font-bold uppercase px-2.5 py-1 rounded bg-emerald-50 text-emerald-800 border border-emerald-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Leadership & Growth Track Record */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TRACK_RECORD.map((item) => (
              <div
                key={item.org}
                className="bg-white border border-neutral-200 rounded-lg p-5 shadow-2xs flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${item.accent}`}
                    >
                      {item.pill}
                    </span>
                    <span className="font-mono text-[11px] text-neutral-500">
                      {item.timeline}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-neutral-950 m-0">
                      {item.org} — <span className="text-emerald-800">{item.role}</span>
                    </h4>
                  </div>

                  <p className="text-xs sm:text-[13px] text-neutral-700 leading-relaxed m-0">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
