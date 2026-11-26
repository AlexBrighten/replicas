"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const FOOTER_COLUMNS = [
  {
    title: "Sections",
    links: [
      { label: "01 What I'd Own", href: "#what-i-would-own" },
      { label: "02 AI Discovery (30 Prompts)", href: "#search-and-ai-discovery" },
      { label: "03 Launches, Voice & Channels", href: "#launches" },
      { label: "04 Experiments & SF Fit", href: "#experiments" },
      { label: "05 Pro Bono Trial Task", href: "#offer" },
    ],
  },
  {
    title: "Replicas Links",
    links: [
      { label: "Replicas.dev", href: "https://replicas.dev", external: true },
      { label: "Gemini (Antigravity) Docs", href: "https://docs.replicas.dev/features/coding-agents/gemini", external: true },
      { label: "Replicas on X (@replicasdev)", href: "https://x.com/replicasdev", external: true },
      { label: "Connor Loi, CEO (@connortbot)", href: "https://x.com/connortbot", external: true },
      { label: "Saai Arora, CTO (@SaaiArora)", href: "https://x.com/SaaiArora", external: true },
      { label: "Replicas LinkedIn", href: "https://www.linkedin.com/company/replicas/", external: true },
      { label: "YC Founding Growth Role", href: "https://www.ycombinator.com/companies/replicas/jobs/fmrVgOj-founding-growth", external: true },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "alexjoba.dev@gmail.com", href: "mailto:alexjoba.dev@gmail.com", external: true },
      { label: "LinkedIn Profile", href: "https://linkedin.com/in/alexjob3606", external: true },
      { label: "GitHub Profile", href: "https://github.com/AlexBrighten", external: true },
      { label: "X (Twitter)", href: "https://x.com/alex_brighten", external: true },
    ],
  },
  {
    title: "Alex Job A",
    links: [
      { label: "Full Portfolio", href: "https://alexjobbrighten.vercel.app", external: true },
      { label: "Back to Top ↑", href: "#" },
    ],
  },
];

export default function FooterSection({ onOpenCommandPalette }) {
  return (
    <footer className="relative w-full bg-[#141414] text-white overflow-hidden rounded-b-[20px] sm:rounded-b-[32px] border-b border-x border-white/10 mt-16 font-sans">
      {/* ⌘K Command Palette Navigation Trigger Bar */}
      <div className="w-full bg-[#0d0d0d] border-b border-white/10 px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4 font-mono text-xs select-none">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#3eeba3] animate-pulse shadow-[0_0_8px_#3eeba3]" />
          <span className="text-white font-bold tracking-[0.2em] uppercase">DOCUMENT INDEX</span>
          <span className="text-neutral-500 hidden sm:inline">|</span>
          <span className="text-neutral-400 hidden sm:inline text-xs tracking-wider">
            FOUNDING GROWTH · REPLICAS
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-sm bg-black/60 hover:bg-black border border-white/20 hover:border-[#3eeba3] text-neutral-300 hover:text-white transition-all cursor-pointer shadow-md hover:shadow-[0_0_20px_rgba(62,235,163,0.35)]"
          title="Open Document Index (Press ⌘K or Ctrl+K)"
        >
          <span className="text-neutral-400 group-hover:text-neutral-200 text-xs font-medium">PRESS</span>
          <kbd className="px-2 py-0.5 rounded-xs bg-[#111111] text-white font-mono text-xs font-bold border border-white/25 group-hover:border-[#3eeba3] transition-colors shadow-inner">
            ⌘K
          </kbd>
          <span className="font-bold text-white tracking-wider text-xs">TO NAVIGATE</span>
          <span className="hidden sm:inline-block text-xs text-neutral-500 font-mono tracking-widest pl-1.5 border-l border-white/20 ml-0.5">
            [INDEX]
          </span>
        </button>
      </div>

      {/* Main Footer Body */}
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-14 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">

          {/* Brand & Mission Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white uppercase">
                  ALEX JOB A.
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-[#3eeba3]/20 text-[#3eeba3] border border-[#3eeba3]/40 font-bold uppercase tracking-wider">
                  FOUNDING GROWTH
                </span>
              </div>
              <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed max-w-md font-normal m-0">
                An unprompted Founding Growth application for Replicas covering GEO vs. Cursor, Devin, OpenHands &amp; Boxes.dev/Northflank, Gemini (Antigravity CLI) capture, X/LinkedIn/Reddit distribution, and voice-first positioning.
              </p>
              <div className="flex items-center gap-2 mt-4 font-mono text-xs text-neutral-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Founding Growth · Remote start, SF community visits, ready to relocate w/ visa sponsor</span>
              </div>
            </div>

            {/* Quick Action Pills */}
            <div className="flex flex-wrap items-center gap-3 mt-6 pt-6 border-t border-white/10">
              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium text-white bg-white/10 hover:bg-white/20 border border-white/15 transition-colors cursor-pointer"
              >
                <span>Document Index</span>
                <kbd className="px-1.5 py-0.5 rounded bg-black/50 text-xs">⌘K</kbd>
              </button>
              <a
                href="https://alexjobbrighten.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium text-neutral-300 hover:text-white bg-transparent hover:bg-white/10 border border-white/15 transition-colors no-underline"
              >
                <span>Full Portfolio</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
              </a>
            </div>
          </div>

          {/* 4 Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-6">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#3eeba3]">
                  {col.title}
                </span>
                <ul className="flex flex-col gap-2 p-0 m-0 list-none text-xs sm:text-[13px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-neutral-400 hover:text-white transition-colors no-underline inline-flex items-center gap-1 group"
                        >
                          <span>{link.label}</span>
                          {link.href.startsWith("http") && (
                            <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover:text-white transition-colors" />
                          )}
                        </a>
                      ) : (
                        <a
                          href={link.href}
                          className="text-neutral-400 hover:text-white transition-colors no-underline"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Verification Metadata & Method Strip */}
        <div className="pt-6 mt-8 border-t border-white/10 text-xs text-neutral-400 font-mono flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#3eeba3]" />
            <span>Last Checked: <strong className="text-white">November 26, 2026</strong></span>
            <span className="text-neutral-600">·</span>
            <span>30 live Google prompts (240 unique URLs) + 10-prompt Notion baseline</span>
          </div>
          <div className="text-neutral-500 text-[11px]">
            Synced to live docs: /llm-info, Gemini (agy) Nov 24, Mobile v2 Nov 12, Texting Nov 18, Jules Dec 31 sunset
          </div>
        </div>

        {/* Unofficial Site Disclaimer */}
        <div className="mt-5 px-4 py-3 rounded bg-[#0d0d0d] border border-white/10 text-xs text-neutral-400 font-sans leading-relaxed">
          <strong className="text-neutral-200 font-mono uppercase text-[11px] tracking-wider mr-2">
            Unofficial Site Disclaimer:
          </strong>
          This is an unprompted Founding Growth application site created independently by Alex Job A. for Replicas. It is not an official website of Replicas and is not affiliated with or endorsed by Replicas, Inc.
        </div>

        {/* Bottom Bar: Copyright & Dedication */}
        <div className="pt-8 mt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-neutral-500">
          <div>
            <span className="text-neutral-400">© 2026 Alex Job A. (AlexBrighten)</span> ·{" "}
            <span>All honor and glory to God forever and ever!</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://replicas.dev" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-neutral-300 transition-colors no-underline">
              Official Replicas.dev ↗
            </a>
            <a href="#" className="text-neutral-400 hover:text-white transition-colors no-underline">
              Back to Top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
