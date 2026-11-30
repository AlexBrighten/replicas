"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export const SHEETS_DATA = [
  {
    code: "SHT-00",
    title: "Cover Sheet",
    desc: "Hero Matrix",
    keywords: ["home", "hero", "top", "intro", "cover", "alex", "replicas"],
    action: { type: "scroll", target: "#hero" },
  },
  {
    code: "SHT-01",
    title: "Jules Diff & 14-Day Plan",
    desc: "Why Me/Why Now, Live Nov 7 Copy Diff, Metrics Owned & 14-Day Plan",
    keywords: ["own", "ownership", "priorities", "14-day", "calendar", "founding growth", "gemini", "jules", "summary"],
    action: { type: "scroll", target: "#what-i-would-own" },
  },
  {
    code: "SHT-02",
    title: "Search & AI Discovery",
    desc: "7/30 Google, 0/18 Claude/GPT, Seat Share vs Cursor/Devin/OpenHands",
    keywords: ["search", "ai", "discovery", "seo", "geo", "audit", "devin", "cursor", "boxes", "northflank", "murmur", "openhands", "google", "chatgpt", "claude", "perplexity", "scoreboard"],
    action: { type: "scroll", target: "#search-and-ai-discovery" },
  },
  {
    code: "SHT-03",
    title: "Distribution & Channels",
    desc: "Mobile-to-PR Loop, Gemini (agy), X, LinkedIn & Reddit",
    keywords: ["launches", "distribution", "playbooks", "reddit", "twitter", "x", "linkedin", "gemini", "voice", "chores", "commute", "transit", "jules", "replicasdev", "connortbot", "saaiarora"],
    action: { type: "scroll", target: "#launches" },
  },
  {
    code: "SHT-04",
    title: "SF Dinners & Logistics",
    desc: "Full SF Hours Overlap, Relocation, Test Cutoffs & SF Nights",
    keywords: ["experiments", "events", "sf", "sf hours", "pst", "timezone", "remote", "relocation", "visa", "dinner", "architecture night"],
    action: { type: "scroll", target: "#experiments" },
  },
  {
    code: "SHT-05",
    title: "About Me & Track Record",
    desc: "Hope, Portman, Hackhive & Dossiers",
    keywords: [
      "about",
      "alex",
      "hope",
      "portman",
      "jobpulse",
      "spidey",
      "hackhive",
      "livewires",
      "srmist",
      "stoa",
      "wefunder",
      "latted",
      "cv",
      "sq-5",
      "android",
      "rcs",
      "trading",
      "utility profit",
    ],
    action: { type: "scroll", target: "#about-me" },
  },
  {
    code: "SHT-06",
    title: "Pro Bono Trial",
    desc: "Option A/B/C & Trial Email",
    keywords: ["offer", "pro bono", "trial", "task", "founding growth", "kickoff", "email"],
    action: { type: "scroll", target: "#offer" },
  },
  {
    code: "ACT-01",
    title: "Replicas Official Website",
    desc: "replicas.dev",
    keywords: ["replicas", "dev", "official", "external"],
    action: { type: "link", href: "https://replicas.dev" },
  },
  {
    code: "ACT-02",
    title: "Copy Email",
    desc: "alexjoba.dev@gmail.com",
    keywords: ["copy", "email", "mail", "address", "contact"],
    action: { type: "copy", text: "alexjoba.dev@gmail.com" },
  },
  {
    code: "ACT-03",
    title: "GitHub Repository / Profile",
    desc: "github.com/AlexBrighten",
    keywords: ["github", "code", "git", "repo", "source"],
    action: { type: "link", href: "https://github.com/AlexBrighten" },
  },
  {
    code: "ACT-04",
    title: "LinkedIn Profile",
    desc: "linkedin.com/in/alexjob3606",
    keywords: ["linkedin", "profile", "connect", "social"],
    action: { type: "link", href: "https://linkedin.com/in/alexjob3606" },
  },
  {
    code: "ACT-05",
    title: "X (Twitter) Profile",
    desc: "x.com/alex_brighten",
    keywords: ["x", "twitter", "tweet", "social"],
    action: { type: "link", href: "https://x.com/alex_brighten" },
  },
  {
    code: "ACT-06",
    title: "Alex Job A Portfolio",
    desc: "alexjobbrighten.vercel.app",
    keywords: ["portfolio", "alex", "website", "main"],
    action: { type: "link", href: "https://alexjobbrighten.vercel.app" },
  },
];

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  const inputRef = useRef(null);
  const itemRefs = useRef([]);
  const copyTimerRef = useRef(null);
  const scrollTimerRef = useRef(null);
  const router = useRouter();

  // Reset search, copy toast, and selection when palette opens/closes without cascading effects
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    setCopyFeedback(false);
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
    }
  }

  // Filter sheets by query
  const filteredSheets = useMemo(() => {
    if (!query.trim()) return SHEETS_DATA;
    const q = query.toLowerCase().trim();
    return SHEETS_DATA.filter((item) => {
      return (
        item.code.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q))
      );
    });
  }, [query]);

  // Focus input, lock body scroll, and clear pending timers when closed/unmounted
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "";
      };
    } else {
      document.body.style.overflow = "";
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, []);

  // Auto scroll list item into view when navigating via arrow keys
  useEffect(() => {
    if (isOpen && filteredSheets[selectedIndex] && itemRefs.current[selectedIndex]) {
      itemRefs.current[selectedIndex]?.scrollIntoView({
        block: "nearest",
        behavior: "smooth",
      });
    }
  }, [isOpen, selectedIndex, filteredSheets]);

  const copyText = useCallback(async (text) => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to execCommand fallback
      }
    }
    if (typeof document === "undefined") return false;
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }, []);

  const executeAction = useCallback(
    async (sheet) => {
      if (!sheet) return;

      if (sheet.action.type === "scroll") {
        onClose();
        if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
        scrollTimerRef.current = setTimeout(() => {
          scrollTimerRef.current = null;
          const target = sheet.action.target;
          const el = document.querySelector(target);
          const lenis = typeof window !== "undefined" ? window.__lenis : null;
          const reducedMotion =
            typeof window !== "undefined" &&
            window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

          if (lenis) {
            lenis.start();
            if (target === "#hero" || !el) {
              lenis.scrollTo(0, { duration: 1.0, immediate: Boolean(reducedMotion) });
            } else {
              lenis.scrollTo(el, { offset: -56, duration: 1.0, immediate: Boolean(reducedMotion) });
            }
          } else if (el && target !== "#hero") {
            el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
          } else {
            window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
          }
        }, 100);
      } else if (sheet.action.type === "navigate") {
        onClose();
        router.push(sheet.action.href);
      } else if (sheet.action.type === "copy") {
        const copied = await copyText(sheet.action.text);
        if (copied) {
          setCopyFeedback(true);
          if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
          copyTimerRef.current = setTimeout(() => {
            copyTimerRef.current = null;
            setCopyFeedback(false);
            onClose();
          }, 1200);
        }
      } else if (sheet.action.type === "link") {
        onClose();
        window.open(sheet.action.href, "_blank", "noopener,noreferrer");
      }
    },
    [copyText, onClose, router]
  );

  // Global keyboard navigation inside modal while open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (filteredSheets.length === 0) return;
        setSelectedIndex((prev) => (prev + 1) % filteredSheets.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (filteredSheets.length === 0) return;
        setSelectedIndex((prev) => (prev - 1 + filteredSheets.length) % filteredSheets.length);
      } else if (e.key === "Enter") {
        if (filteredSheets[selectedIndex]) {
          e.preventDefault();
          executeAction(filteredSheets[selectedIndex]);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredSheets, selectedIndex, onClose, executeAction]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          {/* Dimmed Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-[2px] z-50 cursor-pointer"
          />

          {/* Architectural Drawing Set Document Index Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: "spring", damping: 28, stiffness: 340 }}
            data-lenis-prevent="true"
            onWheel={(e) => e.stopPropagation()}
            className="relative w-full max-w-[580px] bg-[#141414] text-[#ededed] rounded-[4px] shadow-[0_25px_70px_rgba(0,0,0,0.8)] border border-[#262626] z-50 overflow-hidden flex flex-col font-mono overscroll-contain"
          >
            {/* 1. Header Bar: DOCUMENT INDEX | ESC */}
            <div className="px-6 py-4 flex items-center justify-between border-b border-[#222222] bg-[#111111] select-none">
              <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#3eeba3] uppercase">
                DOCUMENT INDEX
              </span>
              <button
                type="button"
                onClick={onClose}
                className="font-mono text-xs text-[#888888] hover:text-white tracking-widest transition-colors cursor-pointer uppercase font-medium"
              >
                ESC
              </button>
            </div>

            {/* 2. Search Input */}
            <div className="px-6 pt-5 pb-3.5 bg-[#141414]">
              <div className="border border-[#3eeba3]/50 bg-[#0d0d0d] rounded-xs px-4 py-2.5 flex items-center shadow-xs">
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIndex(0);
                  }}
                  placeholder="Search sections & actions..."
                  className="font-mono text-xs sm:text-[13px] text-white placeholder:text-neutral-500 bg-transparent outline-none w-full"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setSelectedIndex(0);
                    }}
                    className="text-neutral-400 hover:text-white text-xs font-mono pl-2 uppercase tracking-wider cursor-pointer"
                  >
                    CLEAR
                  </button>
                )}
              </div>
            </div>

            {/* Copy Feedback Toast inside modal */}
            {copyFeedback && (
              <div className="bg-[#3eeba3]/20 text-[#3eeba3] border-y border-[#3eeba3]/40 text-xs font-mono text-center py-1.5 font-bold tracking-wider uppercase">
                ✓ Email copied to clipboard!
              </div>
            )}

            {/* 3. Sheet Items List */}
            <div className="relative">
              <div className="max-h-[350px] overflow-y-auto py-0 scrollbar-thin scrollbar-thumb-neutral-700 scrollbar-track-transparent">
                {filteredSheets.length === 0 ? (
                  <div className="py-12 text-center text-xs font-mono text-neutral-500">
                    No sections or actions found for &quot;{query}&quot;
                  </div>
                ) : (
                  filteredSheets.map((sheet, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <div
                        key={sheet.code}
                        ref={(el) => (itemRefs.current[idx] = el)}
                        onClick={() => executeAction(sheet)}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`px-6 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer select-none ${isSelected
                          ? "bg-[#222222] text-[#3eeba3]"
                          : "bg-transparent text-neutral-200 hover:bg-[#1a1a1a]"
                          }`}
                      >
                        {/* Left: SHT Code */}
                        <span
                          className={`font-mono text-xs tracking-wider w-16 sm:w-20 shrink-0 ${isSelected
                            ? "text-[#3eeba3] font-bold"
                            : "text-neutral-500 font-medium"
                            }`}
                        >
                          {sheet.code}
                        </span>

                        {/* Center: Title */}
                        <span
                          className={`font-sans font-bold text-sm sm:text-[15px] flex-1 text-left min-w-0 ${isSelected ? "text-white" : "text-neutral-200"
                            }`}
                        >
                          {sheet.title}
                        </span>

                        {/* Right: Description / Target */}
                        <span
                          className={`font-mono text-xs text-right shrink-0 max-w-[240px] truncate ${isSelected ? "text-[#3eeba3]" : "text-neutral-500"
                            }`}
                        >
                          {sheet.desc}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Down Arrow Indicator at bottom right */}
              <div className="pointer-events-none absolute bottom-1 right-3 text-neutral-600 text-xs">
                ▼
              </div>
            </div>

            {/* 4. Footer Bar */}
            <div className="px-6 py-3 bg-[#0d0d0d] border-t border-[#222222] flex items-center justify-between font-mono text-xs text-neutral-400 tracking-wider select-none">
              <div className="flex items-center gap-6">
                <span>↑↓ NAVIGATE</span>
                <span>↵ SELECT</span>
              </div>
              <span className="uppercase text-[#3eeba3] font-semibold tracking-widest text-xs">
                REPLICAS · FOUNDING GROWTH
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
