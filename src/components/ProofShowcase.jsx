"use client";

import {
  ArrowUpRight,
  Award,
  Bot,
  Code2,
  FolderGit2,
  Globe,
  Handshake,
  Puzzle,
  Terminal,
  Users,
} from "lucide-react";

const PROOF_METRICS = [
  {
    value: "43",
    label: "FastMCP Tools",
    detail: "Hope (Cloud Gemini + Edge Ollama)",
  },
  {
    value: "40+",
    label: "Livewires Members",
    detail: "Served as VP",
  },
  {
    value: "3",
    label: "Sponsors Closed",
    detail: "Hackfinity 1.0",
  },
  {
    value: "3,000+",
    label: "Symposium Attendees",
    detail: "350+ volunteers co-managed at SRMIST",
  },
];

const SHIPPED_PROJECTS = [
  {
    name: "Hope",
    category: "AI Agent · Hybrid",
    surface: "Cloud Gemini + Edge Ollama",
    description:
      "Cloud Gemini + Edge Ollama agent with 43 FastMCP tools and lock-screen approvals.",
    tags: ["Cloud Gemini", "Edge Ollama", "43 FastMCP tools", "Lock-screen approvals"],
    icon: Bot,
  },
  {
    name: "Portman",
    category: "Developer Tool",
    surface: "VS Code",
    description: "VS Code port manager.",
    tags: ["VS Code", "Port manager"],
    icon: Terminal,
  },
  {
    name: "JobPulse",
    category: "Browser Extension",
    surface: "Chrome MV3",
    description: "Chrome MV3 extension.",
    tags: ["Chrome", "MV3 extension"],
    icon: Puzzle,
  },
];

const COMMUNITY_OPS = [
  {
    org: "Hackhive",
    role: "Co-founder",
    detail: "Co-founded Hackhive.",
    icon: Users,
  },
  {
    org: "Livewires",
    role: "Vice President",
    detail: "40+ members.",
    icon: Award,
  },
  {
    org: "Hackfinity 1.0",
    role: "Sponsorships",
    detail: "Closed 3 sponsors.",
    icon: Handshake,
  },
  {
    org: "SRMIST Symposium",
    role: "Operations",
    detail: "Co-managed 350+ volunteers for 3,000+ attendees.",
    icon: FolderGit2,
  },
];

export default function ProofShowcase() {
  return (
    <section
      id="proof"
      className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#f9fafb] text-neutral-900 border-t border-neutral-200 scroll-mt-14 font-sans"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-emerald-800 font-bold mb-3">
              <span className="w-2.5 h-2.5 bg-[#3eeba3] inline-block shadow-2xs" />
              <span>PROOF &amp; SHIPPED WORK</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 m-0">
              Proof &amp; Shipped Work
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base max-w-2xl mt-2 leading-relaxed m-0">
              Verified developer projects, agent tooling, and community operations already shipped alongside this application.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="https://alexjobbrighten.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-neutral-950 hover:bg-neutral-800 text-white font-mono text-xs font-semibold transition-colors no-underline shadow-2xs"
            >
              <Globe className="w-3.5 h-3.5 text-[#3eeba3]" />
              <span>Full Portfolio</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
            </a>
            <a
              href="https://github.com/AlexBrighten"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white hover:bg-neutral-50 border border-neutral-300 hover:border-neutral-400 text-neutral-900 font-mono text-xs font-semibold transition-colors no-underline shadow-2xs"
            >
              <Code2 className="w-3.5 h-3.5 text-emerald-700" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
            </a>
          </div>
        </div>

        {/* Scannable Proof Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {PROOF_METRICS.map((item) => (
            <div
              key={item.label}
              className="bg-white border border-neutral-200 rounded-lg p-4 sm:p-5 shadow-2xs"
            >
              <div className="font-mono text-[11px] text-neutral-500 uppercase font-semibold">
                {item.label}
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-neutral-950 font-mono mt-1.5">
                {item.value}
              </div>
              <div className="text-xs text-emerald-800 font-medium mt-1 leading-snug">
                {item.detail}
              </div>
            </div>
          ))}
        </div>

        {/* Shipped Projects */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider font-bold text-neutral-500">
              Shipped Projects
            </span>
            <span className="font-mono text-[11px] text-neutral-500">
              3 verified builds
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SHIPPED_PROJECTS.map((project) => {
              const Icon = project.icon;
              return (
                <div
                  key={project.name}
                  className="bg-white border border-neutral-200 hover:border-emerald-400 rounded-lg p-5 sm:p-6 shadow-2xs transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-9 h-9 rounded-md bg-neutral-100 border border-neutral-200 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-emerald-700" />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                        {project.surface}
                      </span>
                    </div>

                    <div>
                      <div className="font-mono text-[11px] text-neutral-500 font-medium">
                        {project.category}
                      </div>
                      <h3 className="text-lg font-bold text-neutral-950 tracking-tight m-0 mt-0.5">
                        {project.name}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-[13px] text-neutral-700 leading-relaxed m-0">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-neutral-100">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-neutral-100 text-neutral-700 border border-neutral-200/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Community & Ops */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider font-bold text-neutral-500">
              Community &amp; Ops
            </span>
            <span className="font-mono text-[11px] text-neutral-500">
              Founding, sponsorship &amp; event scale
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COMMUNITY_OPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.org}
                  className="bg-white border border-neutral-200 rounded-lg p-5 shadow-2xs space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase text-emerald-800">
                      {item.role}
                    </span>
                    <Icon className="w-4 h-4 text-neutral-500 shrink-0" />
                  </div>
                  <h3 className="text-base font-bold text-neutral-950 tracking-tight m-0">
                    {item.org}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-neutral-700 leading-relaxed m-0">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Portfolio & GitHub Callout Bar */}
        <div className="bg-white border border-neutral-200 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
          <div className="space-y-0.5">
            <div className="font-mono text-[11px] uppercase font-bold text-emerald-800">
              Source &amp; Portfolio
            </div>
            <p className="text-xs sm:text-[13px] text-neutral-700 m-0">
              Explore full project history on Alex&apos;s portfolio and GitHub profile.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://alexjobbrighten.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-800 hover:text-emerald-950 underline underline-offset-4"
            >
              <span>alexjobbrighten.vercel.app</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <span className="text-neutral-300 font-mono text-xs" aria-hidden="true">
              /
            </span>
            <a
              href="https://github.com/AlexBrighten"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-neutral-800 hover:text-neutral-950 underline underline-offset-4"
            >
              <span>github.com/AlexBrighten</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
