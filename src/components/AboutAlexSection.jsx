"use client";

import {
  ArrowUpRight,
  Cpu,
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
  { value: "43 Tools", label: "Hope Dual-Brain AI", sub: "Gemini + Edge Ollama FastMCP" },
  { value: "100+ Builders", label: "Hackhive 0-to-1", sub: "Outbound community funnel" },
  { value: "14 Mos", label: "Contributor → VP", sub: "Livewires (40+ members)" },
  { value: "3,000+ / 350+", label: "Attendees / Volunteers", sub: "SRMIST SDG 04 & 3 sponsors" },
];

const SHIPPED_SYSTEMS = [
  {
    name: "Hope",
    badge: "Dual-Brain AI · 43 FastMCP Tools",
    highlight: true,
    url: "https://github.com/AlexBrighten/Hope",
    urlLabel: "github.com/AlexBrighten/Hope",
    summary:
      "Dual-Brain Autonomous Executive AI Agent (Cloud Gemini + Edge Ollama) operating 43 FastMCP tools across Gmail, Calendar, Docs, Sheets, GitHub, and Puppeteer with a zero-cost mobile PWA and 1-click lock-screen approvals.",
    tags: ["FastMCP (43 Tools)", "Gemini API", "Edge Ollama", "Puppeteer", "Mobile PWA"],
  },
  {
    name: "Portman",
    badge: "VS Code Extension · 40+ Frameworks",
    url: "https://github.com/AlexBrighten/portman",
    urlLabel: "github.com/AlexBrighten/portman",
    summary:
      "VS Code sidebar process manager detecting 40+ frameworks (Next.js, Vite, Django, Docker), auto-watching terminal EADDRINUSE collisions, and delivering 1-click zombie process termination.",
    tags: ["VS Code API", "TypeScript", "EADDRINUSE Watcher", "Docker"],
  },
  {
    name: "JobPulse",
    badge: "Chrome MV3 + Next.js Analytics",
    url: "https://github.com/AlexBrighten/JobPulse",
    urlLabel: "github.com/AlexBrighten/JobPulse",
    summary:
      "Manifest V3 Chrome Extension + Next.js analytics dashboard with 1-click scraping (LinkedIn, Indeed, Ashby), encrypted local IndexedDB resume vaults + Cloud Firestore sync, and A/B resume callback analytics.",
    tags: ["Manifest V3", "IndexedDB", "Cloud Firestore", "A/B Analytics"],
  },
  {
    name: "Spidey Tracker",
    badge: "Offline-First Deep Work PWA",
    url: "https://github.com/AlexBrighten/Alex-Spidey-Tracker-",
    urlLabel: "github.com/AlexBrighten/Alex-Spidey-Tracker-",
    summary:
      "Offline-first Deep Work PWA powered by drift-free Web Worker blobs on an isolated CPU thread to bypass tab throttling, paired with Page Visibility API auto-abort anti-distraction enforcement.",
    tags: ["Web Worker Blobs", "Page Visibility API", "React 18", "PWA"],
  },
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

const UNPROMPTED_DOSSIERS = [
  {
    company: "Stoa",
    tag: "Secondary GPU Compute",
    href: "https://alexjobbrighten.vercel.app/stoa",
    urlDisplay: "alexjobbrighten.vercel.app/stoa",
    desc: "Secondary GPU compute pricing models (8x A100 $0 GAAP book vs. $53.2k clearing mark, Blackwell vs. Hopper spreads) + 90-day acquisition funnel targeting 50–100 institutional participants.",
  },
  {
    company: "Wefunder",
    tag: "Founder-Scouting Memo",
    href: "https://alexjobbrighten.vercel.app/wefunder",
    urlDisplay: "alexjobbrighten.vercel.app/wefunder",
    desc: "Two-tier hurdle filter yielding 5 shortlisted founders across Climate Tech, Vertical SaaS, DevTools, and AI Agents alongside a documented 13-startup kill list.",
  },
  {
    company: "Latted",
    tag: "GTM Work Sample",
    href: "https://alexjobbrighten.vercel.app/latted",
    urlDisplay: "alexjobbrighten.vercel.app/latted",
    desc: "“How I’d win GloGlo for Latted” — independent GTM execution memo with channel teardowns and customer acquisition plays.",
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

        {/* 2. Shipped Technical Systems */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-800" />
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-neutral-950 m-0">
                Shipped Technical Systems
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SHIPPED_SYSTEMS.map((proj) => (
              <a
                key={proj.name}
                href={proj.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group rounded-lg border p-5 flex flex-col justify-between gap-4 transition-all no-underline ${
                  proj.highlight
                    ? "bg-[#052e16] text-white border-emerald-700/70 hover:border-[#3eeba3]"
                    : "bg-white text-neutral-900 border-neutral-200 hover:border-emerald-700/60 shadow-2xs"
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                        proj.highlight
                          ? "bg-[#03200f] text-[#3eeba3] border-emerald-700/70"
                          : "bg-emerald-50 text-emerald-800 border-emerald-200"
                      }`}
                    >
                      {proj.badge}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[11px] ${
                        proj.highlight
                          ? "text-[#3eeba3] group-hover:underline"
                          : "text-neutral-500 group-hover:text-emerald-800"
                      }`}
                    >
                      <span>GitHub</span>
                      <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>

                  <h4
                    className={`text-base sm:text-lg font-bold tracking-tight m-0 ${
                      proj.highlight
                        ? "text-white group-hover:text-[#3eeba3]"
                        : "text-neutral-950 group-hover:text-emerald-800"
                    } transition-colors`}
                  >
                    {proj.name}
                  </h4>

                  <p
                    className={`text-xs sm:text-[13px] leading-relaxed m-0 ${
                      proj.highlight ? "text-emerald-100/90" : "text-neutral-700"
                    }`}
                  >
                    {proj.summary}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
                          proj.highlight
                            ? "bg-[#03200f] text-emerald-100 border-emerald-800"
                            : "bg-neutral-50 text-neutral-700 border-neutral-200"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div
                    className={`font-mono text-[11px] truncate ${
                      proj.highlight ? "text-emerald-200/80" : "text-neutral-500"
                    }`}
                  >
                    {proj.urlLabel}
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* 5th Shipped System: Published npm CLI Scaffolder */}
          <div className="bg-white border border-neutral-200 rounded-lg px-5 py-3.5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#0d0d0d] text-[#3eeba3]">
                170+ ⭐
              </span>
              <span className="font-bold text-neutral-950">Published npm CLI Scaffolder</span>
              <span className="text-neutral-600">
                Developer CLI tooling listed on CV with 170+ GitHub stars.
              </span>
            </div>
            <a
              href="https://alexjobbrighten.vercel.app/cv"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] font-semibold text-emerald-800 hover:underline inline-flex items-center gap-1 shrink-0 no-underline"
            >
              <span>Listed on CV</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* 3. Leadership & Growth Track Record */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-800" />
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-neutral-950 m-0">
              Leadership &amp; Growth Track Record
            </h3>
          </div>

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

        {/* 4. Unprompted Founder & Market Dossiers */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-neutral-950 m-0">
                Unprompted Founder &amp; Market Dossiers
              </h3>
              <p className="text-xs text-neutral-600 mt-1 mb-0">
                Published proof-of-work teardowns built before an intro call.
              </p>
            </div>
            <a
              href="https://alexjobbrighten.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs font-bold text-emerald-800 hover:text-emerald-950 hover:underline inline-flex items-center gap-1 no-underline"
            >
              <span>alexjobbrighten.vercel.app</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {UNPROMPTED_DOSSIERS.map((dossier) => (
              <a
                key={dossier.company}
                href={dossier.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white border border-neutral-200 hover:border-emerald-700/60 rounded-lg p-5 shadow-2xs flex flex-col justify-between gap-3 transition-all no-underline"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-neutral-100 text-neutral-700 border border-neutral-200">
                      {dossier.tag}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-emerald-800 transition-colors" />
                  </div>
                  <h4 className="text-base font-bold text-neutral-950 group-hover:text-emerald-800 transition-colors m-0">
                    {dossier.company}
                  </h4>
                  <p className="text-xs text-neutral-700 leading-relaxed m-0">
                    {dossier.desc}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-emerald-800 group-hover:underline truncate">
                  {dossier.urlDisplay}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
